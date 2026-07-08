import multer from "multer";
import path from "path";
import fs from "fs";

// Tạo thư mục uploads nếu chưa tồn tại để lưu ảnh tải lên
if (!fs.existsSync("uploads")) {
  fs.mkdirSync("uploads");
}

// Cấu hình nơi lưu file và tên file khi upload
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, "uploads/");
  },

  filename(req, file, cb) {
    const ext = path.extname(file.originalname);

    cb(null, Date.now() + ext);
  },
});

// Chỉ cho phép upload các file ảnh
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image")) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed"));
  }
};

const upload = multer({
  storage,

  fileFilter,

  limits: {
    fileSize: 2 * 1024 * 1024,
  },
});

export default upload;
