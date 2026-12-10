import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/admin/Sidebar";
import AdminNavbar from "../components/admin/AdminNavbar";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className={`admin-layout ${sidebarOpen ? "sidebar-open" : ""}`}>
      <Sidebar onClose={() => setSidebarOpen(false)} />

      <div className="admin-main">
        <AdminNavbar onToggleSidebar={() => setSidebarOpen((v) => !v)} />

        <section className="admin-content">
          <Outlet />
        </section>
      </div>
    </div>
  );
}
