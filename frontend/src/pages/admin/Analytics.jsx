import { useEffect, useState } from "react";

import {
  analyticsService,
} from "../../services/analyticsService";

import Loader from "../../components/common/Loader";

export default function Analytics() {
  const [stats, setStats] = useState(null);

  const [error, setError] = useState("");

  useEffect(() => {
    analyticsService.getStats()
      .then(setStats)
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <p>{error}</p>;

  if (!stats) return <Loader />;

  return (
    <>
      <h1>Business Analytics</h1>

      <div className="card card-body">
        <h2>Most Viewed Products</h2>

        {stats.popularProducts.map((product) => (
          <div
            className="analytics-row"
            key={product._id}
          >
            <span>{product.name}</span>

            <progress
              value={product.views}
              max={Math.max(
                1,
                ...stats.popularProducts.map(
                  (p) => p.views
                )
              )}
            />

            <strong>{product.views}</strong>
          </div>
        ))}
      </div>
    </>
  );
}