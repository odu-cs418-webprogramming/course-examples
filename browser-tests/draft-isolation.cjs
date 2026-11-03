const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

(async () => {
  const results = [];
  for (const moduleNumber of [7, 8]) {
    const root = path.resolve(process.env.COURSE_CODE_ROOT || path.resolve(__dirname, '..'), `module-0${moduleNumber}/task-app/client/dist`);
    const server = http.createServer((req, res) => {
      const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      const file = path.resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
      if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) { res.writeHead(404).end(); return; }
      res.setHeader('Content-Type', { '.html':'text/html', '.js':'text/javascript', '.css':'text/css' }[path.extname(file)] || 'application/octet-stream');
      fs.createReadStream(file).pipe(res);
    });
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    const browser = await chromium.launch({ headless: true, ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}) });
    try {
      const page = await browser.newPage();
      let user = { id: 'a', email: 'account-a@example.test' }, pending = false, expireNext = false;
      let writes = 0, rejectWrite = false;
      const title = 'Account A private fictional draft';
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.route('**/api/**', async route => {
        const request = route.request(), p = new URL(request.url()).pathname;
        let data, status = 200;
        if (p === '/api/auth/csrf') data = { csrfToken: 'fixture-token' };
        else if (p === '/api/config') data = { captcha: { enabled: false, siteKey: '' }, ai: { mode: 'mock' } };
        else if (p === '/api/auth/me') { if (user) data = { user }; else { status = 401; data = { error: 'Sign in', fields: {} }; } }
        else if (p === '/api/tasks' && request.method() === 'POST') {
          if (expireNext) { expireNext = false; user = null; status = 401; data = { error: 'Session expired. Sign in again.', fields: {} }; }
          else if (rejectWrite) { status = 503; data = { error: 'Temporary failure', fields: {} }; }
          else { writes++; status = 201; data = { task: { id: String(writes), title: request.postDataJSON().title, completed: false } }; }
        }
        else if (p === '/api/tasks') data = { tasks: [] };
        else if (p === '/api/ai/plans') data = { plan: { summary: 'Fictional fixture', steps: [{ title, reason: 'User-specific fixture' }] }, mode: 'mock', promptVersion: 'fixture' };
        else if (p === '/api/auth/logout') { user = null; pending = false; status = 204; }
        else if (p === '/api/auth/pending') data = { otpRequired: pending, expiresInSeconds: 300, resendAfterSeconds: 0 };
        else if (p === '/api/auth/login') { pending = true; status = 202; data = { otpRequired: true, csrfToken: 'fixture-b', expiresInSeconds: 300, resendAfterSeconds: 0 }; }
        else if (p === '/api/auth/verify-otp') { user = { id: 'b', email: 'account-b@example.test' }; pending = false; data = { user, csrfToken: 'fixture-b' }; }
        else { status = 404; data = { error: 'Unknown fixture route', fields: {} }; }
        await route.fulfill({ status, contentType: 'application/json', body: status === 204 ? '' : JSON.stringify(data) });
      });
      const input = page.getByLabel('Task title', { exact: true });
      async function expectTitle(expected) {
        await page.waitForFunction(value => document.querySelector('#title')?.value === value, expected);
        assert.equal(await input.inputValue(), expected);
      }
      async function draft() {
        await page.getByLabel('Project goal').fill('Fictional goal');
        await page.getByRole('button', { name: 'Generate draft', exact: true }).click();
        await page.getByRole('button', { name: 'Use draft 1', exact: true }).click();
        await expectTitle(title);
      }
      async function signInB() {
        await page.getByLabel('Email', { exact: true }).fill('account-b@example.test');
        await page.getByLabel('Password (15–128 characters)', { exact: true }).fill('Fictional password for test');
        await page.getByRole('button', { name: 'Send login code', exact: true }).click();
        await page.getByLabel('Six-digit code', { exact: true }).fill('123456');
        await page.getByRole('button', { name: 'Verify code and sign in', exact: true }).click();
        await page.getByText('Signed in as account-b@example.test').waitFor();
        await expectTitle('');
      }
      await page.goto(`http://127.0.0.1:${server.address().port}`);
      await page.getByText('Signed in as account-a@example.test').waitFor();
      await draft(); assert.equal(writes, 0, 'Generating/copying must not save');
      await input.fill('Reviewed draft');
      rejectWrite = true;
      await page.getByRole('button', { name: 'Add task', exact: true }).click();
      await page.getByText('Temporary failure', { exact: true }).first().waitFor();
      await expectTitle('Reviewed draft'); assert.equal(writes, 0);
      rejectWrite = false;
      await page.getByRole('button', { name: 'Add task', exact: true }).click();
      await page.getByText('Task saved.', { exact: true }).waitFor();
      await expectTitle(''); assert.equal(writes, 1);
      await page.getByRole('button', { name: 'Refresh list', exact: true }).click();
      await expectTitle('');
      await draft();
      await page.getByRole('button', { name: 'Refresh list', exact: true }).click();
      await expectTitle('');
      await draft();
      await page.getByRole('button', { name: 'Sign out', exact: true }).click();
      await signInB();
      await draft(); expireNext = true;
      await page.getByRole('button', { name: 'Add task', exact: true }).click();
      await signInB();
      assert.equal(writes, 1); assert.deepEqual(errors, []);
      results.push({ module: moduleNumber, passed: true, cases: ['copy does not persist', 'editable draft', 'failed save preserves input', 'save clears draft', 'saved draft stays cleared after refresh', 'unsaved draft clears on refresh', 'account switch clears draft', 'expired session clears draft'], scope: 'Actual production client; controlled API responses, no database/email/provider call' });
    } finally { await browser.close(); await new Promise(resolve => server.close(resolve)); }
  }
  fs.writeFileSync(path.join(__dirname, 'draft-isolation-results.json'), JSON.stringify(results, null, 2));
  console.log(JSON.stringify(results, null, 2));
})().catch(error => { console.error(error); process.exitCode = 1; });
