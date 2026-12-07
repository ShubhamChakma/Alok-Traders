import { useState } from "react";

import { categories } from "../../data/products";

import {
  emailLink,
  whatsappLink,
} from "../../data/company";

import { useEnquiry } from "../../context/EnquiryContext";

export default function EnquiryForm() {
  const { basket } = useEnquiry();

  const [message, setMessage] = useState("");

  function submit(e) {
    e.preventDefault();

    const data = new FormData(e.currentTarget);

    const phone = String(data.get("Phone"))
      .replace(/\D/g, "");

    if (phone.length < 10 || phone.length > 15) {
      e.currentTarget.elements.Phone.setCustomValidity(
        "Enter a valid phone number"
      );

      e.currentTarget.elements.Phone.reportValidity();

      return;
    }

    const customerDetails = Array.from(data.entries())
      .map(([key, value]) => `${key}: ${value}`)
      .join("\n");

    const selectedProducts = basket
      .map(
        (p) =>
          `${p.name} (${p.id}): ${p.quantity} units`
      )
      .join("\n");

    setMessage(
      "Product enquiry — Alok Traders\n" +
      customerDetails +
      "\n" +
      selectedProducts
    );
  }

  return (
    <form
      className="card form"
      onSubmit={submit}
      onChange={() => setMessage("")}
    >
      <h2>Request a Quotation</h2>

      {basket.length > 0 && (
        <p>
          {basket.length} selected products
          will be included.
        </p>
      )}

      <div className="form-grid">
        <label>
          Full Name *

          <input
            name="Name"
            required
            maxLength={100}
          />
        </label>

        <label>
          Company

          <input
            name="Company"
            maxLength={150}
          />
        </label>

        <label>
          Phone *

          <input
            name="Phone"
            type="tel"
            required
            maxLength={22}
            onInput={(e) =>
              e.currentTarget.setCustomValidity("")
            }
          />
        </label>

        <label>
          Email

          <input
            name="Email"
            type="email"
          />
        </label>

        <label>
          Category

          <select name="Category">
            <option>Any Category</option>

            {categories.map((c) => (
              <option key={c.id}>{c.name}</option>
            ))}
          </select>
        </label>

        <label>
          Quantity

          <input
            name="Quantity"
            type="number"
            min="1"
            max="999999"
          />
        </label>

        <label className="wide">
          Customer Type

          <select name="Customer type">
            <option>Individual</option>
            <option>Retailer</option>
            <option>Wholesaler</option>
            <option>Distributor</option>
            <option>Contractor</option>
            <option>Other</option>
          </select>
        </label>

        <label className="wide">
          Requirements *

          <textarea
            name="Requirements"
            rows="5"
            required
            maxLength={1500}
          />
        </label>
      </div>

      <p className="muted">
        Your details will be included in an email
        or WhatsApp message only when you choose
        to send it. No enquiry is stored by this
        frontend.
      </p>

      <button className="btn" type="submit">
        Prepare Enquiry
      </button>

      {message && (
        <div className="notice" role="status">
          <p>
            Enquiry prepared. Review and send it
            from your messaging app.
          </p>

          <div className="actions">
            <a
              className="btn"
              href={emailLink(message)}
            >
              Open Email
            </a>

            {whatsappLink(message) && (
              <a
                className="btn green"
                href={whatsappLink(message)}
                target="_blank"
                rel="noreferrer"
              >
                Open WhatsApp
              </a>
            )}
          </div>
        </div>
      )}
    </form>
  );
}