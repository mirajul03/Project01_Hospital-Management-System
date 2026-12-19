import mongoose from "mongoose";

const adminSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false },
  name: { type: String, default: "Omni Care Admin", trim: true },
}, { timestamps: true });

export default mongoose.models.Admin || mongoose.model("Admin", adminSchema);
