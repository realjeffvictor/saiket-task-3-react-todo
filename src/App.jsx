import { useEffect, useMemo, useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoItem from "./components/TodoItem";

const STORAGE_KEY = "saiket_task_3_todos_v1";

const FILTERS = ["all", "active", "completed"];

function createTodoId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function normalizeTodos(value) {
  if (!Array.isArray(value)) return [];

  const usedIds = new Set();
  const now = new Date().toISOString();

  return value.flatMap((entry) => {
    if (entry === null || (typeof entry !== "object" && typeof entry !== "string")) return [];

    const titleValue = typeof entry === "string"
      ? entry
      : [entry.title, entry.text, entry.name].find((candidate) => typeof candidate === "string" && candidate.trim());
    if (typeof titleValue !== "string" || !titleValue.trim()) return [];

    const item = typeof entry === "object" ? entry : {};
    let id = item.id;
    if (
      (typeof id !== "string" && (typeof id !== "number" || !Number.isFinite(id))) ||
      (typeof id === "string" && !id.trim()) ||
      usedIds.has(String(id))
    ) {
      id = createTodoId();
      while (usedIds.has(String(id))) id = createTodoId();
    }
    usedIds.add(String(id));

    const createdAtDate = item.createdAt ? new Date(item.createdAt) : null;
    const createdAt = createdAtDate && !Number.isNaN(createdAtDate.getTime())
      ? createdAtDate.toISOString()
      : now;

    return [{
      id,
      title: titleValue.trim(),
      completed: item.completed === true,
      createdAt
    }];
  });
}

function loadTodos() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === null ? [] : normalizeTodos(JSON.parse(saved));
  } catch {
    return [];
  }
}

export default function App() {
  const [todos, setTodos] = useState(loadTodos);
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
      { id: createTodoId(), title, completed: false, createdAt: new Date().toISOString() },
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

  const completedCount = todos.filter((todo) => todo.completed).length;
  const remainingCount = todos.length - completedCount;
  const filterCounts = { all: todos.length, active: remainingCount, completed: completedCount };
  const progress = todos.length ? (completedCount / todos.length) * 100 : 0;
  const today = new Intl.DateTimeFormat("en", {
    weekday: "long",
    day: "numeric",
    month: "long"
  }).format(new Date());

  return (
    <div className="app-shell">
      <aside className="planner-sidebar">
        <div className="sidebar-topline">
          <a className="brand" href="#tasks" aria-label="Daybook home">
            <span className="brand-mark" aria-hidden="true">D</span>
            <span>Daybook</span>
          </a>
          <p className="today-date">{today}</p>
        </div>

        <section className="progress-section" aria-label="Task progress">
          <div className="progress-copy">
            <span className="eyebrow">Your progress</span>
            <span className="progress-total"><strong>{completedCount}</strong> / {todos.length} done</span>
          </div>
          <div className="progress-track" role="progressbar" aria-label="Tasks completed" aria-valuemin="0" aria-valuemax={todos.length || 1} aria-valuenow={completedCount}>
            <span className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </section>

        <nav className="filter-nav" aria-label="Task filters">
          <span className="eyebrow filter-label">Your list</span>
          {FILTERS.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`filter-btn ${filter === tab ? "active" : ""}`}
              onClick={() => setFilter(tab)}
              aria-current={filter === tab ? "page" : undefined}
            >
              <span>{tab[0].toUpperCase() + tab.slice(1)}</span>
              <span className="filter-count">{filterCounts[tab]}</span>
            </button>
          ))}
        </nav>
        <p className="sidebar-note">Saved automatically on this device</p>
      </aside>

      <main className="planner-main" id="tasks">
        <div className="planner-content">
          <header className="page-heading">
            <span className="eyebrow">A little at a time</span>
            <h1>Make a plan.</h1>
            <p>Keep your day clear and your next step close.</p>
          </header>
          <TodoForm onAddTodo={addTodo} />

          <section className="task-section" aria-labelledby="list-heading">
            <div className="list-heading-row">
              <div>
                <h2 id="list-heading">{filter === "all" ? "The list" : `${filter[0].toUpperCase()}${filter.slice(1)} tasks`}</h2>
                <span className="list-summary">
                  {filter === "all" ? `${remainingCount} ${remainingCount === 1 ? "task" : "tasks"} left to do` : `${visibleTodos.length} ${visibleTodos.length === 1 ? "task" : "tasks"}`}
                </span>
              </div>
              {completedCount > 0 && <button type="button" className="text-button" onClick={clearCompleted}>Clear completed</button>}
            </div>

            <ul className="todo-list">
              {visibleTodos.length === 0 ? (
                <li className="empty-state">
                  <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
                    <path d="M14 8.5h15l7 7V39H14z" />
                    <path d="M29 9v7h7M19 24h12M19 30h12" />
                    <path d="M10 13.5V43h24" />
                  </svg>
                  <h3>{filter === "completed" ? "Nothing completed yet" : filter === "active" ? "All caught up" : "Nothing on the list"}</h3>
                  <p>{filter === "completed" ? "Finished tasks will find a place here." : filter === "active" ? "There are no open tasks right now." : "Add a task above to give your day a starting point."}</p>
                </li>
              ) : visibleTodos.map((todo) => (
                <TodoItem key={todo.id} todo={todo} onToggle={toggleTodo} onEdit={editTodo} onDelete={deleteTodo} />
              ))}
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
}
