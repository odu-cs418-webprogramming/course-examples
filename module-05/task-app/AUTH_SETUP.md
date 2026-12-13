# Module 5 — Mailgun verification and login OTP

Read the [step-by-step authentication guide](../../docs/AUTHENTICATION.md) before starting the normal MongoDB app. In Mailgun, open your sandbox and verify two test inboxes you control. Use those exact addresses when registering in the Task App.

Register, open the emailed link, and select **Verify email**. After the app confirms verification, select **Return to Task App**. Sign in with your email, password, and emailed code to access your tasks.

In this module's `server/.env`, keep your database and session settings and add or update:

```dotenv
APP_ORIGIN=http://localhost:5173
MAILGUN_DOMAIN=sandbox-id.mailgun.org
MAILGUN_API_KEY=your-domain-sending-key
MAILGUN_REGION=us
```

Replace the example domain and key and use the sandbox's region. Keep the key in the server environment. For a hosted app, use its public HTTPS origin in `APP_ORIGIN` and follow the [Render Free and Atlas walkthrough](../../module-05/README.md#deploy-on-render-free-with-atlas).

Open the [live Module 5 Task App](https://cs418-module5-task-app.onrender.com/) to see the public sign-in screen. Use your own deployment and verified sandbox inboxes for email delivery checks.

From this `task-app` folder, run `npm ci --prefix server --include=dev` after updating the examples. Restart the server after editing environment settings. Follow [the module README](../README.md) for the database, frontend, and run commands.

Links expire after 30 minutes. Sign-in codes expire after five minutes and allow five attempts. Wait 60 seconds before requesting a new challenge. Automated tests capture messages in memory. Open the actual test inboxes to verify Mailgun delivery.
