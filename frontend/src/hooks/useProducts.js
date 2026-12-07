import { useEffect, useState } from "react";

import {
  productService,
} from "../services/productService";

export default function useProducts() {
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const first = await productService.getAll({
          page: 1,
          limit: 100,
        });

        const items = [...first.data];

        for (let page = 2; page <= first.pages; page++) {
          const response = await productService.getAll({
            page,
            limit: 100,
          });

          items.push(...response.data);
        }

        if (!cancelled) {
          setProducts(items);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, []);

  return { products, loading, error };
}