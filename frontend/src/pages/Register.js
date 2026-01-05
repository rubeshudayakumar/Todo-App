import React, { useState } from "react";
import api from "../api";
import { setToken } from "../utils/auth";

export default function Register({ onAuth }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/register", { email, password });
      setToken(res.data.token);
      onAuth();
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="card">
      <h3 style={{ marginTop: 0 }}>Create an account</h3>
      <form className="register-form" onSubmit={submit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <div style={{ display: "flex", gap: 8 }}>
          <button type="submit" className="btn btn-primary">
            Register
          </button>
          <button type="button" className="btn">
            Help
          </button>
        </div>
        {error && <div style={{ color: "#ef4444" }}>{error}</div>}
      </form>
    </div>
  );
}
