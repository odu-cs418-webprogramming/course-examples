import "./App.css";
import calendar from "./assets/calendar.svg";

export default function App() {
  return (
    <main>
      <h1>Campus Events</h1>
      <article className="event-card">
        <img src={calendar} width="48" height="48" alt="" />
        <h2 className="event-card__title">React Workshop</h2>
        <p>Registration is open.</p>
        <a href="https://www.odu.edu/">Visit ODU</a>
      </article>
    </main>
  );
}
