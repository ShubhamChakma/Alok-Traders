import "dotenv/config";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import Category from "../models/Category.js";
import Subcategory from "../models/Subcategory.js";

import generateSlug from "../utils/generateSlug.js";

import {
  categories,
} from "../../frontend/src/data/products.js";

export async function seedCategories() {
  for (const item of categories) {
    const category = await Category.findOneAndUpdate(
      { slug: item.id },

      {
        $setOnInsert: {
          name: item.name,
          slug: item.id,
          icon: item.icon,
        },
      },

      {
        upsert: true,
        new: true,
        runValidators: true,
      }
    );

    for (const name of item.subcategories) {
      await Subcategory.findOneAndUpdate(
        {
          category: category._id,
          slug: generateSlug(name),
        },

        {
          $setOnInsert: {
            name,
            category: category._id,
            slug: generateSlug(name),
          },
        },

        {
          upsert: true,
          runValidators: true,
        }
      );
    }
  }

  console.log("Categories and subcategories seeded");
}

async function run() {
  try {
    await connectDB();
    await seedCategories();
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

run();