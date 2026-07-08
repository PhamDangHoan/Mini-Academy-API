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

app.use(cors());

app.use(logger);

app.use(limiter);
app.use(express.json());

app.use("/uploads", express.static("uploads"));

app.use("/api/auth", authRoutes);
app.use("/api/upload", uploadRoutes);

app.use(
  "/api-docs",

  swaggerUI.serve,

  swaggerUI.setup(swaggerSpec),
);

app.get("/", (req, res) => {
  res.send("Mini Academy API is running");
});

app.use("/api/courses", courseRoutes);

// Luôn đặt cuối
app.use(errorHandler);

export default app;
