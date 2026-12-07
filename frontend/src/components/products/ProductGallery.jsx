import { useState } from "react";

export default function ProductGallery({ images = [], alt = "Product" }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const list = images.length ? images : ["/images/products/placeholder.png"];

  return (
    <div className="product-gallery">
      <div className="product-gallery-main">
        <img src={list[activeIndex]} alt={alt} />
      </div>
      {list.length > 1 && (
        <div className="product-gallery-thumbs">
          {list.map((src, idx) => (
            <button
              key={src + idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={idx === activeIndex ? "active" : ""}
            >
              <img src={src} alt={`${alt} ${idx + 1}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
