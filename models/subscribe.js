import mongoose from "../db/index.js";

const { Schema, model } = mongoose;

const subscribeSchema = new Schema({
  email: { type: String, required: true, unique: true },
  subscribeAt: { type: Date, default: Date.now },
  interest: [{ type: String }],
});

const SubscribeModel = model("Subscribe", subscribeSchema);

export default SubscribeModel;
