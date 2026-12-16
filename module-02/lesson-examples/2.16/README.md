# 2.16 Updating State Correctly

The [counter demo](App.jsx) already matches the video. The Canvas screen also shows how to change one property of an object or replace one item in an array. These fragments are for use inside a component's event handlers, with the variables and setters supplied by that component.

```jsx
setFormData({
  ...formData,
  title: event.target.value
});
```

```jsx
setTasks(tasks.map(task =>
  task.id === selectedId ? { ...task, completed: true } : task
));
```

The replacement value comes after the spread so it takes precedence. Use a functional updater when another queued update could affect the previous value. The [controlled-form example](../2.18/App.jsx) shows a functional updater for a form object.
