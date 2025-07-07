import mongoose from "../db/index.js";

import { Schema, model, Types } from "mongoose";

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String },
  description: { type: String },
  User_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  location: { type: String },
  requirements: [{ type: String }],
  benefits: [{ type: String }],
  skills: [{ type: String }],
  salary: { type: String },
  status: { type: String, enum: ["active", "inactive"], default: "active" },
  type: {
    type: String,
    enum: ["Full-time", "Part-time", "Internship", "Remote", "Contract"],
    default: "Full-time",
  },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Job", jobSchema);
