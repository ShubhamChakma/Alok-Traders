import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Building2,
  ClipboardList,
  ShoppingBasket,
  Bookmark,
  LogOut,
  Settings,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useEnquiry } from "../context/EnquiryContext";
import { DEMO_CUSTOMER, DEMO_CUSTOMER_ENQUIRIES } from "../data/demoData";
import { products } from "../data/products";

export default function CustomerAccount({ defaultTab = "overview" }) {
  const { customer, customerLogout, isCustomerAuthenticated } = useAuth();
  const { items: basketItems, totalItems } = useEnquiry();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [savedIds, setSavedIds] = useState(() =>
    products.slice(0, 3).map((p) => p.id)
  );

  const profile = customer || DEMO_CUSTOMER;
  const savedProducts = products.filter((p) => savedIds.includes(p.id));

  function handleLogout() {
    customerLogout();
    navigate("/login");
  }

  function removeSaved(id) {
    setSavedIds((prev) => prev.filter((item) => item !== id));
  }

  return (
    <section className="account-section">
      <div className="container">
        <div className="account-header">
          <div>
            <span className="demo-badge">Customer Portal (Demo Preview)</span>
            <h1>Welcome, {profile.fullName}</h1>
            <p className="muted">
              {profile.companyName} • {profile.email}
            </p>
          </div>
          <div className="account-header-actions">
            <Link to="/request-quote" className="btn primary">
              Request New Quote
            </Link>
            {isCustomerAuthenticated ? (
              <button
                type="button"
                className="btn outline"
                onClick={handleLogout}
              >
                <LogOut size={16} /> Logout
              </button>
            ) : (
              <Link to="/login" className="btn outline">
                Sign In
              </Link>
            )}
          </div>
        </div>

        <div className="account-tabs" role="tablist">
          <button
            type="button"
            className={activeTab === "overview" ? "active" : ""}
            onClick={() => setActiveTab("overview")}
          >
            <ClipboardList size={16} /> Overview
          </button>
          <button
            type="button"
            className={activeTab === "enquiries" ? "active" : ""}
            onClick={() => setActiveTab("enquiries")}
          >
            <ClipboardList size={16} /> Enquiry History
          </button>
          <button
            type="button"
            className={activeTab === "profile" ? "active" : ""}
            onClick={() => setActiveTab("profile")}
          >
            <User size={16} /> Business Profile
          </button>
          <button
            type="button"
            className={activeTab === "saved" ? "active" : ""}
            onClick={() => setActiveTab("saved")}
          >
            <Bookmark size={16} /> Saved Products ({savedProducts.length})
          </button>
        </div>

        {activeTab === "overview" && (
          <div className="account-grid">
            <div className="account-stat-card">
              <ClipboardList size={22} />
              <div>
                <h3>{DEMO_CUSTOMER_ENQUIRIES.length}</h3>
                <p>Recent Enquiries</p>
              </div>
            </div>
            <div className="account-stat-card">
              <ShoppingBasket size={22} />
              <div>
                <h3>{totalItems}</h3>
                <p>Items in Enquiry Basket</p>
              </div>
            </div>
            <div className="account-stat-card">
              <Bookmark size={22} />
              <div>
                <h3>{savedProducts.length}</h3>
                <p>Saved Wholesale Products</p>
              </div>
            </div>

            <div className="account-panel full-span">
              <div className="panel-head">
                <h2>Recent Enquiries &amp; Quotation Status</h2>
                <Link to="/enquiry-basket" className="auth-link">
                  View Basket ({basketItems.length})
                </Link>
              </div>
              <div className="table-responsive">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Enquiry ID</th>
                      <th>Date</th>
                      <th>Products</th>
                      <th>Total Qty</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DEMO_CUSTOMER_ENQUIRIES.map((enq) => (
                      <tr key={enq.id}>
                        <td>
                          <strong>{enq.id}</strong>
                        </td>
                        <td>{enq.date}</td>
                        <td>{enq.items}</td>
                        <td>{enq.totalQty}</td>
                        <td>
                          <span
                            className={`status-pill status-${enq.status
                              .toLowerCase()
                              .replace(/\s+/g, "-")}`}
                          >
                            {enq.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === "enquiries" && (
          <div className="account-panel">
            <h2>Enquiry History</h2>
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Enquiry ID</th>
                    <th>Date</th>
                    <th>Products</th>
                    <th>Qty</th>
                    <th>Notes</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {DEMO_CUSTOMER_ENQUIRIES.map((enq) => (
                    <tr key={enq.id}>
                      <td>
                        <strong>{enq.id}</strong>
                      </td>
                      <td>{enq.date}</td>
                      <td>{enq.items}</td>
                      <td>{enq.totalQty}</td>
                      <td>{enq.notes}</td>
                      <td>
                        <span
                          className={`status-pill status-${enq.status
                            .toLowerCase()
                            .replace(/\s+/g, "-")}`}
                        >
                          {enq.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "profile" && (
          <div className="account-panel">
            <div className="panel-head">
              <h2>
                <Building2 size={18} /> Business &amp; Account Information
              </h2>
              <span className="muted">
                <Settings size={14} /> Demo Profile
              </span>
            </div>
            <div className="profile-details-grid">
              <div>
                <label>Contact Name</label>
                <p>{profile.fullName}</p>
              </div>
              <div>
                <label>Company / Firm</label>
                <p>{profile.companyName}</p>
              </div>
              <div>
                <label>Email</label>
                <p>{profile.email}</p>
              </div>
              <div>
                <label>Mobile</label>
                <p>{profile.phone}</p>
              </div>
              <div>
                <label>GSTIN</label>
                <p>{profile.gstin || "Not provided"}</p>
              </div>
              <div>
                <label>Business Address</label>
                <p>{profile.address || "New Delhi"}</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "saved" && (
          <div className="account-panel">
            <h2>Saved Wholesale Products</h2>
            {savedProducts.length === 0 ? (
              <p className="muted">
                No saved products.{" "}
                <Link to="/products" className="auth-link">
                  Browse catalogue
                </Link>
              </p>
            ) : (
              <div className="saved-list">
                {savedProducts.map((p) => (
                  <div key={p.id} className="saved-item">
                    <div>
                      <strong>{p.name}</strong>
                      <p className="muted">
                        {p.brand} • {p.category}
                      </p>
                    </div>
                    <div className="saved-actions">
                      <Link to={`/product/${p.id}`} className="btn outline">
                        View
                      </Link>
                      <button
                        type="button"
                        className="btn outline"
                        onClick={() => removeSaved(p.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
