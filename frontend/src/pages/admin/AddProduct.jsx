import { useNavigate } from "react-router-dom";

import ProductForm from "../../components/admin/ProductForm";

import {
  productService,
} from "../../services/productService";

export default function AddProduct() {
  const navigate = useNavigate();

  async function save(data) {
    await productService.create(data);

    navigate("/admin/products");
  }

  return (
    <>
      <h1>Add Product</h1>

      <ProductForm onSave={save} />
    </>
  );
}