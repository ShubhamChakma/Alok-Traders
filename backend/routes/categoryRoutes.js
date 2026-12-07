import express from "express";

import {
  getCategories,
  getAdminCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../controllers/categoryController.js";

import protect from "../middleware/authMiddleware.js";

import {
  validateObjectId,
} from "../middleware/validateMiddleware.js";

const router = express.Router();

router.get("/", getCategories);

router.get("/admin", protect, getAdminCategories);

router.post("/", protect, createCategory);

router.put(
  "/:id",
  protect,
  validateObjectId,
  updateCategory
);

router.delete(
  "/:id",
  protect,
  validateObjectId,
  deleteCategory
);

export default router;