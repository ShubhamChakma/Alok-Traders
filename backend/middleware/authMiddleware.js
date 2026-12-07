import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";

export default async function protect(req, res, next) {
  const authorization = req.headers.authorization || "";

  if (!authorization.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Authentication required",
    });
  }

  const token = authorization.slice(7);

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET,
      {
        algorithms: ["HS256"],
        issuer: "alok-traders",
        audience: "alok-traders-admin",
      }
    );

    const admin = await Admin.findById(decoded.sub);

    if (!admin || !admin.active || admin.role !== "admin") {
      return res.status(403).json({
        message: "Access denied",
      });
    }

    req.admin = admin;

    next();
  } catch {
    res.status(401).json({
      message: "Invalid or expired session",
    });
  }
}