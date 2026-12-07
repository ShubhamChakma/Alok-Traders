import Admin from "../models/Admin.js";
import generateToken from "../utils/generateToken.js";

export async function login(req, res) {
  const { email, password } = req.body;

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    password.length > 256
  ) {
    return res.status(400).json({
      message: "Invalid login details",
    });
  }

  const admin = await Admin.findOne({
    email: email.trim().toLowerCase(),
    active: true,
  }).select("+password");

  if (
    !admin ||
    !(await admin.comparePassword(password))
  ) {
    return res.status(401).json({
      message: "Invalid email or password",
    });
  }

  res.set("Cache-Control", "no-store");

  res.json({
    success: true,

    token: generateToken(admin._id),

    admin: {
      id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
    },
  });
}

export async function getProfile(req, res) {
  res.json({
    success: true,
    admin: req.admin,
  });
}