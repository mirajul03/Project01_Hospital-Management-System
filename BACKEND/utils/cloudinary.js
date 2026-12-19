import { promises as fs } from "node:fs";
import cloudinary from "../config/cloudinary.js";

export async function uploadToCloudinary(filePath, folder = "omnicare") {
  if (!filePath) throw new Error("No temporary image file was provided.");

  const configured = cloudinary.config();
  const missing = [];
  if (!configured.cloud_name) missing.push("CLOUDINARY_CLOUD_NAME");
  if (!configured.api_key) missing.push("CLOUDINARY_API_KEY");
  if (!configured.api_secret) missing.push("CLOUDINARY_API_SECRET");
  if (missing.length) {
    await fs.unlink(filePath).catch(() => {});
    throw new Error(`Cloudinary configuration is missing: ${missing.join(", ")}.`);
  }

  try {
    const result = await cloudinary.uploader.upload(filePath, {
      folder,
      resource_type: "image",
      secure: true,
    });
    if (!result?.secure_url || !result?.public_id) {
      throw new Error("Cloudinary did not return an image URL and public ID.");
    }
    return result;
  } catch (error) {
    console.error("Cloudinary upload failed:", error?.message || error, error?.http_code || "");
    throw new Error(`Cloudinary upload failed: ${error?.message || "Unknown upload error."}`, { cause: error });
  } finally {
    await fs.unlink(filePath).catch((error) => {
      if (error.code !== "ENOENT") console.warn("Could not remove temporary upload:", error.message);
    });
  }
}

export async function deleteFromCloudinary(publicId) {
  if (!publicId) return null;
  return cloudinary.uploader.destroy(publicId, { resource_type: "image" });
}

export default cloudinary;
