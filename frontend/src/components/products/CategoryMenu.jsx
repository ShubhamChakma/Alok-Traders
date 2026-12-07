import { Link } from "react-router-dom";
import { categories } from "../../data/products";

export default function CategoryMenu({ activeCategory }) {
  return (
    <nav className="category-menu" aria-label="Product categories">
      <ul>
        <li>
          <Link
            to="/products"
            className={!activeCategory || activeCategory === "all" ? "active" : ""}
          >
            All Products
          </Link>
        </li>
        {categories.map((cat) => (
          <li key={cat.id}>
            <Link
              to={`/products/${cat.id}`}
              className={activeCategory === cat.id ? "active" : ""}
            >
              {cat.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
