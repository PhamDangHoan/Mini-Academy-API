import express from "express";

import {
  getCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
} from "../controllers/course.controller.js";

import { validateCourse } from "../middleware/course.validation.js";

import { protect, authorize } from "../middleware/auth.middleware.js";

const router = express.Router();

// Route công khai cho người dùng xem khóa học
/*
    Public Routes
*/

/**
 * @swagger
 * /api/courses:
 *   get:
 *     summary: Lấy danh sách khóa học
 *     tags:
 *       - Courses
 *     responses:
 *       200:
 *         description: Danh sách khóa học
 */
router.get("/", getCourses);

router.get("/:id", getCourseById);

// Route chỉ dành cho admin để quản lý khóa học
/*
    Admin Routes
*/

/**
 * @swagger
 * /api/courses:
 *   post:
 *     summary: Tạo khóa học
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Courses
 *     responses:
 *       201:
 *         description: Course created
 */
router.post(
  "/",

  protect,

  authorize("admin"),

  validateCourse,

  createCourse,
);

router.put(
  "/:id",

  protect,

  authorize("admin"),

  validateCourse,

  updateCourse,
);

router.delete(
  "/:id",

  protect,

  authorize("admin"),

  deleteCourse,
);

export default router;
