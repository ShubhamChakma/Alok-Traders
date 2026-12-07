import { useState } from "react";

import {
  useParams,
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import {
  categories,
  products,
} from "../data/products";

import ProductGrid from "../components/products/ProductGrid";

import ProductFilter from "../components/products/ProductFilter";

import Breadcrumb from "../components/common/Breadcrumb";

export default function Products() {
  const {
    category: routeCat,
    subcategory: routeSub,
  } = useParams();

  const [params] = useSearchParams();

  const navigate = useNavigate();

  const category =
    routeCat || params.get("category") || "all";

  const subcategory =
    routeSub || params.get("subcategory") || "all";

  const [search, setSearch] = useState("");

  const [brand, setBrand] = useState("all");

  const [wattage, setWattage] = useState("all");

  const [sort, setSort] = useState("default");

  const current = categories.find(
    (c) => c.id === category
  );

  const subcategories = current
    ? current.subcategories
    : categories.flatMap((c) => c.subcategories);

  const brands = [
    ...new Set(
      products
        .map((p) => p.brand)
        .filter(Boolean)
    ),
  ];

  const wattages = [
    ...new Set(
      products
        .map((p) => p.wattage)
        .filter(Boolean)
    ),
  ].sort((a, b) => a - b);

  function route(c, s = "all") {
    const q = new URLSearchParams();

    if (c !== "all") {
      q.set("category", c);
    }

    if (s !== "all") {
      q.set("subcategory", s);
    }

    navigate(
      "/products" +
      (q.toString() ? "?" + q.toString() : "")
    );
  }

  function reset() {
    route("all");

    setSearch("");

    setBrand("all");

    setWattage("all");

    setSort("default");
  }

  const results = products.filter(
    (p) =>
      (category === "all" ||
        p.category === category) &&

      (subcategory === "all" ||
        p.subcategory === subcategory) &&

      (brand === "all" ||
        p.brand === brand) &&

      (wattage === "all" ||
        String(p.wattage) === wattage) &&

      `${p.name} ${p.brand} ${p.subcategory}`
        .toLowerCase()
        .includes(search.trim().toLowerCase())
  );

  if (sort !== "default") {
    results.sort((a, b) =>
      sort === "az"
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );
  }

  return (
    <>
      <div className="page-banner">
        <h1>
          {current?.name || "Our Products"}
        </h1>

        <p>
          Explore our electrical product catalogue.
        </p>
      </div>

      <section className="container section">
        <Breadcrumb
          items={[{ label: "Products" }]}
        />

        <div className="catalogue">
          <ProductFilter
            {...{
              categories,
              category,
              subcategory,
              subcategories,
              brands,
              brand,
              wattages,
              wattage,
            }}

            onCategory={(c) => {
              route(c);

              setBrand("all");

              setWattage("all");
            }}

            onSubcategory={(s) =>
              route(category, s)
            }

            onBrand={setBrand}

            onWattage={setWattage}

            onReset={reset}
          />

          <div>
            <div className="toolbar">
              <input
                aria-label="Search products"
                type="search"
                placeholder="Search products..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
              />

              <select
                aria-label="Sort products"
                value={sort}
                onChange={(e) =>
                  setSort(e.target.value)
                }
              >
                <option value="default">
                  Sort By
                </option>

                <option value="az">
                  Name A-Z
                </option>

                <option value="za">
                  Name Z-A
                </option>
              </select>
            </div>

            <p className="muted">
              {results.length} products found
            </p>

            <ProductGrid items={results} />
          </div>
        </div>
      </section>
    </>
  );
}