import { categories } from "../../data/products";

import CategoryCard from "../products/CategoryCard";

export default function CategorySection() {
  return (
    <section className="container section">
      <div className="heading">
        <small className="eyebrow">
          OUR COLLECTION
        </small>

        <h2>Shop by Category</h2>
      </div>

      <div className="category-grid">
        {categories.map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
          />
        ))}
      </div>
    </section>
  );
}