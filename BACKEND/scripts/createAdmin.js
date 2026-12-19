import "dotenv/config";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import Admin from "../models/Admin.js";

async function createOrUpdateAdmin() {
  const email = String(process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "";
  const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;
  if (!email || !password || !mongoUri) {
    throw new Error("Set ADMIN_EMAIL, ADMIN_PASSWORD, and MONGODB_URI in BACKEND/.env before running this script.");
  }
  if (password.length < 12) throw new Error("ADMIN_PASSWORD must be at least 12 characters long.");

  await mongoose.connect(mongoUri);
  const hashedPassword = await bcrypt.hash(password, 12);
  await Admin.findOneAndUpdate(
    { email },
    { $set: { email, password: hashedPassword, name: "Omni Care Admin" } },
    { upsert: true, returnDocument: "after", runValidators: true, setDefaultsOnInsert: true },
  );
  console.log(`Admin account is ready in database "${mongoose.connection.name}" for ${email}.`);
}

createOrUpdateAdmin()
  .catch((error) => {
    console.error("Could not create admin account:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    if (mongoose.connection.readyState !== 0) await mongoose.disconnect();
  });
