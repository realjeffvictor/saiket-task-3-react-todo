import { useState } from "react";

function formatCreatedAt(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Added today";
  return `Added ${new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(date)}`;
}

export default function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  const safeTodo = todo && typeof todo === "object" ? todo : null;
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(safeTodo?.title ?? "");

  if (!safeTodo) return null;

  const handleSave = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    onEdit(safeTodo.id, trimmed);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setDraft(safeTodo.title);
    setIsEditing(false);
  };

  return (
    <li className={`todo-item ${safeTodo.completed ? "is-done" : ""}`}>
      {isEditing ? (
        <div className="edit-row">
          <input
            type="text"
            className="todo-input edit-input"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") handleSave();
              if (event.key === "Escape") handleCancel();
            }}
            aria-label={`Edit ${safeTodo.title}`}
            autoFocus
          />
          <button type="button" className="btn btn-primary btn-sm" onClick={handleSave}>Save</button>
          <button type="button" className="btn btn-subtle btn-sm" onClick={handleCancel}>Cancel</button>
          <button type="button" className="icon-button danger-action" onClick={() => onDelete(safeTodo.id)} aria-label={`Delete ${safeTodo.title}`} title="Delete task">
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 6h11M8 6V4.5h4V6m2 0-.6 9h-6.8L6 6m2.5 2.5v4m3-4v4" /></svg>
          </button>
        </div>
      ) : (
        <>
          <label className="todo-left">
            <input
              className="todo-checkbox"
              type="checkbox"
              checked={safeTodo.completed}
              onChange={() => onToggle(safeTodo.id)}
              aria-label={`${safeTodo.completed ? "Mark active" : "Complete"}: ${safeTodo.title}`}
            />
            <span className="todo-copy">
              <span className="todo-title">{safeTodo.title}</span>
              <span className="todo-meta">{formatCreatedAt(safeTodo.createdAt)}</span>
            </span>
          </label>
          <div className="todo-actions">
            <button type="button" className="icon-button" onClick={() => setIsEditing(true)} aria-label={`Edit ${safeTodo.title}`} title="Edit task">
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m12.8 4.2 3 3M4 16l3.3-.7 8.9-8.9a1.4 1.4 0 0 0-2-2l-8.9 8.9L4 16Z" /></svg>
            </button>
            <button type="button" className="icon-button danger-action" onClick={() => onDelete(safeTodo.id)} aria-label={`Delete ${safeTodo.title}`} title="Delete task">
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 6h11M8 6V4.5h4V6m2 0-.6 9h-6.8L6 6m2.5 2.5v4m3-4v4" /></svg>
            </button>
          </div>
        </>
      )}
    </li>
  );
}
