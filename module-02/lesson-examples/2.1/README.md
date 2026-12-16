# 2.1 Introduction to React

## Try the JSX examples

1. Make a copy of the [React practice template](../README.md#first-setup).
2. Copy [`App.jsx`](App.jsx) and [`WelcomeMessage.jsx`](WelcomeMessage.jsx) into the copy's `src` folder. Replace the template's `App.jsx` and keep its `main.jsx`.
3. Run `npm run dev` from the practice app and open the URL that Vite prints. Look for **Campus Events** and **Welcome to Campus Events**. In `App.jsx`, change the value of `title` and see which heading changes.

## Match the browser demo

Follow the [Campus Events run instructions](../../README.md#run-it) to start the full app from the video. On the Browse page, search for `library`, then try a query such as `xyz` to see the empty state. Clear the filters to restore the list and open an event to see its detail page.

Read [`EventsPage.jsx`](../../react-events/src/pages/EventsPage.jsx) for the search and count, [`EventCard.jsx`](../../react-events/src/components/EventCard.jsx) for the reusable card, and [`App.jsx`](../../react-events/src/App.jsx) for the routes.

## Follow the HTML, CSS, and JavaScript snippets

HTML describes the content and the button.

```html
<section>
  <h2>Web Development Workshop</h2>
  <p>Learn how to build interactive websites.</p>
  <button type="button">View Details</button>
</section>
```

CSS controls how the card looks. Add `class="event-card"` to the HTML section to apply these styles.

```css
.event-card {
  padding: 20px;
  border: 1px solid #cccccc;
  border-radius: 8px;
  background-color: #ffffff;
}
```

JavaScript determines whether enough seats are available.

```js
const availableSeats = 25;
const requestedSeats = 2;

const canRegister = requestedSeats <= availableSeats;
```
