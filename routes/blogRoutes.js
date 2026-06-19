import express from "express";
import {
    getAllBlogsPublic,
    getBlogBySlug,
    getAllBlogsAdmin,
    getBlogById,
    createBlog,
    updateBlog,
    updateBlogStatus,
    deleteBlog,
    uploadBlogImage,
    upload,
    reactToBlog,
} from "../controllers/blogController.js";
import authenticate from "../middleware/index.js";

const router = express.Router();

router.get("/blogs/public", getAllBlogsPublic);
router.get("/blogs/public/:slug", getBlogBySlug);

router.get("/blogs/admin", authenticate, getAllBlogsAdmin);
router.get("/blogs/:id", authenticate, getBlogById);
router.post("/blogs", authenticate, createBlog);
router.put("/blogs/:id", authenticate, updateBlog);
router.put("/blogs/:id/status", authenticate, updateBlogStatus);
router.delete("/blogs/:id", authenticate, deleteBlog);
router.post("/blogs/upload-image", authenticate, upload.single("image"), uploadBlogImage);
router.post("/blogs/public/:slug/react", reactToBlog);

export default router;
