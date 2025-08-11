import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();


const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL)
        console.log('Connection to MongoDB database successful...');
    } catch (error) {
        console.error('Database connection error:', error.message);
    }
}

export default connectDB;