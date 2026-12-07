import { useState } from "react";

export default function BulkOrderForm({ onSubmit }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    productName: "",
    quantity: "",
    notes: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) onSubmit(form);
  };

  return (
    <form className="bulk-order-form" onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Contact Name *"
        value={form.name}
        onChange={handleChange}
        required
      />
      <input
        name="phone"
        placeholder="Phone / WhatsApp *"
        value={form.phone}
        onChange={handleChange}
        required
      />
      <input
        name="productName"
        placeholder="Product / SKU *"
        value={form.productName}
        onChange={handleChange}
        required
      />
      <input
        name="quantity"
        type="number"
        min="1"
        placeholder="Estimated Quantity *"
        value={form.quantity}
        onChange={handleChange}
        required
      />
      <textarea
        name="notes"
        placeholder="Delivery location or special notes"
        rows={3}
        value={form.notes}
        onChange={handleChange}
      />
      <button type="submit" className="btn-primary">
        Submit Bulk Order Enquiry
      </button>
    </form>
  );
}
