import Category from "../models/Category.js";
import Subcategory from "../models/Subcategory.js";
import Product from "../models/Product.js";

import {
  pickFields,
} from "../utils/validators.js";

const fields = [
  "name",
  "description",
  "icon",
  "image",
  "active",
];

export async function getCategories(req, res) {
  const data = await Category.find({
    active: true,
  }).sort({ name: 1 }).lean();

  const subcategories = await Subcategory.find({
    active: true,
  }).lean();

  const result = data.map((category) => ({
    ...category,

    subcategories: subcategories.filter(
      (sub) =>
        String(sub.category) === String(category._id)
    ),
  }));

  res.json({ data: result });
}

export async function getAdminCategories(req, res) {
  res.json({
    data: await Category.find().sort({ name: 1 }),
  });
}

export async function createCategory(req, res) {
  const data = await Category.create(
    pickFields(req.body, fields)
  );

  res.status(201).json({ data });
}

export async function updateCategory(req, res) {
  const data = await Category.findByIdAndUpdate(
    req.params.id,
    pickFields(req.body, fields),
    {
      new: true,
      runValidators: true,
    }
  );

  if (!data) {
    return res.status(404).json({
      message: "Category not found",
    });
  }

  res.json({ data });
}

export async function deleteCategory(req, res) {
  const used = await Promise.all([
    Product.exists({
      category: req.params.id,
    }),

    Subcategory.exists({
      category: req.params.id,
    }),
  ]);

  if (used.some(Boolean)) {
    return res.status(409).json({
      message:
        "This category contains products or subcategories. Archive it instead.",
    });
  }

  const data = await Category.findByIdAndDelete(
    req.params.id
  );

  if (!data) {
    return res.status(404).json({
      message: "Category not found",
    });
  }

  res.json({ message: "Category deleted" });
}