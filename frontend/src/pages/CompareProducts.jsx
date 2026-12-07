import { Link } from "react-router-dom";

import {
  useCompare,
} from "../context/CompareContext";

export default function CompareProducts() {
  const {
    selected,
    toggle,
    clear,
  } = useCompare();

  return (
    <section className="container section">
      <h1>Compare Products</h1>

      <p>
        Compare up to three catalogue items.
      </p>

      {!selected.length ? (
        <Link
          className="btn"
          to="/products"
        >
          Select Products
        </Link>
      ) : (
        <>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Specification</th>

                  {selected.map((p) => (
                    <th key={p.id}>
                      {p.name}

                      <br />

                      <button
                        className="plain red"
                        onClick={() => toggle(p)}
                      >
                        Remove
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {[
                  ["Category", "subcategory"],
                  ["Brand", "brand"],
                  ["Wattage", "wattage"],
                ].map(([label, key]) => (
                  <tr key={key}>
                    <th>{label}</th>

                    {selected.map((p) => (
                      <td key={p.id}>
                        {p[key]
                          ? key === "wattage"
                            ? p[key] + "W"
                            : p[key]
                          : "Contact supplier"}
                      </td>
                    ))}
                  </tr>
                ))}

                <tr>
                  <th>Price</th>

                  {selected.map((p) => (
                    <td key={p.id}>
                      On Request
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          <div className="actions">
            <button
              className="btn outline"
              onClick={clear}
            >
              Clear Comparison
            </button>

            <Link
              className="btn"
              to="/products"
            >
              Browse Products
            </Link>
          </div>
        </>
      )}
    </section>
  );
}