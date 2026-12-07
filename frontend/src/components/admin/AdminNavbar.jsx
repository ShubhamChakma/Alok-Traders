import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  useAuth,
} from "../../context/AuthContext";

export default function AdminNavbar() {
  const { admin, logout } = useAuth();

  const navigate = useNavigate();

  function handleLogout() {
    logout();

    navigate("/admin/login", {
      replace: true,
    });
  }

  return (
    <header className="admin-navbar">
      <strong>
        Welcome, {admin?.name}
      </strong>

      <div className="actions">
        <Link className="btn outline" to="/">
          View Website
        </Link>

        <button
          className="btn"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </header>
  );
}