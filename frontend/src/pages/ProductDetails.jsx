import { useParams, Link } from "react-router-dom";

import {
  products,
  categories,
} from "../data/products";

import {
  ProductImage,
} from "../components/products/ProductCard";

import Breadcrumb from "../components/common/Breadcrumb";

import Specifications from "../components/products/Specifications";

import RelatedProducts from "../components/products/RelatedProducts";

import {
  useEnquiry,
} from "../context/EnquiryContext";

import {
  company,
  whatsappLink,
  emailLink,
} from "../data/company";

import NotFound from "./NotFound";

export default function ProductDetails() {
  const { slug } = useParams();

  const p = products.find(
    (item) => item.slug === slug
  );

  const { addProduct } = useEnquiry();

  if (!p) {
    return <NotFound />;
  }

  const message =
    `Hello Alok Traders, please share a quotation for ${p.name} (${p.id}).`;

  return (
    <section className="container section">
      <Breadcrumb
        items={[
          {
            label: "Products",
            to: "/products",
          },
          {
            label: categories.find(
              (c) => c.id === p.category
            )?.name,

            to: `/products/${p.category}`,
          },
          {
            label: p.name,
          },
        ]}
      />

      <div className="split details">
        <ProductImage
          key={p.id}
          product={p}
        />

        <div>
          <small className="eyebrow">
            {p.subcategory}
          </small>

          <h1>{p.name}</h1>

          <h2 className="red">
            Price on Request
          </h2>

          <p>
            Contact our team for product
            specifications, availability
            and quotations.
          </p>

          <div className="actions">
            <button
              className="btn"
              onClick={() => addProduct(p)}
            >
              Add to Enquiry Basket
            </button>

            <Link
              className="btn outline"
              to="/enquiry-basket"
            >
              View Basket
            </Link>

            <a
              className="btn outline"
              href={
                whatsappLink(message) ||
                emailLink(message)
              }
            >
              Enquire Directly
            </a>

            <a
              className="btn outline"
              href={`tel:${company.phone}`}
            >
              Call Supplier
            </a>
          </div>
        </div>
      </div>

      <h2 className="spaced">
        Product Specifications
      </h2>

      <Specifications product={p} />

      <RelatedProducts product={p} />
    </section>
  );
}