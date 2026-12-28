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
      <div className="input-row">
        <input
          type="text"
          className="todo-input"
          placeholder="Add a new task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          aria-label="New task title"
        />
        <button type="submit" className="btn btn-gold">
          Add
        </button>
      </div>
      {error && <p className="error-text">{error}</p>}
    </form>
  );
}
