# 2.24 Debugging Common React Problems

Start a fresh copy of the [React practice template](../README.md#first-setup). Copy [`App.jsx`](../2.23/App.jsx) and the `components`, `data`, and `pages` folders from [Lesson 2.23](../2.23/). Use the original data file with one workshop. Run `npm run dev` and confirm that the page shows **React Workshop**.

1. Copy the contents of [`EventsPage.with-typo.jsx`](EventsPage.with-typo.jsx) into your practice app's `src/pages/EventsPage.jsx`. Save and check the Vite error. It should say that it failed to resolve `../components/EventCards.jsx` from `src/pages/EventsPage.jsx`.
2. Compare the path with the real filename, [`EventCard.jsx`](../2.23/components/EventCard.jsx). Remove the extra `s` or restore the [working `EventsPage.jsx`](../2.23/pages/EventsPage.jsx).
3. Confirm that **React Workshop** reappears. Stop the server and run `npm run build` to check that the imports resolve.
