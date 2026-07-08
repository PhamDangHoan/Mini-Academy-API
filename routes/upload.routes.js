import express from "express";

import upload from "../middleware/upload.middleware.js";

import { uploadImage } from "../controllers/upload.controller.js";

import { protect, authorize } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post(
  "/",

  protect,

  authorize("admin"),

  upload.single("thumbnail"),

  uploadImage,
);

export default router;
