import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ShoppingBasket, Phone } from "lucide-react";

import { categories } from "../../data/products";
import { company } from "../../data/company";
import { useEnquiry } from "../../context/EnquiryContext";
import { useCompare } from "../../context/CompareContext";
import { useAuth } from "../../context/AuthContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);

  const { totalItems } = useEnquiry();
  const { selected } = useCompare();
  const { isCustomerAuthenticated } = useAuth();

  function close() {
    setOpen(false);
    setDrop(false);
  }

  return (
    <header className="header">
      <div className="top">
        <div className="container between">
          <span>New Delhi, India</span>

          <a href={`tel:${company.phone}`}>
            <Phone size={13} /> {company.phone}
          </a>
        </div>
      </div>

      <nav className="container nav">
        <Link to="/" className="brand" onClick={close}>
          <span className="mark">AT</span>

          <span>
            ALOK TRADERS
            <small>Electrical & Lighting</small>
          </span>
        </Link>

        <div className={"links " + (open ? "open" : "")}>
          <NavLink to="/" onClick={close}>
            Home
          </NavLink>

          <NavLink to="/about" onClick={close}>
            About
          </NavLink>

          <div className="dropdown">
            <button
              className="plain"
              onClick={() => setDrop(!drop)}
              aria-expanded={drop}
            >
              Products ▾
            </button>

            {drop && (
              <div className="dropdown-menu">
                <Link to="/products" onClick={close}>
                  All Products
                </Link>

                {categories.map((c) => (
                  <div key={c.id}>
                    <Link
                      to={`/products/${c.id}`}
                      onClick={close}
                    >
                      <strong>{c.name}</strong>
                    </Link>

                    {c.subcategories.map((s) => (
                      <Link
                        className="sub"
                        key={s}
                        to={`/products/${c.id}/${encodeURIComponent(s)}`}
                        onClick={close}
                      >
                        {s}
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/brands" onClick={close}>
            Brands
          </NavLink>

          <NavLink to="/contact" onClick={close}>
            Contact
          </NavLink>

          <Link to="/compare" onClick={close}>
            Compare ({selected.length})
          </Link>
        </div>

        <Link
          className="basket"
          to="/enquiry-basket"
          aria-label={`Enquiry basket ${totalItems} items`}
          onClick={close}
        >
          <ShoppingBasket />
          <span>{totalItems}</span>
        </Link>

        <Link
          className="btn desktop"
          to="/request-quote"
          onClick={close}
        >
          Get a Quote
        </Link>

        {isCustomerAuthenticated ? (
          <Link
            className="btn outline desktop"
            to="/account"
            onClick={close}
          >
            Account
          </Link>
        ) : (
          <div className="nav-auth desktop" style={{ display: "flex", gap: "0.5rem" }}>
            <Link className="btn outline" to="/login" onClick={close}>
              Sign In
            </Link>
            <Link className="btn outline" to="/register" onClick={close}>
              Sign Up
            </Link>
          </div>
        )}

        <button
          className="mobile plain"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
    </header>
  );
}