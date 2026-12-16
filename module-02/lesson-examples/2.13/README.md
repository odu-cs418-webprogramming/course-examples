# 2.13 Conditional Rendering

Use [the video App](video/App.jsx) with the practice template and add `?case=loading`, `?case=error`, `?case=empty`, or `?case=success` to the root URL. Each query gives the same component a different set of inputs.

The video also shows a Canvas fragment using a ternary to choose between two elements.

```jsx
{isRegistered ? (
  <p>You are registered.</p>
) : (
  <button type="button">Register</button>
)}
```

Use logical AND to display optional content, such as an error message. For a numeric condition, use a comparison such as `count > 0 && <List />`. A zero on the left side can render as `0`.

```jsx
{errorMessage && <p role="alert">{errorMessage}</p>}
```

These fragments assume the surrounding component already defines the values it uses.
