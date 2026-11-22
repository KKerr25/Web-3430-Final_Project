import { Course } from "../models/course.js";

// POST /api/courses
export const createCourseAPI = async (req, res, next) => {
  //555Code needed here */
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
  //555code needed here */
};

// DELETE /api/courses/:id
export const deleteCourseAPI = async (req, res, next) => {
  //555Code needed here */
};
