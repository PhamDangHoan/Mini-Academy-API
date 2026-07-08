import express from "express";
import cors from "cors";
import swaggerUI from "swagger-ui-express";

import swaggerSpec from "./config/swagger.js";

import logger from "./middleware/logger.middleware.js";

import errorHandler from "./middleware/error.middleware.js";

import limiter from "./middleware/rateLimit.middleware.js";

import authRoutes from "./routes/auth.routes.js";

import uploadRoutes from "./routes/upload.routes.js";

import courseRoutes from "./routes/course.routes.js";

const app = express();

// Middleware chung cho toàn bộ ứng dụng
app.use(cors());
app.use(logger);
app.use(limiter);
app.use(express.json());

// Cho phép truy cập các file tĩnh như ảnh upload
app.use("/uploads", express.static("uploads"));

// Mount các route API
app.use("/api/auth", authRoutes);
app.use("/api/upload", uploadRoutes);

// Tài liệu API bằng Swagger
app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerSpec));

// Route kiểm tra server đang hoạt động
app.get("/", (req, res) => {
  res.send("Mini Academy API is running");
});

// Route quản lý khóa học
app.use("/api/courses", courseRoutes);

// Middleware xử lý lỗi phải đặt ở cuối cùng
app.use(errorHandler);

export default app;
