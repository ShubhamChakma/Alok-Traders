import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Lock, Mail, AlertCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function CustomerLogin() {
  const { customerLoginDemo } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid business email address.");
      return;
    }
    if (!password || password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      customerLoginDemo(email.trim());
      setLoading(false);
      navigate("/account");
    }, 450);
  }

  function handleDemoLogin() {
    customerLoginDemo("rajesh@sharmaelectricals.in");
    navigate("/account");
  }

  return (
    <section className="auth-section">
      <div className="container auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-logo">
              <span className="mark">AT</span>
              <div>
                <strong>ALOK TRADERS</strong>
                <small>Wholesale Customer Portal</small>
              </div>
            </div>
            <h1>Sign In to Your Account</h1>
            <p className="auth-subtitle">
              Track your wholesale enquiries, quotations, and saved products.
            </p>
          </div>

          <div className="demo-notice" role="note">
            <strong>Frontend Demo Mode:</strong> Customer authentication is
            simulated for demonstration. No real credentials are stored.
          </div>

          {error && (
            <div className="auth-error" role="alert">
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="auth-form">
            <div className="form-group">
              <label htmlFor="cust-email">Email Address</label>
              <div className="input-icon">
                <Mail size={16} />
                <input
                  id="cust-email"
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="cust-password">Password</label>
              <div className="input-icon">
                <Lock size={16} />
                <input
                  id="cust-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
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
            </div>

            <div className="auth-row">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                <span>Remember me</span>
              </label>
              <Link to="/forgot-password" className="auth-link">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className="btn primary full-width"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>

            <button
              type="button"
              className="btn outline full-width"
              onClick={handleDemoLogin}
            >
              One-Click Demo Customer Preview
            </button>
          </form>

          <p className="auth-footer-text">
            New wholesale buyer?{" "}
            <Link to="/register" className="auth-link">
              Register your business
            </Link>
          </p>
          <p className="auth-footer-text" style={{ marginTop: "0.5rem" }}>
            Store Owner / Admin?{" "}
            <Link to="/admin/login" className="auth-link">
              Owner Portal Login
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
