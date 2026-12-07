import mongoose from "mongoose";

import Enquiry from "../models/Enquiry.js";
import Product from "../models/Product.js";

import {
  isValidEmail,
  isValidPhone,
  cleanText,
  pickFields,
} from "../utils/validators.js";

import {
  sendEnquiryEmail,
} from "../services/emailService.js";

export async function createEnquiry(req, res) {
  const body = req.body || {};

  if (
    !cleanText(body.name) ||
    !isValidPhone(body.phone) ||
    !cleanText(body.message)
  ) {
    return res.status(400).json({
      message: "Name, valid phone and requirements are required",
    });
  }

  if (body.email && !isValidEmail(body.email)) {
    return res.status(400).json({
      message: "Invalid email address",
    });
  }

  const requested = body.items || [];

  if (!Array.isArray(requested) || requested.length > 50) {
    return res.status(400).json({
      message: "Invalid enquiry basket",
    });
  }

  const items = [];

  for (const item of requested) {
    const quantity = Number(item.quantity);

    if (
      !mongoose.isValidObjectId(item.product) ||
      !Number.isSafeInteger(quantity) ||
      quantity < 1 ||
      quantity > 999999
    ) {
      return res.status(400).json({
        message: "Invalid product or quantity",
      });
    }

    const product = await Product.findOne({
      _id: item.product,
      active: true,
    })
      .populate("category", "active")
      .populate("subcategory", "active");

    if (
      !product ||
      !product.category?.active ||
      !product.subcategory?.active
    ) {
      return res.status(400).json({
        message: "A selected product is no longer available",
      });
    }

    items.push({
      product: product._id,
      productName: product.name,
      quantity,
    });
  }

  const enquiry = await Enquiry.create({
    ...pickFields(body, [
      "name",
      "companyName",
      "email",
      "phone",
      "customerType",
      "message",
    ]),

    items,
  });

  try {
    await sendEnquiryEmail(enquiry);
  } catch (error) {
    console.error("Enquiry notification failed");
  }

  res.status(201).json({
    success: true,
    message: "Your enquiry has been received",
    enquiryId: enquiry._id,
  });
}

export async function getEnquiries(req, res) {
  const filter = {};

  if (
    ["new", "contacted", "quoted", "closed"]
      .includes(req.query.status)
  ) {
    filter.status = req.query.status;
  }

  const data = await Enquiry.find(filter)
    .sort({ createdAt: -1 });

  res.json({ data });
}

export async function updateEnquiry(req, res) {
  const data = await Enquiry.findByIdAndUpdate(
    req.params.id,

    pickFields(req.body, [
      "status",
      "adminNotes",
    ]),

    { new: true, runValidators: true }
  );

  if (!data) {
    return res.status(404).json({
      message: "Enquiry not found",
    });
  }

  res.json({ data });
}

export async function deleteEnquiry(req, res) {
  const data = await Enquiry.findByIdAndDelete(
    req.params.id
  );

  if (!data) {
    return res.status(404).json({
      message: "Enquiry not found",
    });
  }

  res.json({
    message: "Enquiry deleted",
  });
}