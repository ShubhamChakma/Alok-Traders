import { useState } from "react";
import { DEMO_ADMIN_ENQUIRIES } from "../../data/demoData";

const STATUS_OPTIONS = ["New", "Under Review", "Quotation Sent", "Closed"];

export default function ManageEnquiries() {
  const [enquiries, setEnquiries] = useState(DEMO_ADMIN_ENQUIRIES);
  const [filterStatus, setFilterStatus] = useState("all");
  const [selected, setSelected] = useState(null);

  const visible =
    filterStatus === "all"
      ? enquiries
      : enquiries.filter((e) => e.status === filterStatus);

  function updateStatus(id, status) {
    setEnquiries((prev) =>
      prev.map((e) => (e._id === id ? { ...e, status } : e))
    );
  }

  return (
    <div className="admin-page">
      <div className="admin-page-head">
        <div>
          <h1>Manage Enquiries</h1>
          <p className="muted">
            Review wholesale quotation requests and update enquiry status.
          </p>
        </div>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          aria-label="Filter enquiries by status"
        >
          <option value="all">All Statuses</option>
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="card table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              <th>Enquiry ID</th>
              <th>Customer</th>
              <th>Company</th>
              <th>Products</th>
              <th>Qty</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((enq) => (
              <tr key={enq._id}>
                <td>
                  <strong>{enq._id}</strong>
                </td>
                <td>{enq.customerName}</td>
                <td>{enq.companyName}</td>
                <td>{enq.productSummary}</td>
                <td>{enq.quantity}</td>
                <td>{enq.date}</td>
                <td>
                  <select
                    value={enq.status}
                    onChange={(e) => updateStatus(enq._id, e.target.value)}
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </td>
                <td>
                  <button
                    type="button"
                    className="btn outline"
                    onClick={() => setSelected(enq)}
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="card admin-detail-box">
          <div className="panel-head">
            <h3>Enquiry Details — {selected._id}</h3>
            <button
              type="button"
              className="btn outline"
              onClick={() => setSelected(null)}
            >
              Close
            </button>
          </div>
          <p>
            <strong>Customer:</strong> {selected.customerName} (
            {selected.companyName})
          </p>
          <p>
            <strong>Contact:</strong> {selected.phone} • {selected.email}
          </p>
          <p>
            <strong>Products:</strong> {selected.productSummary} (Qty:{" "}
            {selected.quantity})
          </p>
        </div>
      )}
    </div>
  );
}
