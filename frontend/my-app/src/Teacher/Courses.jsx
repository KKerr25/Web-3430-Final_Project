import { useState, useEffect, useContext } from "react";
import { AppContext } from "../Auth/AuthContext.jsx";
import "../stylesheets/Users.css";
import { Link, useNavigate } from "react-router-dom";

const CourseList = () => {
  let { authenticated } = useContext(AppContext);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const getCourses = async () => {
      try {
        const response = await fetch("/api/courses");
        const data = await response.json();

        setCourses(data);
      } catch (error) {
        console.error("Error fetching courses:", error);
      }
    };

    if (authenticated) {
      getCourses();
    }
  }, [authenticated]);

  return (
    <div className="react-stuff users-component table-responsive">
      <div className="table-header1 text-start">
        <h1>Courses</h1>
      </div>

      <button className="btn btn-primary">Create Course</button>

      <table className="table">
        <thead>
          <tr>
            <td>_id</td>
            <td>Course Name</td>
          </tr>
        </thead>

        <tbody>
          {courses.map((course) => (
            <tr key={course._id}>
              <td>{course._id}</td>
              <td>{course.courseName}</td>
              <td>
                <Link>Edit</Link>
              </td>
              <td>
                <Link>Delete</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CourseList;
