import { useEffect, useState } from "react";

import {
  Package,
  Layers,
  Mail,
  Bell,
} from "lucide-react";

import {
  analyticsService,
} from "../../services/analyticsService";

import StatsCard from "../../components/admin/StatsCard";

import Loader from "../../components/common/Loader";

import {
  formatDate,
} from "../../utils/formatters";

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  const [error, setError] = useState("");

  useEffect(() => {
    analyticsService.getStats()
      .then(setStats)
      .catch((err) => setError(err.message));
  }, []);

  if (error) {
    return <p role="alert">{error}</p>;
  }

  if (!stats) {
    return <Loader />;
  }

  return (
    <>
      <h1>Dashboard</h1>

      <div className="admin-stats">
        <StatsCard
          title="Total Products"
          value={stats.products}
          icon={Package}
        />

        <StatsCard
          title="Categories"
          value={stats.categories}
          icon={Layers}
        />

        <StatsCard
          title="Total Enquiries"
          value={stats.enquiries}
          icon={Mail}
        />

        <StatsCard
          title="New Enquiries"
          value={stats.newEnquiries}
          icon={Bell}
        />
      </div>

      <section className="card card-body">
        <h2>Recent Enquiries</h2>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Phone</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {stats.recentEnquiries.map((item) => (
                <tr key={item._id}>
                  <td>{item.name}</td>
                  <td>{item.phone}</td>
                  <td>{item.status}</td>
                  <td>{formatDate(item.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}