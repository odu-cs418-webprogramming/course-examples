# 2.9 Styling React Components and Using Assets

Start with the lesson's [`App.jsx`](App.jsx) and [`App.css`](App.css). For the asset demo, use the [video App](video/App.jsx) and copy [`calendar.svg`](video/assets/calendar.svg) to `src/assets/calendar.svg`. Keep the lesson's `App.css`.

For the public-file pattern discussed in the video, a file at `public/logo.png` has the path `/logo.png` when served from the origin root. Use the configured Vite base path when the app is served under a subfolder.

```jsx
<img src={`${import.meta.env.BASE_URL}logo.png`} alt="Campus Events" />
```

Supply an image in `public/logo.png` before trying this fragment. [Lesson 2.5](../2.5/README.md) shows a working public asset in `index.html`.
