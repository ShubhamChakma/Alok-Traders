import { Link } from "react-router-dom";

export default function CategoryCard({ category }) {
  return (
    <Link
      className="card category-card"
      to={`/products/${category.id}`}
    >
      <span className="category-icon">
        {category.icon}
      </span>

      <h3>{category.name}</h3>

      <p>{category.subcategories.join(" · ")}</p>

      <strong className="red">
        Explore Category →
      </strong>
    </Link>
  );
}