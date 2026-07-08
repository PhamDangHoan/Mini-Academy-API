import mongoose from "mongoose";

// Hàm kết nối tới MongoDB cho toàn bộ ứng dụng
const connectDB = async () => {
  try {
    // Nếu đã kết nối rồi thì bỏ qua bước kết nối lại
    if (mongoose.connection.readyState === 1) {
      return mongoose.connection;
    }

    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log("====================================");
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    console.log("====================================");

    return conn;
  } catch (error) {
    // Nếu kết nối thất bại, in lỗi và ném exception để xử lý ở tầng trên
    console.error("MongoDB Connection Failed");
    console.error(error);

    throw error;
  }
};

export default connectDB;
