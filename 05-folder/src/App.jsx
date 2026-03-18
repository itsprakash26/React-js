import Card from "./components/card";

function App() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
      {Card()}
    </div>
  );
}

export default App;
