import { useEffect, useMemo, useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoItem from "./components/TodoItem";

const STORAGE_KEY = "saiket_task_3_todos_v1";

const DEFAULT_TODOS = [
  { id: 1, title: "Review React state & props", completed: true },
  { id: 2, title: "Implement add, edit, and delete actions", completed: false }
];

export default function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_TODOS;
    } catch {
      return DEFAULT_TODOS;
    }
  });
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch {
      // Ignore storage quota errors in restricted browsers
    }
  }, [todos]);

  const addTodo = (title) => {
    setTodos((prev) => [
      { id: Date.now(), title, completed: false },
      ...prev
    ]);
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const editTodo = (id, title) => {
    setTodos((prev) =>
      prev.map((item) => (item.id === id ? { ...item, title } : item))
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((item) => !item.completed));
  };

  const visibleTodos = useMemo(() => {
    if (filter === "active") return todos.filter((t) => !t.completed);
    if (filter === "completed") return todos.filter((t) => t.completed);
    return todos;
  }, [todos, filter]);

  const remainingCount = todos.filter((t) => !t.completed).length;

  return (
    <main className="app-shell">
      <section className="todo-card">
        <header className="card-header">
          <span className="pill">SaiKet Systems • Task 3</span>
          <h1>React To-Do List</h1>
          <p className="subtitle">
            Add, edit, complete, filter, and delete tasks with React state hooks.
          </p>
        </header>

        <TodoForm onAddTodo={addTodo} />

        <div className="toolbar">
          <div className="filters" role="group" aria-label="Task filters">
            {["all", "active", "completed"].map((tab) => (
              <button
                key={tab}
                type="button"
                className={`filter-btn ${filter === tab ? "active" : ""}`}
                onClick={() => setFilter(tab)}
              >
                {tab[0].toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
          <span className="counter">{remainingCount} left</span>
        </div>

        <ul className="todo-list">
          {visibleTodos.length === 0 ? (
            <li className="empty-state">No tasks in this view.</li>
          ) : (
            visibleTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onEdit={editTodo}
                onDelete={deleteTodo}
              />
            ))
          )}
        </ul>

        <footer className="card-footer">
          <span>Saved automatically to localStorage</span>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={clearCompleted}
          >
            Clear Completed
          </button>
        </footer>
      </section>
    </main>
  );
}
