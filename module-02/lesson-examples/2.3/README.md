# 2.3 Setting Up the React Development Environment

The video runs the [Campus Events app](../../react-events/README.md). From the root of the course-examples repository, follow the commands in the same terminal.

```powershell
node --version
npm --version
cd module-02/react-events
Get-Location
Get-Item package.json
npm ci --include=dev
npm run dev
```

Use Node.js 24.x and open the localhost address printed by Vite. Keep the terminal open while you use the app. Press Ctrl+C in that terminal to stop it.

Open [`package.json`](../../react-events/package.json) to find the dev script and [`package-lock.json`](../../react-events/package-lock.json) to see where npm records resolved versions. If your assigned repository has only a README, check the tools now and follow the scaffold steps in [Lesson 2.4](../2.4/README.md).
