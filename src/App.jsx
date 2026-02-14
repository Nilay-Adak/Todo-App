import { useState } from "react";
import "./App.css";
import AppName from "./components/AppName";
import AddTask from "./components/AddTask";
import TodoItem from "./components/TodoItem";

function App() {
  const [todos, setTodos] = useState([]);

  const handleAddTask = (taskName, taskDate) => {
    if (taskName === "" || taskDate === "") return;

    const newTodo = {
      id: Date.now(),
      name: taskName,
      date: taskDate,
    };

    setTodos([...todos, newTodo]);
  };

  const handleDelete = (id) => {
    const updatedTodos = todos.filter((todo) => todo.id !== id);
    setTodos(updatedTodos);
  };

  return (
    <div className="container">
      <center className="todo-container">
        <AppName />
        <AddTask onAddTask={handleAddTask} />

        <div className="item-container">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </center>
    </div>
  );
}

export default App;