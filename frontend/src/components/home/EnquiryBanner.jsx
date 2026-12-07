import { Link } from "react-router-dom";

export default function EnquiryBanner() {
  return (
    <section className="cta">
      <h2>Looking for Bulk Orders?</h2>

      <p>
        Share your product requirements with our team.
      </p>

      <Link
        className="btn white"
        to="/request-quote"
      >
        Request a Quotation →
      </Link>
    </section>
  );
}