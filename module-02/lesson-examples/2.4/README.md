# 2.4 Creating a React Application with Vite

The [`frontend` folder](frontend/) contains the finished practice app shown in the recording. The edit is in [`src/App.jsx`](frontend/src/App.jsx). Run the saved example from the root of the course-examples repository.

```powershell
cd module-02/lesson-examples/2.4/frontend
npm ci --include=dev
npm run dev
```

Open the URL printed by Vite. The page should say **Campus Events**, followed by **Find and register for activities across campus.** Stop the server with Ctrl+C, then run `npm run build` from the same folder to create `dist`.

## Recreate the edit

If your assigned repository already contains a React starter, run `npm install` and `npm run dev` in the folder with its `package.json`. If your assigned repository has only a README, run the scaffold command from that repository's root.

```powershell
npm create vite@latest frontend -- --template react
cd frontend
npm install
npm run dev
```

Open the starter in the browser. In `src/App.jsx`, make the heading and paragraph edit from the video, then check that the page updates.
