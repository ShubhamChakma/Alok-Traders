import { useState } from "react";
import { DEMO_BANNERS } from "../../data/demoData";

export default function ManageBanners() {
  const [banners, setBanners] = useState(DEMO_BANNERS);
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");

  function toggleActive(id) {
    setBanners((prev) =>
      prev.map((b) => (b.id === id ? { ...b, active: !b.active } : b))
    );
  }

  function handleAdd(e) {
    e.preventDefault();
    if (!title.trim()) return;
    setBanners((prev) => [
      ...prev,
      {
        id: "ban-" + Date.now(),
        title: title.trim(),
        subtitle: subtitle.trim() || "Wholesale electrical & lighting supply",
        active: true,
        order: prev.length + 1,
      },
    ]);
    setTitle("");
    setSubtitle("");
  }

  function handleDelete(id) {
    setBanners((prev) => prev.filter((b) => b.id !== id));
  }

  return (
    <div className="admin-page">
      <div className="admin-page-head">
        <div>
          <h1>Manage Banners</h1>
          <p className="muted">
            Configure homepage promotional banners (local demo state).
          </p>
        </div>
      </div>

      <form className="card admin-inline-form" onSubmit={handleAdd}>
        <input
          placeholder="Banner title *"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          placeholder="Subtitle"
          value={subtitle}
          onChange={(e) => setSubtitle(e.target.value)}
        />
        <button type="submit" className="btn primary">
          Add Banner
        </button>
      </form>

      <div className="admin-card-list">
        {banners.map((b) => (
          <div key={b.id} className="card admin-banner-row">
            <div>
              <strong>
                #{b.order} — {b.title}
              </strong>
              <p className="muted">{b.subtitle}</p>
            </div>
            <div className="admin-row-actions">
              <button
                type="button"
                className={`btn ${b.active ? "primary" : "outline"}`}
                onClick={() => toggleActive(b.id)}
              >
                {b.active ? "Active" : "Inactive"}
              </button>
              <button
                type="button"
                className="btn outline"
                onClick={() => handleDelete(b.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
