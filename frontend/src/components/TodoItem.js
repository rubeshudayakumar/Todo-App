import React, { useState } from "react";

export default function TodoItem({ todo, onToggle, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(todo.title);

  const save = () => {
    if (value.trim() && value !== todo.title)
      onUpdate({ ...todo, title: value.trim() });
    setEditing(false);
  };

  return (
    <div className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <div className="left">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo)}
        />
        {!editing ? (
          <div className="todo-title">{todo.title}</div>
        ) : (
          <input value={value} onChange={(e) => setValue(e.target.value)} />
        )}
      </div>

      <div className="todo-actions">
        {!editing ? (
          <>
            <button className="btn" onClick={() => setEditing(true)}>
              Edit
            </button>
            <button className="btn btn-danger" onClick={() => onDelete(todo)}>
              Delete
            </button>
          </>
        ) : (
          <>
            <button className="btn btn-primary" onClick={save}>
              Save
            </button>
            <button
              className="btn"
              onClick={() => {
                setEditing(false);
                setValue(todo.title);
              }}
            >
              Cancel
            </button>
          </>
        )}
      </div>
    </div>
  );
}
