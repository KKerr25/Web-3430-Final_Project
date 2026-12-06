import { Course } from "../models/course.js";

// POST /api/courses
export const createCourseAPI = async (req, res, next) => {
  try {
    const { courseName, students } = req.body;

    const newCourse = await Course.create({
      courseName,
      teacher: req.user.id,
      students: students || [],
    });

    res.status(201).json({
      success: true,
      course: newCourse,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/courses (teacher’s courses)
export const allTeachersCoursesAPI = async (req, res, next) => {
  try {
    console.log("Logged-in user:", req.user);
    console.log("Logged-in user ID:", req.user.id);

    const courses = await Course.find({ teacher: req.user.id });

    console.log("Courses found:", courses);

    res.status(200).json(courses);
  } catch (error) {
    next(error);
  }
};

// PUT /api/courses/:id
export const updateCourseAPI = async (req, res, next) => {
  try {
    const { courseName, students } = req.body;

    const updatedCourse = await Course.findOneAndUpdate(
      {
        _id: req.params.id,
        teacher: req.user.id,
      },
      {
        courseName,
        students: students || [],
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!updatedCourse) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    res.status(200).json({
      success: true,
      course: updatedCourse,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/courses/:id
export const deleteCourseAPI = async (req, res, next) => {
  try {
    const deletedCourse = await Course.findOneAndDelete({
      _id: req.params.id,
      teacher: req.user.id,
    });

    if (!deletedCourse) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Course deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

export const getCourseAPI = async (req, res, next) => {
  try {
    const course = await Course.findOne({
      _id: req.params.id,
      teacher: req.user.id,
    });

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    res.status(200).json(course);
  } catch (error) {
    next(error);
  }
};
