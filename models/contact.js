import mongoose from "../db/index.js";

const contactSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true },
  phoneNo: { type: String },
  serviceType: { type: String },
  message: { type: String, required: true },
  compnayName: { type: String },
  createdAt: { type: Date, default: Date.now },
status: {
  type: String,
  enum: ['complete', 'incomplete'],
  default: 'incomplete'
}
});

export default mongoose.model("Contact", contactSchema);
