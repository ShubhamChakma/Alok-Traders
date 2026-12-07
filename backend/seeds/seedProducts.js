import "dotenv/config";
import mongoose from "mongoose";

import connectDB from "../config/db.js";

import Product from "../models/Product.js";
import Category from "../models/Category.js";
import Subcategory from "../models/Subcategory.js";
import Brand from "../models/Brand.js";

import generateSlug from "../utils/generateSlug.js";

import {
  products,
} from "../../frontend/src/data/products.js";

async function seedProducts() {
  try {
    await connectDB();

    for (const item of products) {
      const category = await Category.findOne({
        slug: item.category,
      });

      if (!category) {
        throw new Error(
          "Run seed:categories before seed:products"
        );
      }

      const subcategory = await Subcategory.findOne({
        category: category._id,
        name: item.subcategory,
      });

      if (!subcategory) {
        throw new Error(
          `Missing subcategory: ${item.subcategory}`
        );
      }

      let brand = null;

      if (item.brand) {
        brand = await Brand.findOneAndUpdate(
          { slug: generateSlug(item.brand) },

          {
            $setOnInsert: {
              name: item.brand,
              slug: generateSlug(item.brand),
            },
          },

          {
            new: true,
            upsert: true,
          }
        );
      }

      await Product.findOneAndUpdate(
        { code: item.id },

        {
          $setOnInsert: {
            code: item.id,
            name: item.name,
            slug: item.slug,
            category: category._id,
            subcategory: subcategory._id,
            brand: brand?._id || null,
            wattage: item.wattage,
            featured: item.featured,
            price: null,

            images: [
              {
                url: item.image,
                publicId: "",
              },
            ],
          },
        },

        {
          upsert: true,
          runValidators: true,
        }
      );
    }

    console.log("Product catalogue seeded");
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedProducts();