# Module 3 — Node, Express, and MongoDB CRUD

`task-api` is a standalone backend. Study how an HTTP request becomes validated data, a Mongoose operation, and a predictable JSON response. It has no React UI or account authentication.

## Setup

Complete the [Getting Started guide](../GETTING_STARTED.md) first. This example needs a running MongoDB database. Follow the [database setup guide](../docs/DATABASE_SETUP.md) to use either Atlas or an installed local MongoDB server.

1. Open the VS Code terminal at the repository root. Navigate to the backend folder and install its dependencies.

   ```bash
   cd module-03/task-api
   npm ci
   ```

2. From `task-api`, [create a local `.env` from `.env.example`](../GETTING_STARTED.md#6-understand-environment-files) if you have not created one yet. Open `.env` in VS Code and set `MONGODB_URI` to your own database using the `module3_tasks` database name. Keep `PORT=3000`. Save the file.

3. Start the API from the `task-api` folder.

   ```bash
   npm start
   ```

The terminal should display `Database connected.` and `API listening at http://localhost:3000`. Leave it running and open [http://localhost:3000/api/health](http://localhost:3000/api/health) in your browser. You should see `{"status":"ok"}`. The API provides JSON responses and has no React interface. Keep the API running for the next exercise. Use `npm run dev` instead of `npm start` if you want Node to restart after JavaScript changes.

## First request flow

On Windows, open a second PowerShell terminal (right-click `task-api` in VS Code Explorer and choose **Open in Integrated Terminal**). Execute the commands below in order. The `$created` variable stores the new task so that the update and delete commands can use its ID.

```powershell
Invoke-RestMethod http://localhost:3000/api/health
$created = Invoke-RestMethod -Method Post -Uri http://localhost:3000/api/tasks -ContentType 'application/json' -Body '{"title":"Review Module 3","description":"Trace the request flow","priority":"high"}'
Invoke-RestMethod http://localhost:3000/api/tasks
Invoke-RestMethod -Method Patch -Uri "http://localhost:3000/api/tasks/$($created.id)" -ContentType 'application/json' -Body '{"completed":true}'
Invoke-RestMethod -Method Delete -Uri "http://localhost:3000/api/tasks/$($created.id)"
```

Creation returns a task with `id`; the list returns `{ items, page, limit }`; patch returns the updated task. Delete removes the practice task. Try a blank title, an unknown field, a malformed identifier, and a valid identifier that does not exist. Check both the HTTP status and the response body; errors return `{ message }`. The request-body examples in `task-api/requests` are ready to use in an API client.

On macOS, open a second terminal in `task-api` and use these equivalent `curl` requests. After the create request, copy the returned `id` and replace `YOUR_TASK_ID` in the last two commands.

```bash
curl -i http://localhost:3000/api/health
curl -i -X POST http://localhost:3000/api/tasks -H 'Content-Type: application/json' --data-binary @requests/create-task.json
curl -i http://localhost:3000/api/tasks
curl -i -X PATCH http://localhost:3000/api/tasks/YOUR_TASK_ID -H 'Content-Type: application/json' --data-binary @requests/update-task.json
curl -i -X DELETE http://localhost:3000/api/tasks/YOUR_TASK_ID
```

## Code map

| Location inside `task-api` | Responsibility |
| --- | --- |
| `server.js`, `config` | Read configuration, connect to MongoDB, then start listening. |
| `app.js`, `routes` | Apply middleware and map HTTP method/path to a handler. |
| `controllers` | Coordinate each CRUD operation and response. |
| `models` | Define document fields, Mongoose validation, and indexes. |
| `validation`, `utils` | Validate incoming values and shape public output. |
| `middleware` | Consistent missing-route/error responses. |
| `examples`, `test`, `requests` | Supporting demonstrations, executable checks, and sample request bodies. |

After the request exercise, stop the API with Ctrl+C in its terminal. Run `npm test` from `task-api` for the supplied tests, which run without a live database. To verify actual persistence, restart the API, create another task, stop and restart the API, and confirm the task is still in the list before deleting it. Stop the API when finished.

## Continue to Module 4

Module 4 adds a client, sessions, CSRF, and task ownership. It also changes task fields, title limits, response envelopes, and Mongoose major version. Keep this complete Module 3 example alongside Module 4; do not replace it with the later source. Read [the contract comparison](../docs/COURSE_PROGRESSION.md) and preserve your own project's chosen contract when adapting it. This unauthenticated API is a local learning checkpoint, not a protected public service.
