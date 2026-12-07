import mongoose from "mongoose";
import generateSlug from "../utils/generateSlug.js";

const subcategorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    slug: {
      type: String,
      required: true,
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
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

subcategorySchema.index(
  { category: 1, slug: 1 },
  { unique: true }
);

subcategorySchema.pre("validate", function () {
  if (this.name && !this.slug) {
    this.slug = generateSlug(this.name);
  }
});

export default mongoose.model(
  "Subcategory",
  subcategorySchema
);