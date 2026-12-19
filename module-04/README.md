# Module 4 — React, accounts, and owner-scoped tasks

Connect a React UI to an Express API, restore a session, protect state-changing requests with a CSRF token, and restrict task access to the authenticated owner.

Use this complete example to trace the module concepts, run the exercises, and adapt the relevant features to your project. Read [course progression](../docs/COURSE_PROGRESSION.md) when building on earlier work.

## Normal app setup

Complete the [Getting Started guide](../GETTING_STARTED.md) if this is your first time running a course example. The normal app needs MongoDB for persistent accounts and tasks and Mailgun for email verification and sign-in codes.

### 1. Install the dependencies

Open the VS Code terminal at the repository root. Run the following commands on Windows or macOS:

```bash
cd module-04/task-app
npm ci --prefix server --include=dev
npm ci --prefix client --include=dev
```

### 2. Configure the server

Open an integrated terminal in the `server` folder. Follow the [environment file instructions](../GETTING_STARTED.md#6-understand-environment-files) to copy `.env.example` to `.env` if needed. Then run `cd ..` to return to `task-app`.

Open `server/.env` in VS Code and configure the following settings:

- Set `MONGODB_URI` to your practice database, using `cs418_module4` as the database name. Follow the [database setup guide](../docs/DATABASE_SETUP.md) for Atlas or local MongoDB.
- On first setup, generate `SESSION_SECRET` with the command below and paste its output as the setting’s value. Keep your existing valid secret on later runs.
- Keep `PORT=3000`, `NODE_ENV=development` and `APP_ORIGIN=http://localhost:5173`.
- Follow the [Mailgun setup guide](task-app/AUTH_SETUP.md) to authorize two test inboxes you control and fill in `MAILGUN_DOMAIN`, `MAILGUN_API_KEY`, and `MAILGUN_REGION`.

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Save `server/.env`. Register your practice account in this module because each module uses a separate database.

### 3. Start the backend and frontend

Open two integrated terminals in `module-04/task-app` (see [how to open two terminals](../GETTING_STARTED.md#use-two-terminals-for-a-frontend-and-backend)).

In Terminal 1, run:

```bash
npm start --prefix server
```

Look for `Task API listening at http://localhost:3000` in the terminal. Keep the backend running. You can check it by opening [http://localhost:3000/api/auth/pending](http://localhost:3000/api/auth/pending) in Chrome. You should see a JSON response with `"otpRequired":false` before signing in.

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
5. Enter a task title such as `Review Module 4`, select **Add task**, then select **Toggle status**. Reload the page to confirm that the task and its updated status are still there. Delete it, confirm if the app asks, and reload again to confirm that it stays deleted. Add a new practice task called `Private task for account 1` and leave it saved.
6. In a [separate browser window](../GETTING_STARTED.md#test-with-two-browser-accounts), register and sign in with your second authorized test inbox. Confirm the second account cannot see `Private task for account 1`. Return to the first profile and delete the practice task when finished.

When you finish, press Ctrl+C in both the backend and frontend terminals.

## Code to study

| Location inside `task-app` | What to trace |
| --- | --- |
| `server/app.js` and `server/auth.js` | Middleware, email verification, pending OTP login, session checks, CSRF, and owner-scoped CRUD. |
| `server/models.js and server/passwords.js` | Account/task schemas and salted password hashing. |
| `client/src/api.js` | Same-origin requests and CSRF token handling. |
| `client/src/AuthPanel.jsx` and `client/src/main.jsx` | Account/OTP forms, session restoration, and task state updates. |
| `practice/` | Pure array updates, priority rules, password/permission demonstrations. |

## Checks

From `task-app` after installing dependencies:

```powershell
npm test --prefix server
npm run build --prefix client
node --test practice/practice.test.mjs
```

From `module-04/task-app`, move to the sibling continuity-labs folder and run:

```powershell
cd ../continuity-labs
node --test contract-bridge.test.mjs identity-state.test.mjs
```

These 11 continuity tests need no packages, database, email delivery, or real factor. `contract-bridge.mjs` explains the Module 3/4 API mismatch. `identity-state.mjs` demonstrates hashed email-token and pending-MFA state transitions. Its injected factor verifier is a test fixture, not TOTP/WebAuthn.

The app includes Mailgun verification links and email-based two-step login. Password recovery and authenticator/passkey enrollment are separate extensions. The continuity exercises remain isolated concept models; the integrated workflow is in `task-app/server/auth.js` and `identity.js`. No Module 3 records are migrated or assigned an owner automatically.

## Boundaries and next steps

Tests use controlled doubles/fixtures; complete the live database and two-account checks above separately. They do not prove public hosting, external providers, or a complete accessibility/security audit.

Read [task-app/README.txt](task-app/README.txt) for additional setup guidance, manual checks, limitations, and deployment/practice exercises. Use the numbered lessons in Canvas for the corresponding explanations, assignment requirements, and grading criteria.

Continue with [Module 5](../module-05/README.md) after tracing and testing this checkpoint. Adapt changes into your own project rather than replacing its directory wholesale.
