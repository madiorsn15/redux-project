import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";
import Filter from "./components/Filter";

function App() {
  return (
    <div className="app">
      <h1>Ma ToDo List</h1>
      <AddTask />
      <Filter />
      <ListTask />
    </div>
  );
}

export default App;