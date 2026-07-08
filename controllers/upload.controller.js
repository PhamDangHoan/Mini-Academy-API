// Xử lý upload ảnh và trả về đường dẫn file cho client
export const uploadImage = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,

      message: "Please upload an image",
    });
  }

  res.status(200).json({
    success: true,

    filename: req.file.filename,

    path: `/uploads/${req.file.filename}`,
  });
};
