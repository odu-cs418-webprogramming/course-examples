# 2.7 Creating Functional Components

The [starting App](App.jsx) defines `Header` in the same file. Copy [the video App](video/App.jsx) and [`components/Header.jsx`](video/components/Header.jsx) into the practice app's `src` folder to follow the refactor. The page should still show the heading, workshop card, and footer.

Canvas also shows how a file can export more than one component by name. In this snippet, the two functions would go in `src/components/Layout.jsx`.

```jsx
export function Header() {
  return <header>Campus Events</header>;
}

export function Footer() {
  return <footer>Copyright 2026</footer>;
}
```

Import those names with braces from `src/App.jsx`.

```jsx
import { Header, Footer } from "./components/Layout";
```
