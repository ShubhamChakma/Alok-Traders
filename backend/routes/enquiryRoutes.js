import express from "express";

import {
  createEnquiry,
  getEnquiries,
  updateEnquiry,
  deleteEnquiry,
} from "../controllers/enquiryController.js";

import protect from "../middleware/authMiddleware.js";

import {
  enquiryLimiter,
} from "../middleware/rateLimiter.js";

import {
  validateObjectId,
} from "../middleware/validateMiddleware.js";

const router = express.Router();

router.post("/", enquiryLimiter, createEnquiry);

router.get("/", protect, getEnquiries);

router.put(
  "/:id",
  protect,
  validateObjectId,
  updateEnquiry
);

router.delete(
  "/:id",
  protect,
  validateObjectId,
  deleteEnquiry
);

export default router;