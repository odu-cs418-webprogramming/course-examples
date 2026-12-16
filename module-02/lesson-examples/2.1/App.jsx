import WelcomeMessage from "./WelcomeMessage";

const title = "Campus Events";
const heading = <h1>{title}</h1>;

function App() {
  return (
    <main>
      {heading}
      <WelcomeMessage />
    </main>
  );
}

export default App;
