import mongoose from 'mongoose';

const connectDB = async (): Promise<void> => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/vocabulary-quiz-app';
    
    await mongoose.connect(mongoURI);
        
    mongoose.connection.on('error', (error) => {
    });
    
    mongoose.connection.on('disconnected', () => {
    });
    
    mongoose.connection.on('reconnected', () => {
    });
    
  } catch (error) {
    process.exit(1);
  }
};

export default connectDB;
