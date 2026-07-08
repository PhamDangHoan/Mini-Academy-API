import Course from "../models/Course.js";
import APIFeatures from "../utils/apiFeatures.js";
import asyncHandler from "../utils/asyncHandler.js";

/**
 * @desc    Lấy danh sách khóa học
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
 * @desc    Lấy chi tiết khóa học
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
 * @desc    Tạo khóa học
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
 * @desc    Cập nhật khóa học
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
 * @desc    Xóa khóa học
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
