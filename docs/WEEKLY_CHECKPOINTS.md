# CS418/518 weekly practice checkpoints

Start in the root of the course examples repository. Each checkpoint is a practice exercise with an expected result. The corresponding Canvas module explains what to read and what to submit.

## Week 1 · One change and one request

Use [Module 1](../module-01/README.md) and your assigned private repository. Edit its README, review the change with `git diff`, commit the file, and push. Compare your newest `git log -1 --oneline` entry with the commit visible on GitHub. If repository access is pending, do the browser check while you wait and save a local README draft.

Open any ordinary page you can access. Open DevTools, select Network, reload, and select the main document. For a direct page load, expect to see a `GET` request and the response status. Record your actual status and content type. A status can differ on a cached reload or after a redirect. Find one response header and explain what it tells the browser.

## Week 2 · Filter an event list and open a detail route

Use Node.js 24.x and the [React practice template](../module-02/lesson-examples/README.md). Copy the template to your separate practice folder. Replace that folder’s `src/App.jsx` with the [Week 2 practice file](../module-02/lesson-examples/weekly-checkpoint/App.jsx). Keep the template’s `src/main.jsx` and dependencies. From the practice folder, run `npm ci --include=dev` on first setup and then `npm run dev`. Open the URL Vite prints.

| Try this | Expected result |
| --- | --- |
| Open the list with an empty filter | All three events appear. |
| Enter `  REACT  ` | Only React Workshop appears. The filter ignores leading/trailing spaces and case. |
| Enter `zzzz` | A message explains that there are no matching events. |
| Open React Workshop | The URL ends in `/events/react-workshop` and the detail page shows Computer Lab. |
| Change the URL path to `/events/missing` | The event-not-found page offers a way back to the list. |

Find where React stores the query, derives the visible list, and passes the event ID to the detail route. Add a fourth event with its own ID and check that its detail route works too. This example uses sample data in `App.jsx`.

## Week 3 · Create a task and read the same record

From `module-03/task-api`, install the locked packages using the [module setup](../module-03/README.md), then run `node examples/minimal-server.js`. Open `http://localhost:3000/api/health` and expect HTTP 200 with `{"status":"ok"}`. Stop that process. Configure the full Task API and start it using the module README.

With your API client, post `requests/create-task.json` to `http://localhost:3000/api/tasks` as JSON. Expect HTTP 201 and an `id`. Read `GET /api/tasks/ID` using the returned value. Expect HTTP 200 with the same ID and title, **Read Module 3**. Find the document in your practice database and compare the MongoDB `_id` with the API ID. Send `requests/invalid-task.json` as a separate create request. Expect HTTP 400. Recheck the list to verify no one-character title was stored.

## Week 4 · Observe the session transition

Follow the [Module 4 setup](../module-04/README.md) and [mail setup](../module-04/task-app/AUTH_SETUP.md). Use an inbox that shows Verified in your Mailgun sandbox. In another tab of the same browser profile, open DevTools Network, then visit `http://localhost:5173/api/auth/me`. Refresh that tab after each account action. Expect 401 after registration, after email verification, and while a one-time code is pending. A valid code completes the login. The next check should return 200 and the signed-in account. Refresh the app to check that the session is restored. Sign out and observe 401 again.

Record which action moved the account forward and what private data became available. Keep tokens, credentials, and full email messages out of your notes.

## Week 5 · Validate one form and verify the hosted app

Open the [live Module 5 Task App](https://cs418-module5-task-app.onrender.com/) to see the public sign-in screen. Record evidence from your own hosted revision.

Run the [Module 5 Task App](../module-05/README.md). Submit a valid title and confirm that it appears in the list. Enter only spaces in the title and submit. Expect a useful title error and no new task. If a write ends with a timeout, first refresh the list to see whether the server saved it.

Use the [deployment checklist](../module-05/task-app/DEPLOYMENT_CHECKLIST.txt) to check the Render Free service, Atlas database, and Mailgun sandbox settings. Rehearse locally, then use the public HTTPS URL. Confirm that verification mail and login codes arrive, sign-in survives refresh, and a task still appears after reloading. Record the revision, URL, and results you actually observed.

## Week 6 · Check keyboard behavior and CAPTCHA in their own environments

Follow the [Module 6 setup](../module-06/README.md). In the full Task App, use the keyboard to open a deletion dialog, press Escape to cancel, and check that the task remains and focus returns to the control that opened the dialog. Use the narrow-screen layout to check for clipped labels or controls. For a practice run without MongoDB, the module README points to the separate accessibility lab.

Check the hosted registration form separately using an approved CAPTCHA configuration. Record the actual hostname, whether the challenge is usable, and whether a completed challenge permits an otherwise valid test registration. Follow Lesson 6.14 to study how the server handles a missing, rejected, or expired result.

## Week 7 · Trace one generated suggestion through review and save

Follow [Module 7’s practice-mode instructions](../module-07/task-app/GEMINI_SETUP.md). From `module-07/task-app`, run `npm run evaluate:mock` for deterministic fixture evidence. Use the memory demo or the fully configured app to generate a plan. Selecting **Use draft** fills a field. Verify that the task list changes only after you review the draft and submit the ordinary task form.

Run `npm run lab:provider` and find the simulated timeout result. If you also have the normal app configured, set `AI_MODE=off`, restart it, and verify that ordinary task entry still works while generation is disabled. Record the simulated timeout and the manual-entry check as separate observations.

When you have approved live access, run the live browser workflow and log that result separately. Record one AI-assisted development change with the tool, prompt purpose, judgment, test, and actual result.

## Week 8 · Verify one revision from setup to submission

Run `npm run lab:release` from `module-08/task-app` and compare how the [worked exercise](../module-08/README.md) represents pass, fail, and untested results. In your own project, open a fresh checkout of the intended revision and follow its root README. Then repeat one account check and one saved-data check on the public URL.

Here is a fictional evidence row for a public refresh check.

| Environment | Action | Expected | Observed | Revision |
| --- | --- | --- | --- | --- |
| Public HTTPS app in a clean browser session | Sign in with an emailed code and reload | Private dashboard returns | Dashboard reopened and showed the test account’s task | `0123456789abcdef0123456789abcdef01234567` |

Use your own observations. Check that the public URL, recording, and commit-specific root README identify the intended revision. Lesson 8.15 shows the two Canvas submission formats.
