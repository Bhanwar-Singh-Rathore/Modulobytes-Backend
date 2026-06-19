import mongoose from "../db/index.js";
import { Schema, model, Types } from "mongoose";

const blogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    excerpt: {
        type: String,
        required: true,
        trim: true,
        minlength: 50,
        maxlength: 500
    },
    content: {
        type: String,
        required: true
    },
    author: {
        name: {
            type: String,
            required: true
        },
        avatar: {
            type: String
        },
        role: {
            type: String
        },
        followUrl: {
            type: String,
            trim: true
        }
    },
    reactions: {
        type: Number,
        default: 0
    },
    featuredImage: {
        url: {
            type: String
        },
        alt: {
            type: String
        }
    },
    category: {
        type: String,
        required: true,
        trim: true
    },
    tags: [{
        type: String,
        trim: true
    }],
    status: {
        type: String,
        enum: ['draft', 'review', 'published'],
        default: 'draft'
    },
    readTime: {
        type: Number,
        default: 5
    },
    views: {
        type: Number,
        default: 0
    },
    User_id: {
        type: String,
        required: true,
    },
    publishedAt: {
        type: Date
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});
blogSchema.pre('save', function (next) {
    this.updatedAt = Date.now();
    next();
});

blogSchema.pre('save', function (next) {
    if (this.content) {
        const wordCount = this.content.split(/\s+/).length;
        this.readTime = Math.ceil(wordCount / 200) || 1;
    }
    next();
});

blogSchema.pre('save', function (next) {
    if (this.isModified('status') && this.status === 'published' && !this.publishedAt) {
        this.publishedAt = Date.now();
    }
    next();
});

export default mongoose.model("Blog", blogSchema);
