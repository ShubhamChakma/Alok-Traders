import mongoose from "mongoose";

export function validateObjectId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({
      message: "Invalid record ID",
    });
  }

  next();
}

export function requireFields(...fields) {
  return (req, res, next) => {
    const missing = fields.filter((field) => {
      const value = req.body?.[field];

      return (
        value === undefined ||
        value === null ||
        (
          typeof value === "string" &&
          !value.trim()
        )
      );
    });

    if (missing.length) {
      return res.status(400).json({
        message: `Required fields: ${missing.join(", ")}`,
      });
    }

    next();
  };
}