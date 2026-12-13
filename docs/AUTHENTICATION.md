# Email verification and sign-in codes

Use this guide with the Task App in Modules 4–8. The app sends email through the Mailgun HTTPS API locally and on Render Free. Use the sandbox domain to send verification links and sign-in codes to test inboxes you control.

Open the [live Module 5 Task App](https://cs418-module5-task-app.onrender.com/) to see the public sign-in screen. Run registration and delivery checks on your own deployment using verified sandbox inboxes.

1. **Register:** create an account and receive an email containing a verification link.
2. **Verify the address** by opening the link. In Module 5, select **Verify email** on the confirmation screen, then select **Return to Task App**.
3. **Sign in:** enter your email and password. The server emails a six-digit one-time password (OTP).
4. **Complete sign-in:** enter that OTP in the same browser. Only then can you see or change private tasks.

You stay signed out after verifying your address. Sign-in completes when the server accepts the code for your pending browser session.

## 1. Prepare the Mailgun sandbox

1. Open [Mailgun](https://app.mailgun.com/) and use the Free plan. In **Send**, open the sandbox domain listed under **Domain settings**. Copy the hostname, such as `sandbox-id.mailgun.org`. Use the region shown for the domain.
2. From the domain's **Setup** tab, add two test inboxes you control as [authorized recipients](https://help.mailgun.com/hc/en-us/articles/217531258-Authorized-Recipients). Open the Mailgun invitation in each inbox and confirm it. Verify that both addresses show **Verified** before registering Task App accounts with them. The sandbox delivers only to authorized recipients.
3. Create a [domain sending key](https://documentation.mailgun.com/docs/mailgun/user-manual/api-key-mgmt/rbac-mgmt) for the sandbox if available, or use the approved Mailgun API key for your account. Store the key privately. The server uses `postmaster@DOMAIN` as the sender, with your sandbox hostname in place of `DOMAIN`. The address you enter in the registration form is the recipient.
4. If you cannot activate your account, verify your test addresses, or access a key, message the instructor through Canvas Inbox. While you wait, use the captured-email tests and the Module 4 continuity exercises.

Use fictional task data and a practice password. The earlier Nodemailer and Gmail setup used SMTP. [Render Free blocks the relevant SMTP ports](https://render.com/docs/free#free-web-services), so this course setup sends through Mailgun over HTTPS.

## 2. Configure the server environment

Open the current module's `task-app/server/.env`. On first setup, copy `server/.env.example` to `server/.env` from the `task-app` folder. Keep the database, session, CAPTCHA, and Gemini settings that apply to the module.

```dotenv
APP_ORIGIN=http://localhost:5173
MAILGUN_DOMAIN=sandbox-id.mailgun.org
MAILGUN_API_KEY=your-domain-sending-key
MAILGUN_REGION=us
```

| Setting | Value |
| --- | --- |
| `MAILGUN_DOMAIN` | Your sandbox hostname from Mailgun, without `https://` or a path. |
| `MAILGUN_API_KEY` | Your private Mailgun sending key. |
| `MAILGUN_REGION` | `us`, `eu`, or `au`, matching the region shown for the domain. |
| `APP_ORIGIN` | `http://localhost:5173` with Vite, `http://localhost:3000` when rehearsing the built client locally, or your Render HTTPS origin after deployment. Use the origin without a path. |

Keep the key in the server `.env` locally and in the Render service's environment settings when deployed. Keep `.env` out of Git and the key out of browser settings and recordings. Restart the server after changing its configuration. If you previously used the Gmail example, remove the old Gmail settings from your local and hosted environments.

## 3. Install dependencies and start the app

From the module's `task-app` folder:

```powershell
npm ci --prefix server --include=dev
npm ci --prefix client --include=dev
```

Start two terminals, both initially in `task-app`:

```powershell
# Terminal 1: Module 4
npm start --prefix server
```

```powershell
# Terminal 1: Modules 5–8 instead
npm run dev --prefix server
```

```powershell
# Terminal 2: all five modules
npm run dev --prefix client
```

Module 4's start script loads `.env`. Modules 5–8 use the dev script to load `.env`; their production start script expects hosting environment variables. Run one module at a time and open `http://localhost:5173`.

## 4. Register and verify your email

Choose **Need an account?**, enter a verified Mailgun recipient address and a practice passphrase of 15–128 characters, then select **Register and send verification link**. In Modules 6–8, also complete CAPTCHA when it is enabled.

Open the new email and click its link on the computer running the local servers. In Module 5, select **Verify email** in the app and look for **Email verified**. Then select **Return to Task App**. You are still signed out. A `localhost` link always points to the device where you open it.

The link expires after **30 minutes** and can be used once. To get another link, use the sign-in form: enter the account's email and password, then select **Resend verification link**. Wait at least **60 seconds** between requests. A new link replaces the previous one.

If registration saved the account but email delivery failed, use this resend action after correcting the Mailgun settings or verifying the exact recipient address. Registering the same address again returns an account-conflict error because the account already exists. If an email-security scanner already opened the link, a later click can say it was already used; try signing in to determine whether verification succeeded.

## 5. Sign in with the emailed OTP

Enter the verified address and password, then select **Send login code**. The app shows the code form, but private tasks remain unavailable. Open the new email, copy the six digits, and select **Verify code and sign in** in the browser where you entered the password. Preserve a leading zero if there is one.

- Each OTP expires after **five minutes** and allows at most **five incorrect/correct comparison attempts** in total.
- You can request another code after **60 seconds**. Only the current challenge for that account works; starting a newer login can invalidate an earlier attempt in another browser.
- Refreshing the page restores an unexpired pending code form. It does not extend the code's expiry.
- After expiry, select **Start again** and enter the password again. **Start again** cancels this browser's pending session.
- A successful code is consumed once. The server creates a fresh authenticated session and CSRF token. Signing out destroys that session.

Do not send a code in a URL, store it in localStorage, or put it into a project commit. Keep verification links and OTPs in your test inbox. The normal server keeps them out of terminal logs.

## 6. Trace the files in order

| File inside `task-app` | What to learn |
| --- | --- |
| `server/email.js` | Read server settings and send a plain-text HTTPS request to the Mailgun Messages API. |
| `server/models.js` | Store `emailVerifiedAt`, token/code digests, expiry times, resend times, and an OTP attempt count. |
| `server/identity.js` | Create random links/codes, enforce expiry and cooldown, and consume challenges with conditional database updates. |
| `server/auth.js` | Register, verify email, resend, start login, verify OTP, guard private routes, and log out. |
| `server/app.js` | Run session, CSRF, rate-limit and authentication middleware before private task routes. |
| `client/src/AuthPanel.jsx` | Switch between account details and the pending OTP form and explain failures. |
| `server/auth.test.js` | Exercise links, delivery failures, incorrect/expired/reused codes, concurrent requests, and denied private access. |

The verification link contains a long random secret. MongoDB stores its SHA-256 digest rather than the original link token. An OTP has only six digits, so its digest uses HMAC with a server secret; plain hashing alone would make guessing every six-digit value too easy after a database leak. Neither mechanism replaces the separate password hashing from lesson 4.4.

The database update includes conditions such as “not expired” and “challenge matches.” A successful consume clears the stored challenge. This matters because two requests can arrive together: checking in one request and deleting much later could allow both to succeed. OTP attempt increments and successful consumption use conditional updates.

## 7. Check your own result

Run `npm test --prefix server` from `task-app`. The tests capture messages in memory and run without Mailgun credentials or external requests. They exercise real Express routes with controlled data models. Verify MongoDB and delivery to your real test inboxes separately.

Then verify the real app manually:

1. Register a fresh practice account using a verified Mailgun recipient. Check that the message reaches the inbox and try signing in before clicking the verification link.
2. Open the link and confirm verification. In Module 5, use the **Verify email** button. Repeat the verification attempt using the same link and check that the app reports it has already been used.
3. Enter the correct password; confirm that tasks remain unavailable before the OTP.
4. Try an incorrect OTP, then the correct code. Confirm that private tasks appear only after completion.
5. Sign out and confirm that private requests are denied. Test a second account in a separate browser profile to check task ownership.
6. Record expiry, resend, failed-delivery, and restart results. After restarting the normal app, MongoDB should retain the verified account and tasks.

Older practice accounts are not marked verified automatically. Use **Resend verification link** with the existing password. Existing password-only sessions must sign in again and complete an OTP. This update does not delete or migrate tasks.

## 8. Troubleshoot one layer at a time

| Symptom | What to check |
| --- | --- |
| Startup asks for Mailgun settings | Edit the current module's server `.env` and check the domain, sending key, region, and start command. |
| Mailgun rejects the send | Check the API region, sandbox domain, sending key, and whether the exact recipient address shows **Verified** in Mailgun. |
| Mailgun accepts the send but the inbox is empty | Check Spam and Mailgun's delivery events. An accepted request queues a message. Check the inbox to verify delivery. |
| Link opens the wrong page | Check `APP_ORIGIN`, keep both development servers running, and open local links on the development computer. |
| Link is invalid or already used | Use the newest link. If it was already opened, try signing in; otherwise request a replacement. |
| Code is rejected | Use the newest six-digit code in the original pending browser session. After five attempts or five minutes, request a replacement or start again. |
| Account already exists after failed mail | Use the existing credentials with **Resend verification link**. Do not delete the database to retry. |
| Gemini mock mode is enabled | The normal app uses Mailgun for account email in both mock and live planner modes. |

## Classroom scope

This implementation is **email-based two-step login**. It is easy to trace, but it is not phishing-resistant MFA and does not guarantee an independent possession factor: email access may itself depend on a password. Lesson 4.16 compares it with authenticator apps and passkeys. See [OWASP's explanation of email as an authentication step](https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html#email).

Password recovery, changing an account's email, authenticator enrollment, and recovery-code management are not implemented in this checkpoint. Do not bypass email verification by setting `emailVerifiedAt` manually in your project. Account recovery and stronger factors require their own design and verification.

Modules 7–8 retain a separate **loopback-only memory demo** for the planner. Its seeded fictional account is already verified; after entering its public practice password, read the simulated OTP in that demo's terminal. It sends no email and ignores `.env`. Use the normal MongoDB server to practice the Mailgun workflow described above.
