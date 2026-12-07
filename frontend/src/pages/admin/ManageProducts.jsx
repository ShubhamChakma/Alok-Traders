import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import {
  productService,
} from "../../services/productService";

import {
  formatPrice,
} from "../../utils/formatters";

import {
  getErrorMessage,
} from "../../utils/validation";

export default function ManageProducts() {
  const [products, setProducts] = useState([]);

  const [search, setSearch] = useState("");

  const [error, setError] = useState("");

  async function load() {
    try {
      setProducts(await productService.getAdmin());
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function archive(id) {
    if (!window.confirm("Archive this product?")) {
      return;
    }

    try {
      await productService.remove(id);
      await load();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  const results = products.filter((p) =>
    `${p.name} ${p.code}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <>
      <div className="between">
        <h1>Manage Products</h1>

        <Link
          className="btn"
          to="/admin/products/add"
        >
          + Add Product
        </Link>
      </div>

      {error && (
        <p className="admin-error">{error}</p>
      )}

      <input
        type="search"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="card table-scroll spaced">
        <table>
          <thead>
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {results.map((p) => (
              <tr key={p._id}>
                <td>{p.code}</td>
                <td>{p.name}</td>
                <td>{p.category?.name}</td>
                <td>{formatPrice(p.price)}</td>

                <td>
                  {p.active ? "Active" : "Archived"}
                </td>

                <td>
                  <Link
                    className="btn outline"
                    to={`/admin/products/edit/${p._id}`}
                  >
                    Edit
                  </Link>

                  {p.active && (
                    <button
                      className="plain red"
                      onClick={() => archive(p._id)}
                    >
                      Archive
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}