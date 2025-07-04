// src/db/mongoose.js
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const mongoURI = process.env.DATABASE_URL || 'mongodb://localhost:27017/your-db-name';

mongoose.connect(mongoURI, {
  useNewUrlParser: true,

})
  .then(() => console.log('✔️ MongoDB connected via Mongoose'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

export default mongoose;