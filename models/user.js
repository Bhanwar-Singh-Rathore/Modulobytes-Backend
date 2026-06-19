import mongoose from "../db/index.js";

const { Schema, model } = mongoose;

const UserSchema = new Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    match: [/.+@.+\..+/, "Please enter a valid email address"],
  },
  password: { type: String, required: true },
  role: {
    type: String,
    enum: ["Admin"],
    default: "Admin",
  },
  name: { type: String },
});

const User = model("Users", UserSchema);

export default User;
