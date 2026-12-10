import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, AlertCircle } from "lucide-react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setSent(true);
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
                <small>Password Recovery</small>
              </div>
            </div>
            <h1>Reset Password</h1>
            <p className="auth-subtitle">
              Enter your registered email to receive recovery instructions.
            </p>
          </div>

          {sent ? (
            <div className="demo-success" role="status">
              <CheckCircle2 size={20} />
              <div>
                <strong>Demonstration Confirmation</strong>
                <p>
                  If <strong>{email}</strong> is registered, a password reset
                  link would be sent. (Backend email service is not connected in
                  demo mode.)
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="auth-form">
              {error && (
                <div className="auth-error" role="alert">
                  <AlertCircle size={16} />
                  <span>{error}</span>
                </div>
              )}
              <div className="form-group">
                <label htmlFor="reset-email">Registered Email</label>
                <input
                  id="reset-email"
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn primary full-width">
                Send Recovery Link
              </button>
            </form>
          )}

          <p className="auth-footer-text">
            Remembered your password?{" "}
            <Link to="/login" className="auth-link">
              Back to Sign In
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
