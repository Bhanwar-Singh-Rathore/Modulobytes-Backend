import mongoose from "mongoose";
import dotenv from "dotenv";
let envFile = ".env";
if (process.argv[2] === ":local") envFile = ".env.local";

dotenv.config({ path: envFile });

const mongoURI = process.env.DATABASE_URL || process.env.MONGO_URI;

mongoose
  .connect(mongoURI)
  .then(() => console.log(`✔️ MongoDB connected via Mongoose using ${envFile}`))
  .catch(err => console.error("❌ MongoDB connection error:", err));

export default mongoose;
