
import dotenv from "dotenv";
import mongoose from "mongoose";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "node:url";
import Service from "../models/Service.js";
import cloudinary from "../config/cloudinary.js";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(scriptDir, "../.env") });

const MONGO_URI =
    process.env.MONGODB_URI || process.env.MONGO_URI;
const serviceImagesDir = path.resolve(scriptDir, "../../FRONTEND/public/images/services");

function findServiceImage(fileName) {
    const extension = path.extname(fileName);
    const stem = path.basename(fileName, extension);
    const alternatives = [
        fileName,
        ...(extension ? [`${fileName}${extension}`] : []),
        ...[".jpg", ".jpeg", ".png", ".webp", ".avif"].map((ext) => `${stem}${ext}`),
    ];

    for (const candidate of new Set(alternatives)) {
        const imagePath = path.join(serviceImagesDir, candidate);
        if (fs.existsSync(imagePath)) return imagePath;
    }
    return null;
}

async function uploadServiceImages() {
    try {
        if (!MONGO_URI) {
            throw new Error("MongoDB URI missing in .env");
        }

        await mongoose.connect(MONGO_URI);
        console.log("Connected to:", mongoose.connection.name);

        // Find services that still have local image paths
        const services = await Service.find({
            imageUrl: { $regex: "^/images/services/" }
        });

        if (services.length === 0) {
            console.log("No local service images found.");
            return;
        }

        const uploadedImages = new Map();
        let missingImages = 0;

        for (const service of services) {
            const fileName = path.basename(service.imageUrl);

            // Reuse an image already uploaded during this run
            if (!uploadedImages.has(fileName)) {
                const imagePath = findServiceImage(fileName);

                if (!imagePath) {
                    missingImages += 1;
                    console.warn(`Image file not found for service "${service.name}": ${fileName}`);
                    continue;
                }

                let result;

                try {
                    console.log(`Uploading "${path.basename(imagePath)}" for "${service.name}"...`);
                    result = await cloudinary.uploader.upload(imagePath, {
                        folder: "omnicare/services",
                        public_id: path.parse(fileName).name,
                        overwrite: true,
                        resource_type: "image"
                    });
                } catch (error) {
                    console.error("\nCLOUDINARY UPLOAD ERROR");
                    console.error("Message:", error.message);
                    console.error("HTTP Code:", error.http_code);
                    const cloudinaryMessage = error.error?.message || error.response?.body?.error?.message;
                    if (cloudinaryMessage) console.error("Cloudinary message:", cloudinaryMessage);
                    const headers = error.http_headers || error.response?.headers;
                    const cloudinaryHeader = headers?.["x-cld-error"] || headers?.["X-Cld-Error"];
                    if (cloudinaryHeader) console.error("Cloudinary response:", cloudinaryHeader);
                    if (error.http_code === 403) {
                        console.error("Cloudinary denied this signed upload. Check upload restrictions for this product environment/account in the Cloudinary Console.");
                    }
                    throw error;
                }
        

                uploadedImages.set(fileName, {
                    url: result.secure_url,
                    publicId: result.public_id
                });

                console.log("Uploaded:", fileName);
            }

            const image = uploadedImages.get(fileName);

            if (image) {
                service.imageUrl = image.url;
                service.imagePublicId = image.publicId;

                await service.save();

                console.log("Updated database:", service.name);
            }
        }

        console.log("Service image upload completed!");
        if (missingImages > 0) {
            console.error(`${missingImages} local service image(s) could not be found.`);
            process.exitCode = 1;
        }

    } catch (error) {
        console.error("Upload failed:", error);
        process.exitCode = 1;
    } finally {
        if (mongoose.connection.readyState !== 0) await mongoose.disconnect();
    }
}

uploadServiceImages();
