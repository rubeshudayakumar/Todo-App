import React, { useState, useEffect } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import { getToken, clearToken } from "./utils/auth";

export default function App() {
  const [page, setPage] = useState("login");
  const [isAuth, setIsAuth] = useState(!!getToken());

  useEffect(() => setIsAuth(!!getToken()), []);

  const logout = () => {
    clearToken();
    setIsAuth(false);
    setPage("login");
  };

  if (!isAuth)
    return (
      <div className="container">
        <div className="header">
          <h2>Todo App</h2>
          <div className="nav">
            <button className="btn" onClick={() => setPage("login")}>
              Login
            </button>
            <button
              className="btn btn-primary"
              onClick={() => setPage("register")}
            >
              Register
            </button>
          </div>
        </div>
        {page === "login" ? (
          <Login onAuth={() => setIsAuth(true)} />
        ) : (
          <Register onAuth={() => setIsAuth(true)} />
        )}
      </div>
    );

  return (
    <div className="container">
      <div className="header">
        <h2>My Todos</h2>
        <div className="nav">
          <div className="small">Signed in</div>
          <button className="btn" onClick={logout}>
            Logout
          </button>
        </div>
      </div>
      <Dashboard />
    </div>
  );
}
