import mongoose from "mongoose";

// Schema lưu thông tin khóa học trong MongoDB
const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Course title is required"],
      trim: true,
      minlength: 3,
      maxlength: 100,
    },

    description: {
      type: String,
      required: [true, "Description is required"],
      minlength: 10,
    },

    price: {
      type: Number,
      required: [true, "Price is required"],
      min: 0,
    },

    instructor: {
      type: String,
      required: [true, "Instructor is required"],
      trim: true,
    },

    thumbnail: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

const Course = mongoose.model("Course", courseSchema);

export default Course;
