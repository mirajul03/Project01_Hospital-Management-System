import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";

export default async function adminAuth(req, res, next) {
  const token = req.headers.authorization?.match(/^Bearer\s+(.+)$/i)?.[1];
  if (!token) return res.status(401).json({ success: false, message: "Admin sign-in is required." });
  if (!process.env.JWT_SECRET) return res.status(500).json({ success: false, message: "Server authentication is not configured." });

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    if (payload.role !== "admin") return res.status(403).json({ success: false, message: "Admin access required." });
    const admin = await Admin.findById(payload.id).select("email name").lean();
    if (!admin) return res.status(401).json({ success: false, message: "Admin account not found." });
    req.admin = admin;
    next();
  } catch {
    return res.status(401).json({ success: false, message: "Admin token is invalid or expired. Please sign in again." });
  }
}
