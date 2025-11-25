import ListGroup from "./components/ListGroup";

function App() {
  const list = ["New York", "Miami", "San Francisco"];

  return (
    <div>
      <ListGroup onSelectItem={() => {}} items={list} heading="Cities" />
    </div>
  );
}

export default App;
