import Settings from "../models/Settings.js";

import {
  pickFields,
} from "../utils/validators.js";

export async function getSettings(req, res) {
  const data = await Settings.findOneAndUpdate(
    { key: "company" },

    { $setOnInsert: { key: "company" } },

    {
      new: true,
      upsert: true,
      setDefaultsOnInsert: true,
    }
  );

  res.json({ data });
}

export async function updateSettings(req, res) {
  const body = pickFields(req.body, [
    "companyName",
    "phone",
    "alternatePhone",
    "email",
    "whatsapp",
    "address",
    "indiamart",
    "businessHours",
  ]);

  if (
    body.whatsapp &&
    !/^\d{10,15}$/.test(body.whatsapp)
  ) {
    return res.status(400).json({
      message: "Invalid WhatsApp number",
    });
  }

  const data = await Settings.findOneAndUpdate(
    { key: "company" },

    { $set: body },

    {
      new: true,
      upsert: true,
      runValidators: true,
    }
  );

  res.json({ data });
}