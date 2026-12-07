import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Package,
  Layers,
  Tag,
  Mail,
  Image,
  ChartColumn,
  Settings,
} from "lucide-react";

const links = [
  [LayoutDashboard, "Dashboard", "dashboard"],
  [Package, "Products", "products"],
  [Layers, "Categories", "categories"],
  [Tag, "Brands", "brands"],
  [Mail, "Enquiries", "enquiries"],
  [Image, "Banners", "banners"],
  [ChartColumn, "Analytics", "analytics"],
  [Settings, "Settings", "settings"],
];

export default function Sidebar() {
  return (
    <aside className="admin-sidebar">
      <h2>ALOK TRADERS</h2>

      <p>Administration Panel</p>

      {links.map(([Icon, label, path]) => (
        <NavLink
          key={path}
          to={`/admin/${path}`}
        >
          <Icon size={19} />

          {label}
        </NavLink>
      ))}
    </aside>
  );
}