import { useState } from "react";
import { BrowserRouter, Link, Route, Routes, useParams } from "react-router-dom";

const events = [
  { id: "react-workshop", title: "React Workshop", location: "Computer Lab" },
  { id: "career-fair", title: "Career Fair", location: "Student Center" },
  { id: "study-group", title: "Study Group", location: "Library" },
];

function EventsPage() {
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const matchingEvents = events.filter(event => event.title.toLowerCase().includes(search));

  return (
    <>
      <h1>Campus Events</h1>
      <label htmlFor="event-search">Filter by event title</label>{" "}
      <input
        id="event-search"
        type="search"
        value={query}
        onChange={event => setQuery(event.target.value)}
      />
      <p role="status">
        {matchingEvents.length
          ? `${matchingEvents.length} matching ${matchingEvents.length === 1 ? "event" : "events"}.`
          : "No matching events. Try another search."}
      </p>
      {matchingEvents.length > 0 && (
        <ul>
          {matchingEvents.map(event => (
            <li key={event.id}>
              <Link to={`/events/${event.id}`}>{event.title}</Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function EventDetailsPage() {
  const { eventId } = useParams();
  const event = events.find(item => item.id === eventId);

  if (!event) {
    return (
      <>
        <h1>Event not found</h1>
        <Link to="/events">Browse events</Link>
      </>
    );
  }

  return (
    <>
      <h1>{event.title}</h1>
      <p>Location: {event.location}</p>
      <Link to="/events">Browse events</Link>
    </>
  );
}

function NotFoundPage() {
  return (
    <>
      <h1>Page not found</h1>
      <Link to="/events">Browse events</Link>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <main>
        <Routes>
          <Route path="/" element={<EventsPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/events/:eventId" element={<EventDetailsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
