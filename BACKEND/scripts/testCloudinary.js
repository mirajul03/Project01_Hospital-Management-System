import dotenv from "dotenv";
import cloudinary from "../config/cloudinary.js";

dotenv.config();

try {
  const result = await cloudinary.api.ping();
  console.log("Cloudinary connected successfully!");
  console.log(result);
} catch (error) {
  console.error("Cloudinary connection failed:", error.message);
}