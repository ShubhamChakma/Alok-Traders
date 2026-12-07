import { useEffect, useState } from "react";

import {
  brandService as service,
} from "../../services/brandService";

export default function ManageBrands() {
  const [brands, setBrands] = useState([]);

  const [name, setName] = useState("");

  const [error, setError] = useState("");

  async function load() {
    try {
      setBrands(await service.getAll());
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function action(fn) {
    try {
      setError("");
      await fn();
      await load();
    } catch (err) {
      setError(
        err.response?.data?.message || err.message
      );
    }
  }

  return (
    <>
      <h1>Manage Brands</h1>

      {error && <p className="admin-error">{error}</p>}

      <form
        className="card form"
        onSubmit={(e) => {
          e.preventDefault();

          action(async () => {
            await service.create({ name });
            setName("");
          });
        }}
      >
        <label>
          Brand Name

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>

        <button className="btn">Add Brand</button>
      </form>

      <div className="card card-body spaced">
        {brands.map((brand) => (
          <div className="between card-body" key={brand._id}>
            <strong>{brand.name}</strong>

            <div className="actions">
              <button
                className="btn outline"
                onClick={() => {
                  const name = window.prompt(
                    "Brand name",
                    brand.name
                  );

                  if (name?.trim()) {
                    action(() =>
                      service.update(brand._id, { name })
                    );
                  }
                }}
              >
                Edit
              </button>

              <button
                className="plain red"
                onClick={() => {
                  if (window.confirm("Delete brand?")) {
                    action(() => service.remove(brand._id));
                  }
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}