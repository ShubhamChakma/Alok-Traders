import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { getErrorMessage } from "../../utils/validation";

export default function Login() {
  const navigate = useNavigate();
  const { login, enterAdminDemoMode, loading } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    setError("");

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid administrator email.");
      return;
    }
    if (!password) {
      setError("Please enter your password.");
      return;
    }

    try {
      await login({ email, password });
      navigate("/admin/dashboard", { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  function handleDemoPreview() {
    enterAdminDemoMode();
    navigate("/admin/dashboard", { replace: true });
  }

  return (
    <div className="admin-login">
      <form className="card form admin-login-card" onSubmit={submit} noValidate>
        <div className="auth-logo">
          <span className="mark">AT</span>
          <div>
            <strong>ALOK TRADERS</strong>
            <small>Owner &amp; Administrator Portal</small>
          </div>
        </div>

        <h2>Sign In</h2>

        {error && (
          <p className="admin-error" role="alert">
            {error}
          </p>
        )}

        <label>
          Administrator Email
          <input
            type="email"
            autoComplete="username"
            placeholder="aloktraderswz9@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <label>
          Password
          <div className="input-icon">
            <input
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              className="toggle-pw"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </label>

        <button className="btn primary full-width" disabled={loading}>
          {loading ? "Signing in..." : "Login to Dashboard"}
        </button>

        {import.meta.env.DEV && (
          <div className="demo-preview-box">
            <p className="muted">
              Backend offline? Preview the Owner Dashboard in development-only
              demo mode:
            </p>
            <button
              type="button"
              className="btn outline full-width"
              onClick={handleDemoPreview}
            >
              Preview Owner Dashboard (Dev Demo)
            </button>
          </div>
        )}

        <Link to="/" className="back-to-site">
          <ArrowLeft size={15} /> Return to Main Website
        </Link>
      </form>
    </div>
  );
}
