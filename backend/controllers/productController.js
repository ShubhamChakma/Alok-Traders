import mongoose from "mongoose";

import Product from "../models/Product.js";
import Category from "../models/Category.js";
import Subcategory from "../models/Subcategory.js";
import Brand from "../models/Brand.js";

import {
  pickFields,
} from "../utils/validators.js";

import {
  uploadImage,
} from "../services/uploadService.js";

const editableFields = [
  "code",
  "name",
  "category",
  "subcategory",
  "brand",
  "description",
  "price",
  "wattage",
  "voltage",
  "warranty",
  "minimumOrder",
  "images",
  "specifications",
  "availability",
  "featured",
  "active",
];

function populateProduct(query) {
  return query
    .populate("category", "name slug icon active")
    .populate("subcategory", "name slug active category")
    .populate("brand", "name slug logo");
}

async function validateRelations(product) {
  const category = await Category.findById(
    product.category
  );

  const subcategory = await Subcategory.findById(
    product.subcategory
  );

  if (
    !category ||
    !subcategory ||
    String(subcategory.category) !== String(category._id)
  ) {
    const error = new Error(
      "Invalid category or subcategory relationship"
    );

    error.status = 400;
    throw error;
  }

  if (
    product.brand &&
    !(await Brand.exists({ _id: product.brand }))
  ) {
    const error = new Error("Invalid product brand");
    error.status = 400;
    throw error;
  }
}

export async function getProducts(req, res) {
  const filter = { active: true };

  const categories = await Category.find({
    active: true,
  }).select("_id");

  const subcategories = await Subcategory.find({
    active: true,
  }).select("_id");

  filter.category = {
    $in: categories.map((c) => c._id),
  };

  filter.subcategory = {
    $in: subcategories.map((s) => s._id),
  };

  if (typeof req.query.category === "string") {
    const category = await Category.findOne({
      slug: req.query.category,
      active: true,
    });

    if (!category) {
      return res.json({ data: [], total: 0 });
    }

    filter.category = category._id;
  }

  if (typeof req.query.search === "string") {
    const search = req.query.search
      .slice(0, 100)
      .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    filter.name = {
      $regex: search,
      $options: "i",
    };
  }

  if (req.query.featured === "true") {
    filter.featured = true;
  }

  const page = Math.max(
    1,
    parseInt(req.query.page, 10) || 1
  );

  const limit = Math.min(
    100,
    Math.max(1, parseInt(req.query.limit, 10) || 30)
  );

  const [data, total] = await Promise.all([
    populateProduct(Product.find(filter))
      .sort({ name: 1 })
      .skip((page - 1) * limit)
      .limit(limit),

    Product.countDocuments(filter),
  ]);

  res.json({
    success: true,
    data,
    total,
    page,
    pages: Math.ceil(total / limit),
  });
}

export async function getAdminProducts(req, res) {
  const data = await populateProduct(
    Product.find()
  ).sort({ createdAt: -1 });

  res.json({ success: true, data });
}

export async function getProduct(req, res) {
  const product = await populateProduct(
    Product.findOne({
      slug: req.params.slug,
      active: true,
    })
  );

  if (
    !product ||
    !product.category?.active ||
    !product.subcategory?.active
  ) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  await Product.updateOne(
    { _id: product._id },
    { $inc: { views: 1 } }
  );

  res.json({
    success: true,
    data: product,
  });
}

export async function createProduct(req, res) {
  const body = pickFields(req.body, editableFields);

  const product = new Product(body);

  await validateRelations(product);
  await product.save();

  res.status(201).json({
    success: true,
    data: product,
  });
}

export async function updateProduct(req, res) {
  const product = await Product.findById(
    req.params.id
  );

  if (!product) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  Object.assign(
    product,
    pickFields(req.body, editableFields)
  );

  await validateRelations(product);
  await product.save();

  res.json({
    success: true,
    data: product,
  });
}

export async function deleteProduct(req, res) {
  const product = await Product.findByIdAndUpdate(
    req.params.id,

    { active: false },

    { new: true }
  );

  if (!product) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  res.json({
    success: true,
    message: "Product archived",
  });
}

export async function uploadProductImage(req, res) {
  if (!req.file) {
    return res.status(400).json({
      message: "Please select an image",
    });
  }

  const result = await uploadImage(req.file.buffer);

  res.status(201).json({
    success: true,
    data: result,
  });
}