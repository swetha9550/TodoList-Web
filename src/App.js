import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>TODO LIST</h1>
      <TodoList />
    </div>
  );
}

export default App;
