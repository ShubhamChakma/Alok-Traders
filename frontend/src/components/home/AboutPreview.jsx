import { Link } from "react-router-dom";

export default function AboutPreview() {
  return (
    <section className="container section split">
      <div className="brand-panel">
        <span>AT</span>
        <h2>ALOK TRADERS</h2>
      </div>

      <div>
        <small className="eyebrow">
          ABOUT US
        </small>

        <h2>Your Electrical Products Partner</h2>

        <p>
          Based in New Delhi, Alok Traders offers
          lighting, fans and electrical products
          for homes and businesses.
        </p>

        <p>
          Contact our team for product information
          and quotations.
        </p>

        <Link className="btn" to="/about">
          Learn More
        </Link>
      </div>
    </section>
  );
}