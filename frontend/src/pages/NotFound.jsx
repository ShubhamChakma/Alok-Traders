import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="container section empty">
      <h1>404 — Page Not Found</h1>

      <Link
        className="btn"
        to="/"
      >
        Return Home
      </Link>
    </section>
  );
}