import Brand from "../models/Brand.js";
import Product from "../models/Product.js";

import {
  pickFields,
} from "../utils/validators.js";

const fields = ["name", "logo", "description"];

export async function getBrands(req, res) {
  res.json({
    data: await Brand.find().sort({ name: 1 }),
  });
}

export async function createBrand(req, res) {
  const data = await Brand.create(
    pickFields(req.body, fields)
  );

  res.status(201).json({ data });
}

export async function updateBrand(req, res) {
  const data = await Brand.findByIdAndUpdate(
    req.params.id,
    pickFields(req.body, fields),
    { new: true, runValidators: true }
  );

  if (!data) {
    return res.status(404).json({
      message: "Brand not found",
    });
  }

  res.json({ data });
}

export async function deleteBrand(req, res) {
  if (await Product.exists({ brand: req.params.id })) {
    return res.status(409).json({
      message: "Brand is assigned to products",
    });
  }

  const data = await Brand.findByIdAndDelete(
    req.params.id
  );

  if (!data) {
    return res.status(404).json({
      message: "Brand not found",
    });
  }

  res.json({ message: "Brand deleted" });
}