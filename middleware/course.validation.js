import { body, validationResult } from "express-validator";

// Kiểm tra dữ liệu đầu vào khi tạo hoặc cập nhật khóa học
export const validateCourse = [
  body("title").notEmpty().withMessage("Title is required"),

  body("description")
    .isLength({ min: 10 })
    .withMessage("Description must be at least 10 characters"),

  body("price")
    .isNumeric()
    .withMessage("Price must be a number")
    .custom((value) => value > 0)
    .withMessage("Price must be greater than 0"),

  body("instructor").notEmpty().withMessage("Instructor is required"),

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
