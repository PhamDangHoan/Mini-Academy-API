/**
 * Middleware bọc các hàm async
 * Tự động chuyển lỗi sang Error Middleware
 */
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

export default asyncHandler;
