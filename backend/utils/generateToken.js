import jwt from "jsonwebtoken";

export default function generateToken(adminId) {
  return jwt.sign(
    {
      sub: String(adminId),
      role: "admin",
    },

    process.env.JWT_SECRET,

    {
      expiresIn: process.env.JWT_EXPIRES_IN || "2h",
      algorithm: "HS256",
      issuer: "alok-traders",
      audience: "alok-traders-admin",
    }
  );
}