import express from "express";

import {
  login,
  getProfile,
} from "../controllers/authController.js";

import protect from "../middleware/authMiddleware.js";

import {
  loginLimiter,
} from "../middleware/rateLimiter.js";

const router = express.Router();

router.post("/login", loginLimiter, login);

router.get("/me", protect, getProfile);

export default router;