import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <span className="eyebrow">
          ELECTRICAL & LIGHTING PRODUCTS
        </span>

        <h1>
          Lighting your world.
          <br />
          <span>Cooling your spaces.</span>
        </h1>

        <p>
          Discover LED lighting, fans and electrical
          products. Browse our catalogue and request a
          quotation directly from Alok Traders.
        </p>

        <div className="actions">
          <Link className="btn" to="/products">
            Explore products →
          </Link>

          <Link
            className="btn light"
            to="/request-quote"
          >
            Request a quote
          </Link>
        </div>
      </div>
    </section>
  );
}