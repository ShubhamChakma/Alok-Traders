import mongoose from "mongoose";

const bannerSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    subtitle: {
      type: String,
      default: "",
    },

    image: {
      type: String,
      default: "",
    },

    buttonText: {
      type: String,
      default: "Explore Products",
    },

    buttonLink: {
      type: String,
      default: "/products",
      validate: {
        validator: (value) =>
          /^\/(?!\/)[a-zA-Z0-9/_?=&%-]*$/.test(value),
        message: "Use an internal website path",
      },
    },

    order: {
      type: Number,
      default: 0,
    },

    active: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model(
  "Banner",
  bannerSchema
);