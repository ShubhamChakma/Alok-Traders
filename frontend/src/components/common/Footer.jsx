import { Link } from "react-router-dom";
import { company } from "../../data/company";
import { categories } from "../../data/products";

export default function Footer() {
  return (
    <footer>
      <div className="container footer-grid">
        <div>
          <h2>ALOK TRADERS</h2>

          <p>
            Electrical and lighting products in New Delhi.
          </p>
        </div>

        <div>
          <h3>Quick Links</h3>

          {[
            ["About", "/about"],
            ["Products", "/products"],
            ["Contact", "/contact"],
            ["FAQ", "/faq"],
            ["Privacy", "/privacy"],
          ].map(([name, path]) => (
            <Link key={path} to={path}>
              {name}
            </Link>
          ))}
        </div>

        <div>
          <h3>Categories</h3>

          {categories.map((c) => (
            <Link key={c.id} to={`/products/${c.id}`}>
              {c.name}
            </Link>
          ))}
        </div>

        <div>
          <h3>Contact</h3>

          <p>{company.address}</p>

          <a href={`tel:${company.phone}`}>
            {company.phone}
          </a>

          <a href={`mailto:${company.email}`}>
            {company.email}
          </a>

          <a
            href={company.indiamart}
            target="_blank"
            rel="noreferrer"
          >
            IndiaMART Profile
          </a>
        </div>
      </div>

      <div className="copyright">
        © {new Date().getFullYear()} Alok Traders
      </div>
    </footer>
  );
}