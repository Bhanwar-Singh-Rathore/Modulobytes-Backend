import mongoose from "../db/index.js";

const { Schema, model } = mongoose;

const companyDetailsSchema = new Schema(
  {
    companyName: {
      type: String,
    },
    addressLine1: {
      type: String,
    },
    addressLine2: {
      type: String,
    },
    addressLine3: {
      type: String,
    },
    pinCode: {
      type: String,
    },
    state: {
      type: String,
    },
    district: {
      type: String,
    },
    phone: {
      type: String,
    },
    hrEmail: {
      type: String,
    },
    businessDay: {
      type: String,
    },
    businessHours: {
      type: String,
    },
    companyLat: {
      type: Number,
    },
    companyLng: {
      type: Number,
    },
    socialLinks: [
      {
        platform: { type: String },
        url: { type: String },
      },
    ],
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);
const CompanyDetail = model("CompanyDetail", companyDetailsSchema);

export default CompanyDetail;
