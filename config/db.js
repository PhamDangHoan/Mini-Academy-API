import mongoose from "mongoose";

const connectDB = async () => {
  try {
    // Nếu đã kết nối thì không kết nối lại
    if (mongoose.connection.readyState === 1) {
      return mongoose.connection;
    }

    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log("====================================");
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    console.log("====================================");

    return conn;
  } catch (error) {
    console.error("MongoDB Connection Failed");
    console.error(error);

    throw error;
  }
};

export default connectDB;
