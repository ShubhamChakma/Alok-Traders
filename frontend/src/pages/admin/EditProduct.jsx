import { useEffect, useState } from "react";

import {
  useParams,
  useNavigate,
} from "react-router-dom";

import ProductForm from "../../components/admin/ProductForm";

import Loader from "../../components/common/Loader";

import {
  productService,
} from "../../services/productService";

export default function EditProduct() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [product, setProduct] = useState(null);

  const [error, setError] = useState("");

  useEffect(() => {
    productService.getAdmin()
      .then((products) => {
        const item = products.find(
          (p) => p._id === id
        );

        if (!item) {
          setError("Product not found");
        } else {
          setProduct(item);
        }
      })
      .catch((err) => setError(err.message));
  }, [id]);

  async function save(data) {
    await productService.update(id, data);

    navigate("/admin/products");
  }

  if (error) return <p>{error}</p>;

  if (!product) return <Loader />;

  return (
    <>
      <h1>Edit Product</h1>

      <ProductForm
        initial={product}
        onSave={save}
      />
    </>
  );
}