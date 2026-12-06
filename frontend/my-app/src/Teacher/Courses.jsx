import { useState, useEffect, useContext } from "react";
import { AppContext } from "../Auth/AuthContext.jsx";
import "../stylesheets/Courses.css";
import { Link, useNavigate } from "react-router-dom";

const CourseList = () => {
  let { authenticated } = useContext(AppContext);
  const [courses, setCourses] = useState([]);
  const navigate = useNavigate();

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

  const deleteMe = (param) => {
    const url = `/api/courses/${param}`;

    fetch(url, {
      method: "DELETE",
      credentials: "same-origin",
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to delete course");
        }
        return response.json();
      })
      .then((resp) => {
        if (resp.success === false) {
          navigate("/errorapi");
        } else {
          setCourses((previousCourses) =>
            previousCourses.filter((course) => course._id !== param),
          );
        }
      })
      .catch((err) => {
        console.error(err);
        navigate("/errorapi");
      });
  };

  return (
    <div className="react-stuff users-component table-responsive">
      <div className="table-header1 text-start">
        <h1>Courses</h1>
      </div>

      <button className="btn btn-primary create-button">
        <Link to="/courses/create" state={{ is_new: true }}>
          Create Course
        </Link>
      </button>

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
                <Link
                  to={`/courses/${course._id}/edit`}
                  state={{ is_new: false }}
                >
                  Edit
                </Link>
              </td>
              <td>
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => deleteMe(course._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CourseList;
