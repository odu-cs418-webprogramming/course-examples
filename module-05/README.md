# Module 5 — Validation, error handling, and deployment

Retain the account/task flow while improving input rules, response contracts, safe errors, loading states, cancellation, and a built-client deployment path.

Use this complete example to trace the module concepts, run the exercises, and adapt the relevant features to your project. Read [course progression](../docs/COURSE_PROGRESSION.md) when building on earlier work. Use Node.js 24.x for these examples.

## Normal app setup

First complete [Mailgun verification and sign-in setup](task-app/AUTH_SETUP.md). Set `APP_ORIGIN`, `MAILGUN_DOMAIN`, `MAILGUN_API_KEY`, and `MAILGUN_REGION` in this module's server `.env`. Keep the database and session settings. Reinstall server dependencies from the updated lockfile.

From the repository root:

```powershell
cd module-05/task-app
npm ci --prefix server --include=dev
npm ci --prefix client --include=dev
if (!(Test-Path server/.env)) { Copy-Item server/.env.example server/.env }
```

Copy the template only on first setup. Edit `server/.env`: set `MONGODB_URI` to your own practice database and replace `SESSION_SECRET` with the output of:

```powershell
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Keep `NODE_ENV=development` for local work. The example database is `cs418_module5`. [Database setup](../docs/DATABASE_SETUP.md) covers local MongoDB and Atlas. Accounts/data from other module databases are not copied automatically.

Terminal 1, starting in `task-app`:

```powershell
cd server
npm run dev
```

Terminal 2, also starting in `task-app`:

```powershell
cd client
npm run dev
```

Open `http://localhost:5173`. Register with an email inbox you can open and a practice passphrase of 15–128 characters. Open the verification link and select **Verify email**. Once the app says **Email verified**, select **Return to Task App** and sign in with your email, password, and emailed code. Add, toggle, and delete a task. Reload to check that your changes were saved. Sign in as another account in a separate browser profile and verify it cannot access the first account's tasks.

The Vite proxy forwards relative `/api` calls to Express on port 3000. Run only one module's servers at a time and use `localhost` consistently.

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

Build the client, stop Vite, set `SERVE_CLIENT=true` and `APP_ORIGIN=http://localhost:3000` in `server/.env`, and restart the local server. Open `http://localhost:3000`: Express now serves the built client and API together. Rebuild after source changes. Restore `SERVE_CLIENT=false` and `APP_ORIGIN=http://localhost:5173` to return to Vite development, then restart Express. Keep the Mailgun settings configured in both modes. This HTTP rehearsal does not prove production HTTPS or cookie configuration.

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
