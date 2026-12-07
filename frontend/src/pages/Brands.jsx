import { products } from "../data/products";

import ProductGrid from "../components/products/ProductGrid";

export default function Brands() {
  const brands = [
    ...new Set(
      products
        .map((p) => p.brand)
        .filter(Boolean)
    ),
  ];

  return (
    <section className="container section">
      <h1>Product Brands</h1>

      <p>
        Brands currently listed in our catalogue.
      </p>

      {brands.map((brand) => (
        <section
          className="section"
          key={brand}
        >
          <h2>{brand}</h2>

          <ProductGrid
            items={products.filter(
              (p) => p.brand === brand
            )}
          />
        </section>
      ))}
    </section>
  );
}