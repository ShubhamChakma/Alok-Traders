import express from "express";

import {
  getProducts,
  getAdminProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  uploadProductImage,
} from "../controllers/productController.js";

import protect from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

import {
  validateObjectId,
} from "../middleware/validateMiddleware.js";

const router = express.Router();

router.get("/", getProducts);

router.get("/admin", protect, getAdminProducts);

router.post(
  "/upload",
  protect,
  upload.single("image"),
  uploadProductImage
);

router.get("/:slug", getProduct);

router.post("/", protect, createProduct);

router.put(
  "/:id",
  protect,
  validateObjectId,
  updateProduct
);

router.delete(
  "/:id",
  protect,
  validateObjectId,
  deleteProduct
);

export default router;