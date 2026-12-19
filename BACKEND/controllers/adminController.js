import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";

export async function adminLogin(req, res) {
  try {
    const email = String(req.body?.email || "").trim().toLowerCase();
    const password = req.body?.password;
    if (!email || !password) return res.status(400).json({ success: false, message: "Email and password are required." });

    const admin = await Admin.findOne({ email }).select("+password");
    if (!admin || !(await bcrypt.compare(password, admin.password))) {
      return res.status(401).json({ success: false, message: "Email or password is incorrect." });
    }
    if (!process.env.JWT_SECRET) return res.status(500).json({ success: false, message: "Server authentication is not configured." });

    const token = jwt.sign({ id: admin._id.toString(), email: admin.email, role: "admin" }, process.env.JWT_SECRET, { expiresIn: "12h" });
    return res.json({ success: true, token, admin: { id: admin._id, email: admin.email, name: admin.name } });
  } catch (error) {
    console.error("adminLogin:", error);
    return res.status(500).json({ success: false, message: "Could not sign in." });
  }
}
