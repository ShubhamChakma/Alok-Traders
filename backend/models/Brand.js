import mongoose from "mongoose";
import generateSlug from "../utils/generateSlug.js";

const brandSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
    },

    logo: {
      type: String,
      default: "",
    },

    description: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

brandSchema.pre("validate", function () {
  if (this.name && !this.slug) {
    this.slug = generateSlug(this.name);
  }
});

export default mongoose.model("Brand", brandSchema);