import { useState } from "react";

export default function QuoteForm({ onSubmit }) {
  const [form, setForm] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) onSubmit(form);
  };

  return (
    <form className="quote-form" onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Your Name *"
        value={form.name}
        onChange={handleChange}
        required
      />
      <input
        name="company"
        placeholder="Company / Business Name"
        value={form.company}
        onChange={handleChange}
      />
      <input
        name="phone"
        placeholder="Phone Number *"
        value={form.phone}
        onChange={handleChange}
        required
      />
      <input
        name="email"
        type="email"
        placeholder="Email Address"
        value={form.email}
        onChange={handleChange}
      />
      <textarea
        name="message"
        placeholder="Requirements & Quantities *"
        rows={4}
        value={form.message}
        onChange={handleChange}
        required
      />
      <button type="submit" className="btn-primary">
        Request Quote
      </button>
    </form>
  );
}
