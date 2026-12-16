# 2.5 Understanding the React Application Structure

The video traces the same frontend from [Lesson 2.4](../2.4/README.md). Open these files in order.

1. [`index.html`](../2.4/frontend/index.html) declares the page title, the empty `root` element, and the script that loads the React entry file.
2. [`src/main.jsx`](../2.4/frontend/src/main.jsx) imports the global stylesheet, finds `root`, and renders `App` into it.
3. [`src/App.jsx`](../2.4/frontend/src/App.jsx) supplies the heading and paragraph shown in the browser.

The HTML references the [public favicon](../2.4/frontend/public/favicon.svg) by its URL. The JavaScript entry file imports [`src/index.css`](../2.4/frontend/src/index.css). Check [`package.json`](../2.4/frontend/package.json) for the dev and build scripts and [`package-lock.json`](../2.4/frontend/package-lock.json) for the versions npm resolved.
