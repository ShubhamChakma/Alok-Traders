import { products } from "../../data/products";

import ProductGrid from "./ProductGrid";

export default function RelatedProducts({ product }) {
  const items = products
    .filter(
      (p) =>
        p.category === product.category &&
        p.id !== product.id
    )
    .slice(0, 3);

  return items.length ? (
    <section className="section">
      <h2>Related Products</h2>

      <ProductGrid items={items} />
    </section>
  ) : null;
}