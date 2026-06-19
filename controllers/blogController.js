import AuthId from "../middleware/AuhtId.js";
import Blog from "../models/blog.js";
import multer from "multer";
import { blogStorage } from "../utils/cloudinary.js";
import cloudinary from "../utils/cloudinary.js";

export const upload = multer({ storage: blogStorage });

export const getAllBlogsPublic = async (req, res) => {
    try {
        const { category, search, limit = 30, page = 1 } = req.query;
        const query = { status: "published" };

        if (category && category !== "All Posts") query.category = category;
        if (search) {
            query.$or = [
                { title: { $regex: search, $options: "i" } },
                { excerpt: { $regex: search, $options: "i" } },
                { tags: { $in: [new RegExp(search, "i")] } }
            ];
        }
        const skip = (parseInt(page) - 1) * parseInt(limit);
        const total = await Blog.countDocuments(query);

        const blogs = await Blog.find(query)
            .sort({ publishedAt: -1 })
            .skip(skip)
            .limit(parseInt(limit))
            .select("-content");

        res.status(200).json({
            success: true,
            count: blogs.length,
            total,
            page: parseInt(page),
            totalPages: Math.ceil(total / parseInt(limit)),
            data: blogs,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: "Failed to fetch public blogs" });
    }
};

export const getBlogBySlug = async (req, res) => {
    try {
        const blog = await Blog.findOne({ slug: req.params.slug, status: "published" });
        if (!blog) return res.status(404).json({ success: false, message: "Blog post not found" });
        blog.views += 1;
        await blog.save();
        res.status(200).json({ success: true, data: blog });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

export const getAllBlogsAdmin = async (req, res) => {
    try {
        const { status, category, search } = req.query;
        const query = {};
        if (status && status !== "all") {
            query.status = status;
        }
        if (category && category !== "All Posts") {
            query.category = category;
        }
        if (search) {
            query.$or = [
                { title: { $regex: search, $options: "i" } },
                { excerpt: { $regex: search, $options: "i" } },
                { "author.name": { $regex: search, $options: "i" } }
            ];
        }
        const blogs = await Blog.find(query).sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            count: blogs.length,
            data: blogs,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

export const getBlogById = async (req, res) => {
    try {
        const { id } = req.params;
        const blog = await Blog.findById(id);
        if (!blog) {
            return res.status(404).json({
                success: false,
                message: "Blog post not found",
            });
        }
        res.status(200).json({
            success: true,
            data: blog,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

export const createBlog = async (req, res) => {
    try {
        const blogData = req.body;
        if (!blogData.slug) {
            blogData.slug = blogData.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
        }

        if (await Blog.findOne({ slug: blogData.slug })) {
            return res.status(400).json({ success: false, message: "Slug already exists" });
        }

        const blog = await Blog.create({ ...blogData, User_id: await AuthId(req) });
        res.status(201).json({ success: true, data: blog });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message || "Failed to create blog post" });
    }
};

export const updateBlog = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedData = req.body;
        if (updatedData.slug) {
            const existingBlog = await Blog.findOne({
                slug: updatedData.slug,
                _id: { $ne: id }
            });
            if (existingBlog) {
                return res.status(400).json({
                    success: false,
                    message: "A blog with this slug already exists.",
                });
            }
        }
        const updatedBlog = await Blog.findByIdAndUpdate(
            id,
            { ...updatedData, updatedAt: Date.now() },
            {
                new: true,
                runValidators: true,
            }
        );
        if (!updatedBlog) {
            return res.status(404).json({
                success: false,
                message: "Blog not found",
            });
        }
        res.status(200).json({
            success: true,
            data: updatedBlog,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || "Failed to update blog post"
        });
    }
};

export const updateBlogStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!["draft", "review", "published"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status. Must be 'draft', 'review', or 'published'",
            });
        }
        const updateData = { status, updatedAt: Date.now() };
        if (status === "published") {
            const blog = await Blog.findById(id);
            if (blog && !blog.publishedAt) {
                updateData.publishedAt = Date.now();
            }
        }
        const updatedBlog = await Blog.findByIdAndUpdate(
            id,
            updateData,
            { new: true }
        );

        if (!updatedBlog) {
            return res.status(404).json({
                success: false,
                message: "Blog not found",
            });
        }
        res.status(200).json({
            success: true,
            data: updatedBlog,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: "Failed to update blog status" });
    }
};

export const deleteBlog = async (req, res) => {
    try {
        const { id } = req.params;
        const blog = await Blog.findByIdAndDelete(id);
        if (!blog) {
            return res.status(404).json({
                success: false,
                message: "Blog not found",
            });
        }
        // Delete image from Cloudinary if it exists usage url
        if (blog.featuredImage?.url && blog.featuredImage.url.includes("cloudinary")) {
            const publicId = blog.featuredImage.url.split('/').pop().split('.')[0];
            await cloudinary.uploader.destroy(`modulobytes/blogs/${publicId}`);
        }

        res.status(200).json({
            success: true,
            message: "Blog deleted successfully",
        });
    } catch (error) {
        res.status(500).json({ success: false, message: "Failed to delete blog post" });
    }
};
export const uploadBlogImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "No image file uploaded",
            });
        }
        const imageUrl =
            req.file.path ||
            req.file.secure_url ||
            req.file.url;
        if (!imageUrl) {
            return res.status(500).json({
                success: false,
                message: "Upload succeeded but no image URL was returned",
            });
        }

        res.status(200).json({
            success: true,
            url: imageUrl,
            message: "Image uploaded successfully",
        });
    } catch (error) {
        console.error("Upload error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to upload image"
        });
    }
};

export const reactToBlog = async (req, res) => {
    try {
        const { slug } = req.params;

        const blog = await Blog.findOneAndUpdate(
            { slug, status: "published" },
            { $inc: { reactions: 1 } },
            { new: true }
        );

        if (!blog) {
            return res.status(404).json({
                success: false,
                message: "Blog post not found",
            });
        }

        res.status(200).json({
            success: true,
            reactions: blog.reactions,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error" });
    }
};
