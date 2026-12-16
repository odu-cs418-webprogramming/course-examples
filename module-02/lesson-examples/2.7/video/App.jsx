import Header from './components/Header.jsx';

function EventCard() {
  return <article><h2>React Workshop</h2><p>Location: Computer Lab</p></article>;
}
function Footer() {
  return <footer><p>Campus Events learning example</p></footer>;
}
export default function App() {
  return <><Header /><main><EventCard /></main><Footer /></>;
}
