import AddTodo from "./components/AddTodo.jsx";
import AppName from "./components/AppName.jsx";
import TodoItems from "./components/TodoItems.jsx";
import "./App.css";

function App() {
  const todoItems = [
    {
      todoName: "Buy Bread",
      todoDate: "1/13/2024",
    },
    {
      todoName: "Buy Milk",
      todoDate: "1/12/2024",
    },
  ];

  return (
    <center className="todo-container">
      <AppName />
      <AddTodo />
      <TodoItems todoItems={todoItems} />
    </center>
  );
}

export default App;
