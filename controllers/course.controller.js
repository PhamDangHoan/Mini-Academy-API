import Course from "../models/Course.js";
import APIFeatures from "../utils/apiFeatures.js";
import asyncHandler from "../utils/asyncHandler.js";

/**
 * Lấy danh sách khóa học, hỗ trợ tìm kiếm, lọc, sắp xếp và phân trang
 * @route   GET /api/courses
 */
export const getCourses = asyncHandler(async (req, res) => {
  const api = new APIFeatures(Course, req.query)
    .search()
    .filter()
    .sort()
    .paginate();

  const result = await api.execute();

  res.json({
    success: true,

    total: result.total,

    page: result.page,

    limit: result.limit,

    totalPages: result.totalPages,

    hasNextPage: result.hasNextPage,

    hasPrevPage: result.hasPrevPage,

    count: result.data.length,

    data: result.data,
  });
});

/**
 * Lấy thông tin chi tiết của một khóa học theo ID
 * @route   GET /api/courses/:id
 */
export const getCourseById = async (req, res, next) => {
  const course = await Course.findById(req.params.id);

  if (!course) {
    return res.status(404).json({
      success: false,

      message: "Course not found",
    });
  }

  res.json({
    success: true,

    data: course,
  });
};

/**
 * Tạo mới một khóa học
 * @route   POST /api/courses
 */
export const createCourse = asyncHandler(async (req, res) => {
  const course = await Course.create(req.body);

  res.status(201).json({
    success: true,

    data: course,
  });
});

/**
 * Cập nhật thông tin khóa học đã tồn tại
 * @route   PUT /api/courses/:id
 */
export const updateCourse = asyncHandler(async (req, res) => {
  const course = await Course.findByIdAndUpdate(
    req.params.id,

    req.body,

    {
      new: true,

      runValidators: true,
    },
  );

  if (!course) {
    return res.status(404).json({
      success: false,

      message: "Course not found",
    });
  }

  res.json({
    success: true,

    data: course,
  });
});

/**
 * Xóa một khóa học khỏi hệ thống
 * @route   DELETE /api/courses/:id
 */
export const deleteCourse = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id);

  if (!course) {
    return res.status(404).json({
      success: false,

      message: "Course not found",
    });
  }

  await course.deleteOne();

  res.json({
    success: true,

    message: "Course deleted",
  });
});
