import express from "express";

import {
  getBrands,
  createBrand,
  updateBrand,
  deleteBrand,
} from "../controllers/brandController.js";

import protect from "../middleware/authMiddleware.js";

import {
  validateObjectId,
} from "../middleware/validateMiddleware.js";

const router = express.Router();

router.get("/", getBrands);

router.post("/", protect, createBrand);

router.put(
  "/:id",
  protect,
  validateObjectId,
  updateBrand
);

router.delete(
  "/:id",
  protect,
  validateObjectId,
  deleteBrand
);

export default router;