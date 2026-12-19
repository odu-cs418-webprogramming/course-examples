# Module 5 — Validation, error handling, and deployment

Retain the account/task flow while improving input rules, response contracts, safe errors, loading states, cancellation, and a built-client deployment path.

Use this complete example to trace the module concepts, run the exercises, and adapt the relevant features to your project. Read [course progression](../docs/COURSE_PROGRESSION.md) when building on earlier work.

For Milestone 2, follow the [Projects and Tasks integration walkthrough](milestone-2-walkthrough/README.md). It creates a separate practice copy of the Module 5 app with two related MongoDB models, a React task detail view, confirmed CRUD, and owner-scoped API tests. Use it to complete your own core feature workflow before Module 6.

## Normal app setup

Complete the [Getting Started guide](../GETTING_STARTED.md) if this is your first time running a course example. The normal app needs MongoDB for persistent accounts and tasks and Mailgun for email verification and sign-in codes.

### 1. Install the dependencies

Open the VS Code terminal at the repository root. Run the following commands on Windows or macOS:

```bash
cd module-05/task-app
npm ci --prefix server --include=dev
npm ci --prefix client --include=dev
```

### 2. Configure the server

Open an integrated terminal in the `server` folder. Follow the [environment file instructions](../GETTING_STARTED.md#6-understand-environment-files) to copy `.env.example` to `.env` if needed. Then run `cd ..` to return to `task-app`.

Open `server/.env` in VS Code and configure the following settings:

- Set `MONGODB_URI` to your practice database, using `cs418_module5` as the database name. Follow the [database setup guide](../docs/DATABASE_SETUP.md) for Atlas or local MongoDB.
- On first setup, generate `SESSION_SECRET` with the command below and paste its output as the setting’s value. Keep your existing valid secret on later runs.
- Keep `PORT=3000`, `NODE_ENV=development` and `APP_ORIGIN=http://localhost:5173`. For local Vite development, use `SERVE_CLIENT=false` and `TRUST_PROXY_HOPS=0`.
- Follow the [Mailgun setup guide](task-app/AUTH_SETUP.md) to authorize two test inboxes you control and fill in `MAILGUN_DOMAIN`, `MAILGUN_API_KEY`, and `MAILGUN_REGION`.

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Save `server/.env`. Register your practice account in this module because each module uses a separate database.

### 3. Start the backend and frontend

Open two integrated terminals in `module-05/task-app` (see [how to open two terminals](../GETTING_STARTED.md#use-two-terminals-for-a-frontend-and-backend)).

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
3. Open the email verification link on the same computer where the servers are running. Select **Verify email**. Wait for **Email verified**, then select **Return to Task App**.
4. Enter the verified email and password, select **Send login code**, then copy the six-digit one-time code from your email. Select **Verify code and sign in**. If email is delayed or a link expires, follow the [authentication troubleshooting steps](../docs/AUTHENTICATION.md#4-register-and-verify-your-email).
5. Enter a task title such as `Review Module 5`, select **Add task**, then select **Toggle status**. Reload the page to confirm that the task and its updated status are still there. Delete it, confirm if the app asks, and reload again to confirm that it stays deleted. Add a new practice task called `Private task for account 1` and leave it saved.
6. In a [separate browser window](../GETTING_STARTED.md#test-with-two-browser-accounts), register and sign in with your second authorized test inbox. Confirm the second account cannot see `Private task for account 1`. Return to the first profile and delete the practice task when finished.

When you finish, press Ctrl+C in both the backend and frontend terminals.

## Code to study

| Location inside `task-app` | What to trace |
| --- | --- |
| `server/validation.js and server/errors.js` | Allowed fields, predictable field errors, safe status/code mapping. |
| `client/src/api.js and client/src/contracts.js` | Validate response shapes, classify failures, and bound request waits. |
| `client/src/TaskForm.jsx and ErrorBoundary.jsx` | Guard submissions, preserve clear feedback, and handle render failures. |
| `server/server.js and scripts/check.mjs` | Startup/shutdown and repeatable checks. |
| `CHANGE_MAP.txt and DEPLOYMENT_CHECKLIST.txt` | Compare Module 4 and rehearse release configuration. |

## Checks

From `task-app` after installing dependencies:

```powershell
npm run check
```

This runs server, client-helper, and practice tests plus a production client build. The root check package has no additional dependencies to install.

## Built-client rehearsal

After completing the normal local setup, practice how the client and API will run together on Render.

1. Stop the Vite and Express servers with Ctrl+C in their terminals. Open a terminal in `module-05/task-app` and build the client.

   ```bash
   npm run build --prefix client
   ```

2. In `server/.env`, change `SERVE_CLIENT=true` and `APP_ORIGIN=http://localhost:3000`. Keep `NODE_ENV=development`, `TRUST_PROXY_HOPS=0` and your database and Mailgun settings.
3. In `task-app`, start Express using:

   ```bash
   npm run dev --prefix server
   ```

4. Open [http://localhost:3000](http://localhost:3000). Express now serves the built client and API together. Sign in and add a task to confirm that the application still works. Rebuild the client whenever its source changes.
5. Stop Express. To return to normal Vite development, restore `SERVE_CLIENT=false` and `APP_ORIGIN=http://localhost:5173` in `.env`, then follow the two-terminal startup instructions above.

This rehearsal uses local HTTP. Complete the deployment checks separately with the public HTTPS URL to verify hosted sessions and email delivery.

## Deploy on Render Free with Atlas

Open the [live Module 5 Task App](https://cs418-module5-task-app.onrender.com/) to see the public sign-in screen. Use your own Render service and verified Mailgun sandbox inboxes for registration and email delivery checks.

Use one Render **Web Service** for the React client and Express API. Express serves the built client, so both use your service's HTTPS URL. Use an Atlas **Free** cluster for MongoDB and the same [Mailgun sandbox settings](task-app/AUTH_SETUP.md) and verified recipients you used locally.

1. In [MongoDB Atlas](https://www.mongodb.com/docs/atlas/tutorial/deploy-free-tier-cluster/), create a Free cluster and a database user. Add the [outbound IP ranges for your Render service](https://render.com/docs/outbound-ip-addresses) to the Atlas [IP access list](https://www.mongodb.com/docs/atlas/security/ip-access-list/). Keep the Atlas connection string in server settings.
2. In Render, choose **New → Web Service**, connect the repository and branch you intend to deploy, and select **Node** and **Free**. Give Render approved access to your assigned private repository. When deploying the examples repository, set **Root Directory** to `module-05/task-app`. In your own project, use the directory containing `server/` and `client/`. In the Module 7 or 8 example, keep `shared/` in the service root as well.
3. Enter these commands for the Task App example.

   | Render field | Command |
   | --- | --- |
   | Build Command | `npm ci --prefix server --omit=dev && npm ci --prefix client --include=dev && npm run build --prefix client` |
   | Start Command | `npm start --prefix server` |

4. Set `NODE_VERSION=24`, `NODE_ENV=production`, `SERVE_CLIENT=true`, `MONGODB_URI`, `SESSION_SECRET`, `MAILGUN_DOMAIN`, `MAILGUN_API_KEY`, and `MAILGUN_REGION` on the service. Set `APP_ORIGIN` to your exact Render HTTPS origin without a path. Use `/api/health` as the health check path. Render supplies `PORT`. With Render's direct HTTPS ingress, use the course's single-proxy setting `TRUST_PROXY_HOPS=1` and confirm the hosted app sets a secure session cookie after sign-in. Follow [Render's Express proxy guidance](https://render.com/articles/how-to-implement-authentication-and-authorization). Apply the CAPTCHA and AI settings required by your module.
5. Open the public app. Render Free may take about a minute to wake after inactivity. Register with one verified sandbox inbox, open the verification link, and select **Verify email**. Return to the Task App and sign in with your password and the emailed code. Refresh, then save and read back a task. Repeat with the second inbox in a separate browser profile. Record what you observed using the [deployment checklist](task-app/DEPLOYMENT_CHECKLIST.txt). Review [Render Free limits](https://render.com/docs/free) before your demonstration.

Open the verified inboxes to confirm actual delivery from the hosted app. A Mailgun acceptance response means it queued the message.

## Boundaries and next steps

Tests use controlled doubles/fixtures; complete the live database and two-account checks above separately. They do not prove public hosting, external providers, or a complete accessibility/security audit. The app includes Mailgun verification links and email-based two-step login. Password recovery and authenticator/passkey enrollment are separate extensions. The continuity exercises remain isolated concept models; the integrated workflow is in `task-app/server/auth.js` and `identity.js`.

Read [task-app/README.txt](task-app/README.txt) for additional setup guidance, manual checks, limitations, and deployment/practice exercises. Use the numbered lessons in Canvas for the corresponding explanations, assignment requirements, and grading criteria.

Continue with [Module 6](../module-06/README.md) after tracing and testing this checkpoint. Adapt changes into your own project rather than replacing its directory wholesale.
