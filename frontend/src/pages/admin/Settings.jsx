import { useState } from "react";
import { company } from "../../data/company";
import { DEMO_PROPRIETOR } from "../../data/demoData";

export default function Settings() {
  const [form, setForm] = useState({
    companyName: company.name,
    proprietor: DEMO_PROPRIETOR.name,
    phone: company.phone,
    alternatePhone: company.alternatePhone,
    email: company.email,
    address: company.address,
    whatsapp: company.whatsapp || "919971553627",
    hours: "Mon – Sat: 10:00 AM – 7:30 PM",
    indiamart: company.indiamart,
  });
  const [saved, setSaved] = useState(false);

  function handleChange(e) {
    setSaved(false);
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSaved(true);
  }

  return (
    <div className="admin-page">
      <div className="admin-page-head">
        <div>
          <h1>Website Settings</h1>
          <p className="muted">
            Manage store contact details and business information (demo preview).
          </p>
        </div>
      </div>

      <form className="card admin-settings-form" onSubmit={handleSubmit}>
        <div className="form-grid-2">
          <div className="form-group">
            <label>Company Name</label>
            <input
              name="companyName"
              value={form.companyName}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Proprietor</label>
            <input
              name="proprietor"
              value={form.proprietor}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Primary Phone</label>
            <input name="phone" value={form.phone} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>WhatsApp Number</label>
            <input
              name="whatsapp"
              value={form.whatsapp}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input name="email" value={form.email} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Business Hours</label>
            <input name="hours" value={form.hours} onChange={handleChange} />
          </div>
        </div>

        <div className="form-group">
          <label>Address</label>
          <input name="address" value={form.address} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>IndiaMART Profile URL</label>
          <input
            name="indiamart"
            value={form.indiamart}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn primary">
          Save Settings (Demo)
        </button>

        {saved && (
          <p className="demo-success" role="status">
            Settings updated in local preview state.
          </p>
        )}
      </form>
    </div>
  );
}
