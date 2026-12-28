import { useState } from "react";

export default function TodoForm({ onAddTodo }) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = title.trim();

    if (trimmed.length < 2) {
      setError("Enter at least 2 characters.");
      return;
    }

    onAddTodo(trimmed);
    setTitle("");
    setError("");
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit} noValidate>
      <label className="eyebrow form-label" htmlFor="new-task">Add a task</label>
      <div className="input-row">
        <input
          type="text"
          className="todo-input"
          id="new-task"
          placeholder="What needs doing?"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          aria-describedby={error ? "task-error" : undefined}
        />
        <button type="submit" className="btn btn-primary" disabled={!title.trim()}>
          Add task
        </button>
      </div>
      {error && <p className="error-text" id="task-error" role="alert">{error}</p>}
    </form>
  );
}
