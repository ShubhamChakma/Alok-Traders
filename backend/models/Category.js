import mongoose from "mongoose";
import generateSlug from "../utils/generateSlug.js";

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    slug: {
      type: String,
      unique: true,
      required: true,
    },

    description: {
      type: String,
      default: "",
      maxlength: 1000,
    },

    icon: {
      type: String,
      default: "▦",
    },

    image: {
      type: String,
      default: "",
    },

    active: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

categorySchema.pre("validate", function () {
  if (this.name && !this.slug) {
    this.slug = generateSlug(this.name);
  }
});

export default mongoose.model(
  "Category",
  categorySchema
);