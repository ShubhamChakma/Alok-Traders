import { Outlet } from "react-router-dom";

import Sidebar from "../components/admin/Sidebar";

import AdminNavbar from "../components/admin/AdminNavbar";

export default function AdminLayout() {
  return (
    <div className="admin-layout">
      <Sidebar />

      <div className="admin-main">
        <AdminNavbar />

        <section className="admin-content">
          <Outlet />
        </section>
      </div>
    </div>
  );
}