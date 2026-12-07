import { useEffect, useState } from "react";

import {
  productService,
} from "../../services/productService";

import {
  categoryService,
} from "../../services/categoryService";

import {
  brandService,
} from "../../services/brandService";

import {
  getErrorMessage,
} from "../../utils/validation";

export default function ProductForm({
  initial = {},
  onSave,
}) {
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [brands, setBrands] = useState([]);

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const [form, setForm] = useState({
    code: initial.code || "",
    name: initial.name || "",
    category: initial.category?._id || "",
    subcategory: initial.subcategory?._id || "",
    brand: initial.brand?._id || "",
    description: initial.description || "",
    price: initial.price ?? "",
    wattage: initial.wattage ?? "",
    warranty: initial.warranty || "",
    minimumOrder: initial.minimumOrder || 1,
    availability: initial.availability || "on-request",
    featured: initial.featured || false,
    active: initial.active ?? true,
    images: initial.images || [],
  });

  useEffect(() => {
    Promise.all([
      categoryService.getAdmin(),
      categoryService.getAdminSubcategories(),
      brandService.getAll(),
    ])
      .then(([categories, subs, brands]) => {
        setCategories(categories);
        setSubcategories(subs);
        setBrands(brands);
      })
      .catch((err) => setError(getErrorMessage(err)));
  }, []);

  function change(e) {
    const { name, value, checked, type } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,

      ...(name === "category"
        ? { subcategory: "" }
        : {}),
    }));
  }

  async function upload(e) {
    const file = e.target.files?.[0];

    if (!file) return;

    setBusy(true);
    setError("");

    try {
      const image = await productService.uploadImage(file);

      setForm((previous) => ({
        ...previous,
        images: [...previous.images, image],
      }));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  async function submit(e) {
    e.preventDefault();

    setBusy(true);
    setError("");

    try {
      await onSave({
        ...form,

        brand: form.brand || null,

        price:
          form.price === ""
            ? null
            : Number(form.price),

        wattage:
          form.wattage === ""
            ? null
            : Number(form.wattage),

        minimumOrder: Number(form.minimumOrder),
      });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="card form" onSubmit={submit}>
      {error && (
        <p className="admin-error">{error}</p>
      )}

      <div className="form-grid">
        <label>
          Product Code

          <input
            name="code"
            value={form.code}
            onChange={change}
            required
          />
        </label>

        <label>
          Product Name

          <input
            name="name"
            value={form.name}
            onChange={change}
            required
          />
        </label>

        <label>
          Category

          <select
            name="category"
            value={form.category}
            onChange={change}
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

        <label>
          Subcategory

          <select
            name="subcategory"
            value={form.subcategory}
            onChange={change}
            required
          >
            <option value="">Select Subcategory</option>

            {subcategories
              .filter(
                (s) =>
                  String(s.category?._id) === form.category
              )
              .map((s) => (
                <option key={s._id} value={s._id}>
                  {s.name}
                </option>
              ))}
          </select>
        </label>

        <label>
          Brand

          <select
            name="brand"
            value={form.brand}
            onChange={change}
          >
            <option value="">Not specified</option>

            {brands.map((b) => (
              <option key={b._id} value={b._id}>
                {b.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Price (leave blank for quotation)

          <input
            name="price"
            type="number"
            min="0"
            step="0.01"
            value={form.price}
            onChange={change}
          />
        </label>

        <label>
          Wattage

          <input
            name="wattage"
            type="number"
            min="0"
            value={form.wattage}
            onChange={change}
          />
        </label>

        <label>
          Minimum Order

          <input
            name="minimumOrder"
            type="number"
            min="1"
            value={form.minimumOrder}
            onChange={change}
            required
          />
        </label>

        <label>
          Warranty

          <input
            name="warranty"
            value={form.warranty}
            onChange={change}
          />
        </label>

        <label>
          Availability

          <select
            name="availability"
            value={form.availability}
            onChange={change}
          >
            <option value="available">Available</option>

            <option value="out-of-stock">
              Out of Stock
            </option>

            <option value="on-request">
              On Request
            </option>
          </select>
        </label>

        <label className="wide">
          Description

          <textarea
            name="description"
            rows="5"
            value={form.description}
            onChange={change}
          />
        </label>
      </div>

      <label>
        Upload Product Image

        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={upload}
          disabled={busy}
        />
      </label>

      <div className="admin-image-grid">
        {form.images.map((image, index) => (
          <div key={index}>
            <img
              src={image.url}
              alt="Product preview"
            />

            <button
              type="button"
              className="plain red"
              onClick={() => {
                setForm((previous) => ({
                  ...previous,

                  images: previous.images.filter(
                    (_, i) => i !== index
                  ),
                }));
              }}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="actions">
        <label>
          <input
            type="checkbox"
            name="featured"
            checked={form.featured}
            onChange={change}
          />

          Featured Product
        </label>

        <label>
          <input
            type="checkbox"
            name="active"
            checked={form.active}
            onChange={change}
          />

          Active
        </label>
      </div>

      <button
        className="btn"
        disabled={busy}
      >
        {busy ? "Processing..." : "Save Product"}
      </button>
    </form>
  );
}