import ProductCard from "./ProductCard";

export default function ProductGrid({ items }) {
  return items.length ? (
    <div className="product-grid">
      {items.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  ) : (
    <div className="empty">
      <h2>No Matching Products</h2>

      <p>Try another search or reset filters.</p>
    </div>
  );
}