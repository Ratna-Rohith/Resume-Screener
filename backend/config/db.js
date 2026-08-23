import mongoose from 'mongoose';

let isConnected = false;

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI;
  
  if (!uri) {
    console.log('[Database] MONGODB_URI not provided. Operating in Demo/In-Memory Fallback Mode.');
    return false;
  }

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    isConnected = true;
    console.log(`[Database] MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.warn(`[Database] MongoDB Connection Error: ${error.message}. Switching to Demo/In-Memory Mode.`);
    isConnected = false;
    return false;
  }
};

export const getDBStatus = () => isConnected;
