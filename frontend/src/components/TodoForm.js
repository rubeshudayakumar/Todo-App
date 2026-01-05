import React, { useState } from "react";

export default function TodoForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const submit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title.trim());
    setTitle("");
  };
  return (
    <form
      onSubmit={submit}
      className="form-row"
      style={{ alignItems: "center" }}
    >
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a new todo..."
        style={{ flex: 1 }}
      />
      <button type="submit" className="btn btn-primary">
        Add
      </button>
    </form>
  );
}
