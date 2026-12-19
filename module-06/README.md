# Module 6 — Accessibility, responsive design, and security

Extend Module 5 with keyboard/focus behavior, responsive styling, security headers, and a configurable registration CAPTCHA integration.

Use this complete example to trace the module concepts, run the exercises, and adapt the relevant features to your project. Read [course progression](../docs/COURSE_PROGRESSION.md) when building on earlier work.

To practice keyboard navigation and responsive design without configuring services, start with the [accessibility lab](#accessibility-lab-and-captcha) below.

## Normal app setup

Complete the [Getting Started guide](../GETTING_STARTED.md) if this is your first time running a course example. The normal app needs MongoDB for persistent accounts and tasks and Mailgun for email verification and sign-in codes.

### 1. Install the dependencies

Open the VS Code terminal at the repository root. Run the following commands on Windows or macOS:

```bash
cd module-06/task-app
npm ci --prefix server --include=dev
npm ci --prefix client --include=dev
```

### 2. Configure the server

Open an integrated terminal in the `server` folder. Follow the [environment file instructions](../GETTING_STARTED.md#6-understand-environment-files) to copy `.env.example` to `.env` if needed. Then run `cd ..` to return to `task-app`.

Open `server/.env` in VS Code and configure the following settings:

- Set `MONGODB_URI` to your practice database, using `cs418_module6` as the database name. Follow the [database setup guide](../docs/DATABASE_SETUP.md) for Atlas or local MongoDB.
- On first setup, generate `SESSION_SECRET` with the command below and paste its output as the setting’s value. Keep your existing valid secret on later runs.
- Keep `PORT=3000`, `NODE_ENV=development` and `APP_ORIGIN=http://localhost:5173`. For local Vite development, use `SERVE_CLIENT=false` and `TRUST_PROXY_HOPS=0`. Keep `CAPTCHA_ENABLED=false` for the first local run. You can enable CAPTCHA later using the [CAPTCHA instructions](#accessibility-lab-and-captcha).
- Follow the [Mailgun setup guide](task-app/AUTH_SETUP.md) to authorize two test inboxes you control and fill in `MAILGUN_DOMAIN`, `MAILGUN_API_KEY`, and `MAILGUN_REGION`.

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Save `server/.env`. Register your practice account in this module because each module uses a separate database.

### 3. Start the backend and frontend

Open two integrated terminals in `module-06/task-app` (see [how to open two terminals](../GETTING_STARTED.md#use-two-terminals-for-a-frontend-and-backend)).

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
5. Enter a task title such as `Review Module 6`, select **Add task**, then select **Toggle status**. Reload the page to confirm that the task and its updated status are still there. Delete it, confirm if the app asks, and reload again to confirm that it stays deleted. Add a new practice task called `Private task for account 1` and leave it saved.
6. In a [separate browser window](../GETTING_STARTED.md#test-with-two-browser-accounts), register and sign in with your second authorized test inbox. Confirm the second account cannot see `Private task for account 1`. Return to the first profile and delete the practice task when finished.

When you finish, press Ctrl+C in both the backend and frontend terminals.

For a public class deployment, follow the [Render Free and Atlas walkthrough](../module-05/README.md#deploy-on-render-free-with-atlas). Set the service root to `module-06/task-app` when deploying the examples repository, and use this module’s deployment checklist for its service settings.

Open the [live Module 5 Task App](https://cs418-module5-task-app.onrender.com/) to see the public sign-in screen. Check live CAPTCHA on your own Module 6 deployment.

## Code to study

| Location inside `task-app` | What to trace |
| --- | --- |
| `client/src/DeleteDialog.jsx` | Confirmation dialog, pending state, and focus restoration. |
| `client/src/style.css` | Fluid sizing, visible focus, and system preference support. |
| `client/src/Captcha.jsx and server/captcha.js` | Provider lifecycle and bounded, fail-closed server verification. |
| `server/security.js` | CSP, framing, MIME, referrer, and production HSTS headers. |
| `practice/SELF_STUDY_LAB.txt` | No-backend accessibility lab instructions and expected results. |

## Checks

From `task-app` after installing dependencies:

```powershell
npm run check
```

This runs server, client-helper, and practice tests plus a production client build. The root check package has no additional dependencies to install.

## Accessibility lab and CAPTCHA

To explore the accessibility lab without MongoDB, Mailgun, or a backend server, open a terminal in the repository root and run:

```bash
cd module-06/task-app
npm ci --prefix client --include=dev
npm run dev --prefix client
```

Open `http://localhost:5173/lab.html` in the browser (if Vite shows another port, use that port followed by `/lab.html`). Follow [the self-study lab instructions](task-app/practice/SELF_STUDY_LAB.txt). Press Ctrl+C when finished. The lab covers labeled fields/error feedback, contrast, responsive tables, image alternatives, and URL validation. Earlier exercises retained here are practice, not additional graded assignments.

The normal app disables CAPTCHA locally and visibly labels that state. Enabling it requires compatible v2 checkbox/siteverify keys and exact permitted hostnames; see [the detailed Task App README](task-app/README.txt). Production startup requires CAPTCHA configuration. Mock/memory checks do not verify a live provider.

## Boundaries and next steps

Tests use controlled doubles/fixtures; complete the live database and two-account checks above separately. They do not prove public hosting, external providers, or a complete accessibility/security audit. The app includes Mailgun verification links and email-based two-step login. Password recovery and authenticator/passkey enrollment are separate extensions. The continuity exercises remain isolated concept models; the integrated workflow is in `task-app/server/auth.js` and `identity.js`.

Read [task-app/README.txt](task-app/README.txt) for additional setup guidance, manual checks, limitations, and deployment/practice exercises. Use the numbered lessons in Canvas for the corresponding explanations, assignment requirements, and grading criteria.

Continue with [Module 7](../module-07/README.md) after tracing and testing this checkpoint. Adapt changes into your own project rather than replacing its directory wholesale.
