# Practice one React lesson at a time

Start with the [2.1 JSX heading and welcome component](2.1/README.md) and the [2.2 JavaScript event-data script](2.2/README.md). The JavaScript script runs directly in Node.js. Use the React practice template for Lesson 2.1 and the examples from lessons 2.6–2.23. The full Campus Events project is in [`../react-events`](../react-events/README.md).

## First setup

Use Node.js 24.x. From `module-02/lesson-examples`, copy `practice-template` to a **new separate folder outside this repository**, such as `react-lesson-practice` in your own development directory. Keep the original template unchanged. The template includes the same pinned React, React Router 7, and Vite dependencies as the companion.

Open a terminal inside your new practice folder:

```powershell
npm ci --include=dev
npm run dev
```

Open the localhost URL printed by Vite. The default example shows a React Workshop with 12 available seats. Do not open `index.html` through a file URL. Stop the server with Ctrl+C.

## Select a lesson

Preserve any changes you want to keep before replacing a practice file. Copy the example's source files into your practice app's `src` folder. Replace `App.jsx` and keep `src/main.jsx` from the template. For 2.1 also copy `WelcomeMessage.jsx`. For 2.9 also copy `App.css`. For 2.23 also copy `components`, `data`, and `pages`.

For example, after copying the files from `2.18`, run the practice app and enter text to observe the controlled form and live preview. Run `npm run build` from the practice folder to check imports and JSX. A successful build does not replace testing the interaction.

Lessons 2.20–2.22 include their own `BrowserRouter`. The template’s `main.jsx` deliberately does not add another router. Open the root URL when switching examples; an old detail URL may not exist in the next example.

The short fragments earlier in each Canvas lesson explain syntax and may require surrounding variables, imports, or components. Only the complete examples in these numbered folders are intended as replacements for practice files. Images mentioned in fragments are placeholders unless an asset is supplied.

## Week 2 practice checkpoint

Copy [weekly-checkpoint/App.jsx](weekly-checkpoint/App.jsx) to your practice app's `src/App.jsx`. It combines a controlled event-title filter, list keys, and a URL-based detail page. Keep the template's `src/main.jsx` because this example sets up its own router. Follow the [Week 2 checks](../../docs/WEEKLY_CHECKPOINTS.md#week-2--filter-an-event-list-and-open-a-detail-route) for the expected results.

## Connect the lesson to your project

Predict the result, run the complete example, try its failure or boundary case, then explain the state/data path. Study the corresponding files in `react-events` to see how the concept fits into a larger app. Implement one understood change in your own project and keep the existing application contracts intact.
