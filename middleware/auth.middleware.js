import jwt from "jsonwebtoken";

import User from "../models/User.js";

/**
 * Middleware kiểm tra người dùng đã đăng nhập thông qua JWT
 */
export const protect = async (req, res, next) => {
  try {
    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,

        message: "Not authorized",
      });
    }

    const decoded = jwt.verify(
      token,

      process.env.JWT_SECRET,
    );

    req.user = await User.findById(decoded.id);

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,

      message: "Invalid Token",
    });
  }
};

/**
 * Middleware kiểm tra vai trò người dùng có được phép truy cập hay không
 */
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,

        message: "Permission denied",
      });
    }

    next();
  };
};
