import "dotenv/config";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import Admin from "../models/Admin.js";

import {
  isValidEmail,
} from "../utils/validators.js";

async function seedAdmin() {
  try {
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;

    if (
      !isValidEmail(email) ||
      !password ||
      password.length < 12
    ) {
      throw new Error(
        "Set a valid admin email and a password of at least 12 characters in .env"
      );
    }

    await connectDB();

    const exists = await Admin.findOne({
      email: email.trim().toLowerCase(),
    });

    if (exists) {
      console.log("Admin already exists");
      return;
    }

    await Admin.create({
      name:
        process.env.ADMIN_NAME ||
        "Alok Traders Admin",

      email,
      password,
    });

    console.log("Administrator created successfully");
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedAdmin();