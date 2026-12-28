import { useState } from "react";

export default function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.title);

  const handleSave = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    onEdit(todo.id, trimmed);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setDraft(todo.title);
    setIsEditing(false);
  };

  return (
    <li className={`todo-item ${todo.completed ? "is-done" : ""}`}>
      {isEditing ? (
        <div className="edit-row">
          <input
            type="text"
            className="todo-input"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSave();
              if (e.key === "Escape") handleCancel();
            }}
            autoFocus
          />
          <button type="button" className="btn btn-gold btn-sm" onClick={handleSave}>
            Save
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={handleCancel}>
            Cancel
          </button>
        </div>
      ) : (
        <>
          <label className="todo-left">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => onToggle(todo.id)}
            />
            <span className="todo-title">{todo.title}</span>
          </label>

          <div className="todo-actions">
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={() => onDelete(todo.id)}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </li>
  );
}
