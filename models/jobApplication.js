import mongoose from "../db/index.js";
const applicationSchema = new mongoose.Schema({
  job: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Job",
    required: true,
  },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phoneNo: { type: Number, required: true, unique: true },
  yearsofExperience: { type: String },
  coverLetter: { type: String },
  resumeLink: { type: String },
  resumeFile: {
    data: { type: Buffer },
    contentType: { type: String },
    fileName: { type: String },
  },
  message: { type: String },
  status: {
      type: String,
      enum: ["Pending", "Reviewed", "Interviewed", "Hired", "Rejected"],
      default: "Pending",
    },
  appliedAt: { type: Date, default: Date.now },
});

export default mongoose.model("Applications", applicationSchema);
