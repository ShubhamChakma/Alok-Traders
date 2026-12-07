import { Link } from "react-router-dom";

export default function Breadcrumb({ items = [] }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <Link to="/">Home</Link>

      {items.map((item, index) => (
        <span key={index}>
          {" / "}

          {item.to ? (
            <Link to={item.to}>{item.label}</Link>
          ) : (
            item.label
          )}
        </span>
      ))}
    </nav>
  );
}