
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const mongoURI = process.env.DATABASE_URL ;

mongoose.connect(mongoURI, {
  useNewUrlParser: true,

})
  .then(() => console.log('✔️ MongoDB connected via Mongoose'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

export default mongoose;