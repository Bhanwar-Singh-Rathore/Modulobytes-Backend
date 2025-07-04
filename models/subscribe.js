import mongoose from "../db/index.js";

const { Schema, model } = mongoose;

const subscribeSchema = new Schema({
  email: { type: String, required: true },
  subscribeAt: { type: Date, default: Date.now },
});

const SubscribeModel = model("Subscribe", subscribeSchema);


export default SubscribeModel;
