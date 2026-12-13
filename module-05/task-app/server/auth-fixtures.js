import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp as application } from './app.js';
import { models } from './model-doubles.js';

const fixtures = new WeakMap();
export function createApp(options) {
  const data = { ...models(), ...options };
  const app = application(data);
  fixtures.set(app, data);
  return app;
}
export function mailFor(app, email, subject) {
  const message = fixtures.get(app).mailer.messages.findLast(item => item.to === email && item.subject.includes(subject));
  assert.ok(message, 'Expected a captured fixture email; no message was sent externally.');
  return message;
}
export function verificationToken(url) {
  return new URLSearchParams(url.hash.slice(1)).get('verify-email');
}
export async function verifyAccount(app, email) {
  const message = mailFor(app, email, 'Verify');
  const url = new URL(message.text.match(/https?:\/\/\S+/)[0]);
  const agent = request.agent(app);
  const { csrfToken } = (await agent.get('/api/auth/csrf').expect(200)).body;
  await agent.post('/api/auth/verify-email').set('X-CSRF-Token', csrfToken)
    .send({ token: verificationToken(url) }).expect(200, { verified: true });
}
export async function finishLogin(app, agent, pending, email) {
  assert.equal(pending.body.otpRequired, true);
  const code = mailFor(app, email, 'sign-in').text.match(/code is: (\d{6})/)[1];
  return agent.post('/api/auth/verify-otp').set('X-CSRF-Token', pending.body.csrfToken).send({ code }).expect(200);
}
