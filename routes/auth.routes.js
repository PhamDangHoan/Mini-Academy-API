import express from "express";

import { register, login, getProfile } from "../controllers/auth.controller.js";

import { protect } from "../middleware/auth.middleware.js";

import {
  validateRegister,
  validateLogin,
} from "../middleware/auth.validation.js";

const router = express.Router();

// Route cho xác thực người dùng
/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Đăng ký tài khoản
 *     tags:
 *       - Authentication
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       201:
 *         description: Register thành công
 */
router.post(
  "/register",

  validateRegister,

  register,
);

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Đăng nhập
 *     tags:
 *       - Authentication
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login thành công
 */
router.post(
  "/login",

  validateLogin,

  login,
);

router.get(
  "/profile",

  protect,

  getProfile,
);

export default router;
