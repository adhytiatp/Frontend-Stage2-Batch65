import { useState } from "react";
import TodoList from "../components/TodoList";
import { initialTodos } from "../utils/dummyData";

export default function TodoPage() {
  const [todos, setTodos] = useState(initialTodos);

  const handleToggle = (id: number) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const allDone = todos.every((todo) => todo.completed);

  return (
    <div className="card" style={{ maxWidth: "400px", margin: "auto" }}>
      <h2>My To Do List</h2>

      <TodoList todos={todos} onToggle={handleToggle} />

      {/* f. Short-circuit evaluation */}
      {allDone && (
        <p style={{ color: "lightgreen", fontWeight: "bold" }}>
          🎉 Hooray! All tasks are done!
        </p>
      )}
    </div>
  );
}
