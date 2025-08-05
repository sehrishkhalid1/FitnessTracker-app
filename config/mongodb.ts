import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const mongoURI = 'mongodb+srv://hassantariqconceptrecall:0t7zMNNZ7zy6vfEL@node-kafka.lo5p2.mongodb.net/?retryWrites=true&w=majority&appName=node-kafka';

const connectDB = async (): Promise<void> => {
  try {
    await mongoose.connect(mongoURI, {
      maxPoolSize: 10,
    });
    console.log(`MongoDB connected to ${mongoURI}`);
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  }
};

export default connectDB;
