# Module 1 — Git workflow and full-stack foundations

Use this module with Canvas lessons 1.1–1.11. For the Git exercises, practice in your assigned course repository. Use the example below to follow the HTTP requests and responses in Lesson 1.7.

## Trace the workflow

From your own repository directory, inspect the current state:

```powershell
git status
git branch --show-current
git log --oneline -5
```

`status` distinguishes unstaged, staged, and untracked work. The branch command identifies the current branch. The log lists committed checkpoints; it does not show unsaved or uncommitted work.

Make a small meaningful README change. Inspect and commit only that intended file:

```powershell
git diff -- README.md
git add README.md
git diff --staged
git commit -m "Describe the project purpose and first workflow"
git status
```

Use the clone URL and sharing instructions supplied through Canvas. Follow the branch and push instructions for your assigned repository. A local commit is not uploaded until the appropriate push succeeds; confirm the expected commit in GitHub. Never commit a real `.env`, password, database URI, API key, or session secret.

## Explain one request before coding it

For a user creating a record, identify the browser action, HTTP method and path, request body, server validation and permission checks, storage, response status and body, and visible result. The practice server below lets you inspect one complete exchange. Module 3 introduces the Task API.

## Lesson 1.7 — Run the bookstore review demo

The [bookstore review demo](bookstore-review/) uses HTML, CSS, and JavaScript. Use the course’s Node.js 24.x runtime to serve the page and handle review requests. The demo uses built-in Node.js modules and stores reviews in memory until you stop the server.

1. Open a terminal at the root of your local `course-examples` folder and run this command.

   ```bash
   node module-01/bookstore-review/server.mjs
   ```

2. Leave that terminal running. Open [the practice bookstore](http://127.0.0.1:18784/) in Chrome. Open Developer Tools and select **Network** before submitting the form.
3. Leave the rating at `5` and keep the sample comment. Select **Submit review**, then select the `reviews` request in Network. **Headers** shows `POST /api/books/42/reviews` and status `201 Created`. **Payload** shows the rating and comment you sent. **Response** shows the saved review, including its ID.
4. Change the rating to `9` and submit again. Select the new `reviews` request. **Headers** shows status `422`, and **Response** shows the message “Choose a rating from 1 to 5.” The server checks the rating when it processes the request.
5. Press **Ctrl+C** in the terminal to stop the server.

If your terminal is already in `module-01/bookstore-review`, run `node server.mjs`. If port `18784` is in use, check [the practice bookstore](http://127.0.0.1:18784/) for an existing demo. To restart it from your terminal, stop the earlier run with **Ctrl+C** first.

## Ready to continue

You should be able to inspect a diff, make and locate a meaningful commit, explain how to preserve work during a conflict, and distinguish frontend state from durable database storage. Continue with [Module 2](../module-02/README.md) and the [course progression guide](../docs/COURSE_PROGRESSION.md).
