import mongoose from "mongoose";

const settingsSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      unique: true,
      default: "company",
    },

    companyName: {
      type: String,
      default: "Alok Traders",
    },

    phone: {
      type: String,
      default: "+919971553627",
    },

    alternatePhone: {
      type: String,
      default: "+919015494833",
    },

    email: {
      type: String,
      default: "aloktraderswz9@gmail.com",
    },

    whatsapp: {
      type: String,
      default: "",
    },

    address: {
      type: String,
      default:
        "WZ-9, Kailash Park, Moti Nagar, New Delhi - 110015",
    },

    indiamart: {
      type: String,
      default:
        "https://www.indiamart.com/alok-tradersdelhi/",
    },

    businessHours: {
      type: String,
      default:
        "Monday: 9 AM–6 PM; Tuesday–Sunday: 9 AM–9 PM",
    },
  },
  { timestamps: true }
);

export default mongoose.model(
  "Settings",
  settingsSchema
);