import dotenv from "dotenv";
import cloudinary from "../config/cloudinary.js";

dotenv.config();

try {
  const result = await cloudinary.api.resource(
    "omnicare/services/ct-scan",
    { resource_type: "image" }
  );

  console.log("Image found in Cloudinary!");
  console.log("Public ID:", result.public_id);
  console.log("Secure URL:", result.secure_url);
  console.log("Format:", result.format);
  console.log("Size:", result.bytes, "bytes");

} catch (error) {
  console.error("Image verification failed:", error.message);
}