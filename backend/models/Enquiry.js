import mongoose from "mongoose";

const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      maxlength: 100,
      trim: true,
    },

    companyName: {
      type: String,
      default: "",
      maxlength: 150,
    },

    email: {
      type: String,
      default: "",
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      maxlength: 22,
    },

    customerType: {
      type: String,
      enum: [
        "Individual",
        "Retailer",
        "Wholesaler",
        "Distributor",
        "Contractor",
        "Other",
      ],
      default: "Individual",
    },

    items: [{
      product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true,
      },

      productName: {
        type: String,
        required: true,
      },

      quantity: {
        type: Number,
        min: 1,
        max: 999999,
        required: true,
      },
    }],

    message: {
      type: String,
      required: true,
      maxlength: 2000,
    },

    status: {
      type: String,
      enum: [
        "new",
        "contacted",
        "quoted",
        "closed",
      ],
      default: "new",
    },

    adminNotes: {
      type: String,
      default: "",
      maxlength: 3000,
    },
  },
  { timestamps: true }
);

export default mongoose.model(
  "Enquiry",
  enquirySchema
);