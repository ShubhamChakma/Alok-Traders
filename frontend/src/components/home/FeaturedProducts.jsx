import { Link } from "react-router-dom";

import { products } from "../../data/products";

import ProductGrid from "../products/ProductGrid";

export default function FeaturedProducts() {
  const featured = products.filter(
    (product) => product.featured
  );

  return (
    <section className="section grey">
      <div className="container">
        <div className="heading">
          <h2>Featured Products</h2>

          <p>
            Explore selected items from our catalogue.
          </p>
        </div>

        <ProductGrid items={featured} />

        <div className="center">
          <Link className="btn" to="/products">
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}