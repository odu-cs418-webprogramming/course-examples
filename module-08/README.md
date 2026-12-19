# Module 8 — Verification, debugging, and release readiness

Keep Module 7’s working app and build evidence for its behavior: requirements/risk checks, unit and route tests, linting, debugging, and release decisions.

Use this complete example to trace the module concepts, run the exercises, and adapt the relevant features to your project. Read [course progression](../docs/COURSE_PROGRESSION.md) when building on earlier work.

## Quick memory demo — no database or API key

Complete the [Getting Started guide](../GETTING_STARTED.md) if needed. This is the quickest way to practice this module on your computer. From the repository root, run:

```bash
cd module-08/task-app
npm ci --prefix server --include=dev
npm ci --prefix client --include=dev
npm ci --include=dev
npm run build --prefix client
npm run demo --prefix server
```

Wait for `Disposable local demo: http://localhost:3000` in the terminal. Open [http://localhost:3000](http://localhost:3000). Enter the **public fictional demo account** and select **Send login code**:

- Email: `learner@example.test`
- Password: `Local study passphrase 7!`

Look in the demo terminal for `DEMO EMAIL` and the six-digit sign-in code. Copy the code into the browser and select **Verify code and sign in**. This temporary demo simulates email delivery in the terminal.

These are published demo values, not real credentials. The demo binds to loopback, ignores `.env`, forces mock AI, and rejects production mode. All accounts, tasks, and sessions disappear when it stops. Stop any normal API first to free port 3000. Press Ctrl+C in the demo terminal when finished.

Enter a fictional goal in the planning assistant. Generate a draft: expect the mock label and three fixed steps. No task is automatically saved. Choose Use draft 1, edit the copied title, then Add task to save it. “Stop waiting” cancels the browser wait; it does not guarantee that provider work stopped.

After you stop the demo, run `npm run evaluate:mock` from `task-app` for five fixed-fixture contract cases. It is not a measurement of live model quality. The normal MongoDB app supports `AI_MODE=off`, `mock`, or `live`; live mode uses Google Gemini and requires `GEMINI_API_KEY` and `GEMINI_MODEL` in `server/.env`. Keep keys out of the client and `VITE_` variables. Follow the [Gemini setup guide](task-app/GEMINI_SETUP.md) for key creation, model choice, a connection check, and troubleshooting. No paid call is needed for local checks.

## Normal app setup

Complete the [Getting Started guide](../GETTING_STARTED.md) if this is your first time running a course example. The normal app needs MongoDB for persistent accounts and tasks and Mailgun for email verification and sign-in codes.

### 1. Install the dependencies

Open the VS Code terminal at the repository root. Run the following commands on Windows or macOS:

```bash
cd module-08/task-app
npm ci --prefix server --include=dev
npm ci --prefix client --include=dev
npm ci --include=dev
```

### 2. Configure the server

Open an integrated terminal in the `server` folder. Follow the [environment file instructions](../GETTING_STARTED.md#6-understand-environment-files) to copy `.env.example` to `.env` if needed. Then run `cd ..` to return to `task-app`.

Open `server/.env` in VS Code and configure the following settings:

- Set `MONGODB_URI` to your practice database, using `cs418_module8` as the database name. Follow the [database setup guide](../docs/DATABASE_SETUP.md) for Atlas or local MongoDB.
- On first setup, generate `SESSION_SECRET` with the command below and paste its output as the setting’s value. Keep your existing valid secret on later runs.
- Keep `PORT=3000`, `NODE_ENV=development` and `APP_ORIGIN=http://localhost:5173`. For local Vite development, use `SERVE_CLIENT=false` and `TRUST_PROXY_HOPS=0`. Keep `CAPTCHA_ENABLED=false` for the first local run. You can enable CAPTCHA later using the [CAPTCHA instructions](#accessibility-lab-and-captcha). Keep `AI_MODE=mock` for local practice until you are ready to configure Gemini.
- Follow the [Mailgun setup guide](task-app/AUTH_SETUP.md) to authorize two test inboxes you control and fill in `MAILGUN_DOMAIN`, `MAILGUN_API_KEY`, and `MAILGUN_REGION`.

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Save `server/.env`. Register your practice account in this module because each module uses a separate database.

### 3. Start the backend and frontend

Open two integrated terminals in `module-08/task-app` (see [how to open two terminals](../GETTING_STARTED.md#use-two-terminals-for-a-frontend-and-backend)).

In Terminal 1, run:

```bash
npm run dev --prefix server
```

Look for a terminal message with `"event":"listening"` and `"port":3000`. Keep the backend running. Open [http://localhost:3000/api/health](http://localhost:3000/api/health) in Chrome. You should see `{"status":"ready"}` once the database is available.

In Terminal 2, run:

```bash
npm run dev --prefix client
```

Vite should print `http://localhost:5173/`. If it selects another port, stop the earlier running module and restart this client. Keep both terminals running while you use the app. The client forwards `/api` requests to Express on port 3000.

### 4. Check that the app works

1. Open [http://localhost:5173](http://localhost:5173). The Task App sign-in page should appear.
2. Select **Need an account?**. Enter one of your authorized Mailgun inboxes and a practice passphrase of 15–128 characters. Select **Register and send verification link**.
3. Open the email verification link on the same computer where the servers are running. Look for the confirmation message that your email is verified.
4. Enter the verified email and password, select **Send login code**, then copy the six-digit one-time code from your email. Select **Verify code and sign in**. If email is delayed or a link expires, follow the [authentication troubleshooting steps](../docs/AUTHENTICATION.md#4-register-and-verify-your-email).
5. Enter a task title such as `Review Module 8`, select **Add task**, then select **Toggle status**. Reload the page to confirm that the task and its updated status are still there. Delete it, confirm if the app asks, and reload again to confirm that it stays deleted. Add a new practice task called `Private task for account 1` and leave it saved.
6. In a [separate browser window](../GETTING_STARTED.md#test-with-two-browser-accounts), register and sign in with your second authorized test inbox. Confirm the second account cannot see `Private task for account 1`. Return to the first profile and delete the practice task when finished.

When you finish, press Ctrl+C in both the backend and frontend terminals.

For a public class deployment, follow the [Render Free and Atlas walkthrough](../module-05/README.md#deploy-on-render-free-with-atlas). Set the service root to `module-08/task-app` when deploying the examples repository, and use this module’s deployment checklist for its service settings.

Open the [live Module 5 Task App](https://cs418-module5-task-app.onrender.com/) to see the public sign-in screen. Use your own deployment URL when collecting release evidence.

## Set up live Gemini

Start with the mock demo and normal app, then follow [Gemini setup for this module](task-app/GEMINI_SETUP.md). The guide walks you through Google AI Studio, a server-only key, the model setting, an optional standalone live check, and the full signed-in app. The `.env.example` keeps `AI_MODE=mock` by default.

## Code to study

| Location inside `task-app` | What to trace |
| --- | --- |
| `quality/` | Quality exercises, async regression tests, debug/release/lint demonstrations. |
| `server/quality-flow.test.js` | API-level acceptance and failure-flow tests. |
| `eslint.config.mjs and package.json` | Configured lint scope and commands; lint does not cover every app file. |
| `scripts/check.mjs` | Repeatable quality tests, server/client/practice tests, and build. |
| `shared/, client/, server/, practice/` | Retained app, AI feature, and earlier exercises. |

## Checks

From `task-app` after installing dependencies:

```powershell
npm run check
```

This runs the configured `quality` lint scope, four intentional lint examples, quality tests, server/client/practice tests, and a production client build. Root `npm ci --include=dev` is required here because Module 8 adds ESLint; the server/client installs alone are insufficient.

For focused practice, run `npm run test:quality`, `npm run lab:debug`, `npm run lab:release`, or `npm run lab:api`. `npm run lab:lint` prints expected lint failures for deliberately broken examples and checks that they are detected; those expected diagnostics are part of a passing lab.

## Accessibility lab and CAPTCHA

To study the retained accessibility lab without MongoDB, stop the demo if it is running. From this module’s `task-app` folder, run `npm run dev --prefix client` (install client dependencies first if needed). Open `http://localhost:5173/lab.html` using the port printed by Vite. Follow [the lab instructions](task-app/practice/SELF_STUDY_LAB.txt). The lab covers labeled fields/error feedback, contrast, responsive tables, image alternatives, and URL validation. Earlier exercises retained here are practice, not additional graded assignments.

The normal app disables CAPTCHA locally and visibly labels that state. Enabling it requires compatible v2 checkbox/siteverify keys and exact permitted hostnames; see [the detailed Task App README](task-app/README.txt). Production startup requires CAPTCHA configuration. Mock/memory checks do not verify a live provider.

## Boundaries and next steps

Tests use controlled doubles/fixtures; complete the live database and two-account checks above separately. They do not prove public hosting, external providers, or a complete accessibility/security audit. The app includes Mailgun verification links and email-based two-step login. Password recovery and authenticator/passkey enrollment are separate extensions. The continuity exercises remain isolated concept models; the integrated workflow is in `task-app/server/auth.js` and `identity.js`.

Read [task-app/README.txt](task-app/README.txt) for additional setup guidance, manual checks, limitations, and deployment/practice exercises. Use the numbered lessons in Canvas for the corresponding explanations, assignment requirements, and grading criteria.

Use the verification results to decide what is ready and what still needs evidence. A green local check is one input to the release decision; real database/provider/hosting checks remain separate.
