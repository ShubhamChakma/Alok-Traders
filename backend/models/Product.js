import mongoose from "mongoose";
import generateSlug from "../utils/generateSlug.js";

const productSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    subcategory: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Subcategory",
      required: true,
    },

    brand: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Brand",
      default: null,
    },

    description: {
      type: String,
      default: "",
      maxlength: 5000,
    },

    price: {
      type: Number,
      min: 0,
      default: null,
    },

    wattage: {
      type: Number,
      min: 0,
      default: null,
    },

    voltage: {
      type: String,
      default: "",
    },

    warranty: {
      type: String,
      default: "",
    },

    minimumOrder: {
      type: Number,
      min: 1,
      default: 1,
    },

    images: [{
      url: {
        type: String,
        required: true,
      },

      publicId: {
        type: String,
        default: "",
      },
    }],

    specifications: [{
      label: String,
      value: String,
    }],

    availability: {
      type: String,
      enum: [
        "available",
        "out-of-stock",
        "on-request",
      ],
      default: "on-request",
    },

    featured: {
      type: Boolean,
      default: false,
    },

    active: {
      type: Boolean,
      default: true,
    },

    views: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  { timestamps: true }
);

productSchema.pre("validate", function () {
  if (this.name && !this.slug) {
    this.slug = generateSlug(this.name);
  }
});

productSchema.index({
  category: 1,
  subcategory: 1,
  active: 1,
});

export default mongoose.model(
  "Product",
  productSchema
);