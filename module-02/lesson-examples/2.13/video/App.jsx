function EventsPanel({ isLoading, error, events }) {
  if (isLoading) return <p role="status">Loading events…</p>;
  if (error) return <p role="alert">{error}</p>;
  if (events.length === 0) return <p>No events match your search.</p>;
  return (
    <ul>{events.map(event => <li key={event.id}>{event.title}</li>)}</ul>
  );
}

const examples = {
  loading: { isLoading: true, error: '', events: [] },
  error: { isLoading: false, error: 'Could not load events. Try again later.', events: [] },
  empty: { isLoading: false, error: '', events: [] },
  success: { isLoading: false, error: '', events: [{ id: 1, title: 'React Workshop' }] },
};

export default function App() {
  const exampleName = new URLSearchParams(window.location.search).get('case');
  const props = Object.hasOwn(examples, exampleName) ? examples[exampleName] : examples.success;
  return <main><h1>Events</h1><EventsPanel {...props} /></main>;
}
