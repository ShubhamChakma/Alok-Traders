import express from "express";

import {
  getBanners,
  getAdminBanners,
  createBanner,
  updateBanner,
  deleteBanner,
} from "../controllers/bannerController.js";

import protect from "../middleware/authMiddleware.js";

import {
  validateObjectId,
} from "../middleware/validateMiddleware.js";

const router = express.Router();

router.get("/", getBanners);

router.get("/admin", protect, getAdminBanners);

router.post("/", protect, createBanner);

router.put(
  "/:id",
  protect,
  validateObjectId,
  updateBanner
);

router.delete(
  "/:id",
  protect,
  validateObjectId,
  deleteBanner
);

export default router;