import Subcategory from "../models/Subcategory.js";
import Category from "../models/Category.js";
import Product from "../models/Product.js";

import {
  pickFields,
} from "../utils/validators.js";

export async function getSubcategories(req, res) {
  const activeCategories = await Category.find({
    active: true,
  }).select("_id");

  const data = await Subcategory.find({
    active: true,

    category: {
      $in: activeCategories.map((c) => c._id),
    },
  }).populate("category", "name slug");

  res.json({ data });
}

export async function getAdminSubcategories(req, res) {
  res.json({
    data: await Subcategory.find()
      .populate("category", "name slug"),
  });
}

export async function createSubcategory(req, res) {
  const body = pickFields(req.body, [
    "name",
    "category",
    "image",
    "active",
  ]);

  if (!(await Category.exists({ _id: body.category }))) {
    return res.status(400).json({
      message: "Invalid category",
    });
  }

  const data = await Subcategory.create(body);

  res.status(201).json({ data });
}

export async function updateSubcategory(req, res) {
  const data = await Subcategory.findByIdAndUpdate(
    req.params.id,

    pickFields(req.body, [
      "name",
      "image",
      "active",
    ]),

    {
      new: true,
      runValidators: true,
    }
  );

  if (!data) {
    return res.status(404).json({
      message: "Subcategory not found",
    });
  }

  res.json({ data });
}

export async function deleteSubcategory(req, res) {
  if (
    await Product.exists({
      subcategory: req.params.id,
    })
  ) {
    return res.status(409).json({
      message: "Subcategory contains products",
    });
  }

  const data = await Subcategory.findByIdAndDelete(
    req.params.id
  );

  if (!data) {
    return res.status(404).json({
      message: "Subcategory not found",
    });
  }

  res.json({ message: "Subcategory deleted" });
}