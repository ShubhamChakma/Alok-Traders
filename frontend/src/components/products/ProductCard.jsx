import { Link } from "react-router-dom";
import { useState } from "react";

import {
  Lightbulb,
  Fan,
  Plug,
  Cpu,
} from "lucide-react";

import { useEnquiry } from "../../context/EnquiryContext";
import { useCompare } from "../../context/CompareContext";

const icons = {
  lighting: Lightbulb,
  fans: Fan,
  appliances: Plug,
  components: Cpu,
};

const fallbackImages = {
  lighting: "/images/products/lighting.jpg",
  fans: "/images/products/fan.jpg",
  appliances: "/images/products/appliances.jpg",
  components: "/images/products/placeholder.png",
};

export function ProductImage({ product }) {
  const [src, setSrc] = useState(
    product.image || fallbackImages[product.category] || "/images/products/placeholder.png"
  );
  const [failed, setFailed] = useState(false);

  const Icon = icons[product.category] || Plug;

  function handleError() {
    const categoryFallback =
      fallbackImages[product.category] || "/images/products/placeholder.png";
    if (src !== categoryFallback) {
      setSrc(categoryFallback);
    } else {
      setFailed(true);
    }
  }

  return (
    <div className="product-image">
      {!failed ? (
        <img
          src={src}
          alt={product.name}
          loading="lazy"
          onError={handleError}
        />
      ) : (
        <div className="placeholder">
          <Icon size={64} />
          <small>Product photo pending</small>
        </div>
      )}
    </div>
  );
}

export default function ProductCard({ product: p }) {
  const { addProduct, basket } = useEnquiry();

  const { selected, toggle } = useCompare();

  const checked = selected.some(
    (item) => item.id === p.id
  );

  return (
    <article className="card product-card">
      <Link to={`/product/${p.slug}`}>
        <ProductImage product={p} />
      </Link>

      <div className="card-body">
        <small className="eyebrow">
          {p.subcategory}
        </small>

        <h3>
          <Link to={`/product/${p.slug}`}>
            {p.name}
          </Link>
        </h3>

        <p className="muted">
          {p.brand || "Brand: contact supplier"}
        </p>

        <strong className="red">
          Price on Request
        </strong>

        <div className="actions">
          <Link
            className="btn outline"
            to={`/product/${p.slug}`}
          >
            Details
          </Link>

          <button
            className="btn"
            onClick={() => addProduct(p)}
          >
            {basket.some((item) => item.id === p.id)
              ? "Add More"
              : "+ Enquire"}
          </button>
        </div>

        <label className="compare-check">
          <input
            type="checkbox"
            checked={checked}
            disabled={!checked && selected.length >= 3}
            onChange={() => toggle(p)}
          />

          Compare
        </label>
      </div>
    </article>
  );
}