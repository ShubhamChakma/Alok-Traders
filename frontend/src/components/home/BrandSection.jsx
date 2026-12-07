import { Link } from "react-router-dom";

const BRANDS = [
  "Havells",
  "Philips",
  "Polycab",
  "Crompton",
  "Schneider",
  "Syska",
];

export default function BrandSection() {
  return (
    <section className="brand-section">
      <div className="container">
        <h2>Trusted Brands We Supply</h2>
        <div className="brand-grid">
          {BRANDS.map((brand) => (
            <Link
              key={brand}
              to={`/products?brand=${encodeURIComponent(brand)}`}
              className="brand-card"
            >
              {brand}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
