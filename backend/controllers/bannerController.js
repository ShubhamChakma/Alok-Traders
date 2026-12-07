import Banner from "../models/Banner.js";

import {
  pickFields,
} from "../utils/validators.js";

const fields = [
  "title",
  "subtitle",
  "image",
  "buttonText",
  "buttonLink",
  "order",
  "active",
];

export async function getBanners(req, res) {
  res.json({
    data: await Banner.find({
      active: true,
    }).sort({ order: 1 }),
  });
}

export async function getAdminBanners(req, res) {
  res.json({
    data: await Banner.find().sort({ order: 1 }),
  });
}

export async function createBanner(req, res) {
  const data = await Banner.create(
    pickFields(req.body, fields)
  );

  res.status(201).json({ data });
}

export async function updateBanner(req, res) {
  const data = await Banner.findByIdAndUpdate(
    req.params.id,

    pickFields(req.body, fields),

    { new: true, runValidators: true }
  );

  if (!data) {
    return res.status(404).json({
      message: "Banner not found",
    });
  }

  res.json({ data });
}

export async function deleteBanner(req, res) {
  const data = await Banner.findByIdAndDelete(
    req.params.id
  );

  if (!data) {
    return res.status(404).json({
      message: "Banner not found",
    });
  }

  res.json({ message: "Banner deleted" });
}