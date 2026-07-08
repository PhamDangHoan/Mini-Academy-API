import { body, validationResult } from "express-validator";

/**
 * Kiểm tra dữ liệu đầu vào khi đăng ký tài khoản
 */
export const validateRegister = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")

    .isLength({ min: 3 })
    .withMessage("Name must contain at least 3 characters"),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")

    .isEmail()
    .withMessage("Invalid email"),

  body("password")
    .trim()
    .notEmpty()
    .withMessage("Password is required")

    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),

  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,

        errors: errors.array(),
      });
    }

    next();
  },
];

/**
 * Kiểm tra dữ liệu đầu vào khi đăng nhập
 */
export const validateLogin = [
  body("email").trim().isEmail().withMessage("Invalid email"),

  body("password").notEmpty().withMessage("Password is required"),

  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,

        errors: errors.array(),
      });
    }

    next();
  },
];
