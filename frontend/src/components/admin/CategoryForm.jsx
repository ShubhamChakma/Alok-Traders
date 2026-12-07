import { useState } from "react";

export default function CategoryForm({
  initial = {},
  onSave,
  categories = [],
  isSubcategory = false,
}) {
  const [name, setName] = useState(initial.name || "");

  const [category, setCategory] = useState(
    initial.category?._id || ""
  );

  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();

    try {
      await onSave({
        name,

        ...(isSubcategory ? { category } : {}),
      });

      setName("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message
      );
    }
  }

  return (
    <form className="card form" onSubmit={submit}>
      <h3>
        {isSubcategory
          ? "Add Subcategory"
          : "Add Category"}
      </h3>

      {error && <p className="admin-error">{error}</p>}

      <label>
        Name

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </label>

      {isSubcategory && (
        <label>
          Parent Category

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            <option value="">Select Category</option>

            {categories.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
      )}

      <button className="btn">Save</button>
    </form>
  );
}