import cloudinary from "cloudinary";
import dotenv from "dotenv";
import cloudinaryStorage from "multer-storage-cloudinary";

dotenv.config();

const { v2: cloudinaryV2 } = cloudinary;

cloudinaryV2.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const blogStorage = cloudinaryStorage({
    cloudinary,
    folder: "modulobytes/blogs",
    allowedFormats: ["jpg", "jpeg", "png", "gif", "webp"],
    transformation: [{ width: 1000, crop: "limit" }],
});

export const resumeStorage = cloudinaryStorage({
    cloudinary,
    params: {
        folder: "modulobytes/applications",
        resource_type: "raw",
        allowed_formats: ["pdf", "doc", "docx"],
        use_filename: true,
    },
});

export default cloudinaryV2;
