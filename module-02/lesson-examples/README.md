# Practice one React lesson at a time

Start with the [2.1 JSX heading and welcome component](2.1/README.md) and the [2.2 JavaScript event-data script](2.2/README.md). The JavaScript script runs directly in Node.js. Use the React practice template for Lesson 2.1 and the React examples from Lessons 2.6–2.24. The full Campus Events project has its own [run instructions](../react-events/README.md).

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

## Follow the videos

For a folder with both a lesson example and a `video` subfolder, first copy the lesson's source files into your practice app's `src` folder. Then copy the files inside `video` over them, keeping any subfolders. This lets you start from the reading and apply the edit shown in the recording.

| Lesson | Code or steps from the video |
| --- | --- |
| [2.3](2.3/README.md) | Check Node and npm, locate `package.json`, and run the existing Campus Events app. |
| [2.4](2.4/README.md) and [2.5](2.5/README.md) | Run the same finished Vite frontend and trace its HTML, entry file, and component. |
| [2.6](2.6/README.md) | Start with 12 seats, then use the video file to see the workshop with zero seats. |
| [2.7](2.7/README.md) | Move the header into its own file and compare named and default exports. |
| [2.8](2.8/video/App.jsx) | Move the Career Fair card from Student Center to Main Library. |
| [2.9](2.9/README.md) | Import the calendar SVG and compare the path for a public asset. |
| [2.10](2.10/video/App.jsx) | Give the Career Fair an explicit location to override the default prop. |
| [2.11](2.11/video/App.jsx) | Add **Open the preview** to the checklist passed as children. |
| [2.12](2.12/video/App.jsx) | Open the root URL for the open events. Add `?case=empty` to see the empty list. |
| [2.13](2.13/README.md) | Try the four view states and compare the ternary and logical AND examples. |
| [2.16](2.16/README.md) | Run the counter and review the object and array update snippets. |
| [2.14–2.15 and 2.17–2.22](../../docs/LESSON_MAP.md#module-2-react-foundations) | Use the existing numbered lesson files. |
| [2.23](2.23/video/data/events.js) | Copy the video data file over `src/data/events.js` to add **Study Jam**. |
| [2.24](2.24/README.md) | Try the misspelled import in the practice copy and restore the working example. |
| [2.25](2.25/README.md) | Revisit the controlled form shown in the planning video. |

## Week 2 practice checkpoint

Copy [weekly-checkpoint/App.jsx](weekly-checkpoint/App.jsx) to your practice app's `src/App.jsx`. It combines a controlled event-title filter, list keys, and a URL-based detail page. Keep the template's `src/main.jsx` because this example sets up its own router. Follow the [Week 2 checks](../../docs/WEEKLY_CHECKPOINTS.md#week-2--filter-an-event-list-and-open-a-detail-route) for the expected results.

## Connect the lesson to your project

Predict the result, run the complete example, try its failure or boundary case, then explain the state/data path. Study the corresponding files in `react-events` to see how the concept fits into a larger app. Implement one understood change in your own project and keep the existing application contracts intact.
