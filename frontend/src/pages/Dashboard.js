import React, { useEffect, useState } from "react";
import api from "../api";
import TodoItem from "../components/TodoItem";
import TodoForm from "../components/TodoForm";

export default function Dashboard() {
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchTodos = async () => {
    setLoading(true);
    try {
      const res = await api.get("/todos");
      setTodos(res.data);
    } catch (err) {
      setError("Could not load todos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async (title) => {
    try {
      const res = await api.post("/todos", { title });
      setTodos((prev) => [res.data, ...prev]);
    } catch (err) {
      setError("Could not add todo");
    }
  };

  const toggleTodo = async (todo) => {
    try {
      const res = await api.put(`/todos/${todo._id}`, {
        completed: !todo.completed,
      });
      setTodos((prev) =>
        prev.map((t) => (t._id === res.data._id ? res.data : t))
      );
    } catch (err) {
      setError("Could not update todo");
    }
  };

  const updateTodo = async (todo) => {
    try {
      const res = await api.put(`/todos/${todo._id}`, { title: todo.title });
      setTodos((prev) =>
        prev.map((t) => (t._id === res.data._id ? res.data : t))
      );
    } catch (err) {
      setError("Could not update todo");
    }
  };

  const deleteTodo = async (todo) => {
    try {
      await api.delete(`/todos/${todo._id}`);
      setTodos((prev) => prev.filter((t) => t._id !== todo._id));
    } catch (err) {
      setError("Could not delete todo");
    }
  };

  return (
    <div className="card">
      <TodoForm onAdd={addTodo} />
      {error && <div style={{ color: "#ef4444", marginTop: 8 }}>{error}</div>}

      {loading ? (
        <div className="empty">Loading todos…</div>
      ) : todos.length === 0 ? (
        <div className="empty">No todos yet — add your first task!</div>
      ) : (
        <div className="todo-list" style={{ marginTop: 12 }}>
          {todos.map((t) => (
            <TodoItem
              key={t._id}
              todo={t}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
              onUpdate={updateTodo}
            />
          ))}
        </div>
      )}
      <div className="small" style={{ marginTop: 8 }}>
        Tip: Click the checkbox to complete, or "Edit" to rename a todo.
      </div>
    </div>
  );
}
