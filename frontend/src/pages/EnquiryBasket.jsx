import { Link } from "react-router-dom";

import {
  useEnquiry,
} from "../context/EnquiryContext";

export default function EnquiryBasket() {
  const {
    basket,
    updateQuantity,
    removeProduct,
    clearBasket,
    totalItems,
  } = useEnquiry();

  return (
    <section className="container section">
      <h1>Enquiry Basket</h1>

      <p>
        Choose quantities and request
        a combined quotation.
      </p>

      {basket.length === 0 ? (
        <div className="empty">
          <h2>Your Basket Is Empty</h2>

          <Link
            className="btn"
            to="/products"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="catalogue basket-layout">
          <div>
            {basket.map((p) => (
              <article
                key={p.id}
                className="card basket-row"
              >
                <div>
                  <Link to={`/product/${p.slug}`}>
                    <h3>{p.name}</h3>
                  </Link>

                  <small>
                    {p.subcategory}
                  </small>
                </div>

                <label>
                  Quantity

                  <input
                    type="number"
                    min="1"
                    max="999999"
                    value={p.quantity}
                    onChange={(e) =>
                      updateQuantity(
                        p.id,
                        e.target.value
                      )
                    }
                  />
                </label>

                <button
                  className="plain red"
                  onClick={() =>
                    removeProduct(p.id)
                  }
                >
                  Remove
                </button>
              </article>
            ))}

            <button
              className="plain red"
              onClick={clearBasket}
            >
              Clear Basket
            </button>
          </div>

          <aside className="card filters">
            <h2>Summary</h2>

            <p>
              {basket.length} products ·
              {" "}{totalItems} units
            </p>

            <Link
              className="btn"
              to="/request-quote"
            >
              Request Quotation
            </Link>
          </aside>
        </div>
      )}
    </section>
  );
}