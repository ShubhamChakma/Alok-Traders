import express from "express";

import {
  getSubcategories,
  getAdminSubcategories,
  createSubcategory,
  updateSubcategory,
  deleteSubcategory,
} from "../controllers/subcategoryController.js";

import protect from "../middleware/authMiddleware.js";

import {
  validateObjectId,
} from "../middleware/validateMiddleware.js";

const router = express.Router();

router.get("/", getSubcategories);

router.get("/admin", protect, getAdminSubcategories);

router.post("/", protect, createSubcategory);

router.put(
  "/:id",
  protect,
  validateObjectId,
  updateSubcategory
);

router.delete(
  "/:id",
  protect,
  validateObjectId,
  deleteSubcategory
);

export default router;