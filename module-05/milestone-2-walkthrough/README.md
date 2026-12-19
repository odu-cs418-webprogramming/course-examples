# Milestone 2 practice walkthrough — Projects and Tasks

Use this optional practice in Module 5 to connect the resource concepts from Modules 2–4. The example has two project-specific collections, `projects` and `projecttasks`, plus the existing user collection. You will create a project, add a task to it, open the task's detail view, edit it, and confirm deletion. The same session and CSRF controls from Module 5 protect these operations.

The example is for practice. Apply the patterns to your own approved project and follow the Milestone 2 assignment in Canvas. Your practice changes do not require a separate submission.

## 1. Create a separate practice copy

Complete the [Getting Started guide](../../GETTING_STARTED.md) if necessary. Stop any earlier module's development servers. Open a terminal at the root of `course-examples` on Windows or macOS:

```bash
node module-05/milestone-2-walkthrough/prepare.mjs ../milestone2-practice
cd ../milestone2-practice
npm ci --prefix server --include=dev
npm ci --prefix client --include=dev
```

The first command creates a new sibling folder called `milestone2-practice`, copies the Module 5 client and server source and lockfiles, and adds this walkthrough's files. It skips local environment files and installed packages. If the destination already exists, choose a different new folder name. `npm ci` installs the locked dependencies. Open the new `milestone2-practice` folder in VS Code using **File > Open Folder**.

### Quick local practice using fictional accounts

This mode runs with in-memory fixtures, so you can explore the UI and ownership checks without setting up a database or email delivery. In two terminals, both opened at `milestone2-practice`:

Terminal 1:

```bash
node server/milestone2-demo.js
```

Terminal 2:

```bash
npm run dev --prefix client
```

Open `http://localhost:5173/`. Use one of the two preverified fictional accounts:

| Email | Password |
| --- | --- |
| `learner-a@example.test` | `Local practice passphrase 5!` |
| `learner-b@example.test` | `Local practice passphrase 5!` |

Select **Send login code**, read the six digits in Terminal 1, and enter them in the browser. The memory server prints simulated email only in its own terminal and discards all records when stopped. Use fictional data. For real database persistence, use the next setup instead.

### Run with your practice MongoDB database and Mailgun

Stop both memory-demo terminals first. Open the `server` folder inside `milestone2-practice` and [copy `.env.example` to `.env`](../../GETTING_STARTED.md#6-understand-environment-files). Follow the [database guide](../../docs/DATABASE_SETUP.md) and [Mailgun setup](../task-app/AUTH_SETUP.md). Set `MONGODB_URI` to a separate practice database named `cs418_milestone2_practice` on your own local MongoDB server or Atlas cluster. Generate a session secret, supply your own Mailgun sandbox values, keep `NODE_ENV=development`, `SERVE_CLIENT=false`, and set `APP_ORIGIN=http://localhost:5173`. Never copy a real project `.env` into the course examples repository.

Open two terminals in `milestone2-practice`:

```bash
# Terminal 1 — backend
npm run dev --prefix server
```

```bash
# Terminal 2 — React client
npm run dev --prefix client
```

Open `http://localhost:5173/`, register with an authorized Mailgun inbox, verify the received link, and sign in with the emailed code. The same practice workflow works with persisted database records. Complete Module 6 security requirements separately in your own project before a public Milestone 2 release.

## 2. Understand why there are two models

| Collection | Example fields | Purpose |
| --- | --- | --- |
| `projects` | `name`, `owner` | Store a private project. The compound unique index prevents the same user creating two projects with the same name. |
| `projecttasks` | `title`, `completed`, `owner`, `project` | Store tasks belonging to one project. The index on owner, project and creation time supports the owner-scoped list. |

`project` is a MongoDB ObjectId referencing a `Project` document. MongoDB does not enforce the relationship automatically. Before creating a task, the server validates the parent project's ID and checks that it belongs to the signed-in user. The owner is taken from the authenticated session, not a value supplied by the client. The practice allows creation and selection of projects and full CRUD for tasks. It does not delete projects, so a parent cannot disappear while it has related tasks.

Open [the complete model definitions](files/server/milestone2-models.js). Compare them with `server/models.js` in your generated practice copy and the relationship and index examples in Module 3, Lesson 3.15.

## 3. Trace the new API operations

In your generated practice copy, `server/app.js` registers the new routes using the existing authentication, session, CSRF and error middleware. Open [milestone2-routes.js](files/server/milestone2-routes.js) to see every operation. The API handles one project-specific workflow with two related collections.

| Method and path | Input or result | What to verify |
| --- | --- | --- |
| `POST /api/projects` | `{ "name": "Study planner" }` → 201 | A nonempty project name and a unique owner/name pair. |
| `GET /api/projects` | 200 with `{ projects }` | Only the signed-in user's projects. |
| `POST /api/project-tasks` | `{ "projectId": "…", "title": "Review slides" }` → 201 | The referenced project exists and belongs to the user. |
| `GET /api/project-tasks?projectId=…` | 200 with `{ tasks }` | Only that user's tasks in the selected project. |
| `GET /api/project-tasks/:taskId` | 200 with `{ task }` | The actual individual record, using the owner filter. |
| `PATCH /api/project-tasks/:taskId` | `{ "title": "Review slides tonight", "completed": true }` → 200 | Only permitted fields can change. The owner and relationship stay fixed. |
| `DELETE /api/project-tasks/:taskId` | 204 | The owner-filtered record is removed. |

An unauthenticated read returns 401, an invalid ID or body returns 400, and a record belonging to another account returns 404. Cookie-authenticated writes also require the session's CSRF token. The existing error middleware returns a safe response with a request identifier. Use the API table as a pattern for your own resource and data model.

## 4. Follow the React detail view

Open [the walkthrough's React source](files/client/src/main.jsx). The project selector supplies a project ID for the task list. Each **View details** button calls the individual `GET /api/project-tasks/:taskId` route, saves the returned record in component state, and opens an editable detail panel. The save button sends a PATCH request with the title and completion status. The delete button offers a confirmation before sending DELETE. The client replaces or removes the matching record from its list using the server result.

Your own project's detail view can also be a React Router page, using the dynamic route and navigation patterns in Lesson 2.22. The necessary behavior is that the detail view requests the individual record from the backend and handles both success and failure.

| Try this in the browser | Expected result |
| --- | --- |
| Create a project named **Study planner** and add a task called **Review slides**. | The task appears in that project. A second project has a separate task list. |
| Select **View details: Review slides**. | The Network tab shows an individual GET request and the panel displays the saved task ID and editable fields. |
| Change the title, mark it completed, and select **Save changes**. | PATCH succeeds and the list and detail show the new values. |
| Refresh the browser, select the same project and reopen the task. | The updated record is returned. In memory mode it persists until the demo server stops. In MongoDB mode it persists across server restarts. |
| Select **Delete task**, then **Cancel**. | The task remains. Confirm deletion afterward and the list becomes empty. |
| Sign out and sign in as account B. | Account B cannot see account A's project or tasks. |

## 5. Verify ownership at the API boundary

The browser alone does not establish access control. From the generated practice folder, with server dependencies installed, run:

```bash
node --test server/milestone2.test.js
```

The [test](files/server/milestone2.test.js) signs in two fictional accounts, checks missing CSRF and invalid input, creates two owned projects, creates a task in one, reads the detail, updates it and deletes it. It also attempts to create a task in another account's project and read, change and delete account A's task using account B. All those attempted accesses are rejected, and the stored task remains unchanged. The tests use controlled fixtures. Repeat the two-account checks with your own real database and deployed application for milestone evidence.

## 6. Apply the pattern in your project

Choose two simple related collections from your approved proposal. For example, a study application could have study plans and study sessions, or an event application could have events and registrations. Implement two useful workflows and complete create, list/detail read, update and confirmed delete for one main resource. Reuse the authentication, validation and error handling you already implemented. Start this work early in Module 5, reach a working deployed baseline, and use Module 6 for accessibility, security, real CAPTCHA testing, retests and your recording.
