import logger from "../config/logger.js";

const errorHandler = (err, req, res, next) => {
  logger.error(err.stack || err);
  console.error(err);

  let statusCode = err.statusCode || 500;

  let message = err.message;

  // Mongo duplicate key

  if (err.code === 11000) {
    statusCode = 400;

    message = "Email already exists";
  }

  // Invalid ObjectId

  if (err.name === "CastError") {
    statusCode = 404;

    message = "Resource not found";
  }

  // Validation Error

  if (err.name === "ValidationError") {
    statusCode = 400;

    message = Object.values(err.errors)

      .map((item) => item.message)

      .join(",");
  }

  res.status(statusCode).json({
    success: false,

    message,
  });
};

export default errorHandler;
