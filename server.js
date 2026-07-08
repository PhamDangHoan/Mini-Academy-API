import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./config/db.js";

// Load biến môi trường từ file .env
dotenv.config();

// Kết nối database trước khi khởi động server
await connectDB();

const PORT = process.env.PORT || 3000;

// Khởi động server và lắng nghe trên cổng đã cấu hình
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
