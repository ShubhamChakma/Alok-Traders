import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  useAuth,
} from "../../context/AuthContext";

import {
  getErrorMessage,
} from "../../utils/validation";

export default function Login() {
  const navigate = useNavigate();

  const { login, loading } = useAuth();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();

    setError("");

    try {
      await login({ email, password });

      navigate("/admin/dashboard", {
        replace: true,
      });
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  return (
    <div className="admin-login">
      <form className="card form" onSubmit={submit}>
        <h1>ALOK TRADERS</h1>

        <h2>Administrator Login</h2>

        {error && (
          <p className="admin-error" role="alert">
            {error}
          </p>
        )}

        <label>
          Email

          <input
            type="email"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <label>
          Password

          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        <button className="btn" disabled={loading}>
          {loading ? "Signing in..." : "Login"}
        </button>
      </form>
    </div>
  );
}