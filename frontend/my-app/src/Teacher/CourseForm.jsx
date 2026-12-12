import React, { useContext, useState, useEffect } from "react";
import { AppContext } from "../Auth/AuthContext.jsx";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

export default function CourseForm() {
  const { authenticated } = useContext(AppContext);
  const navigate = useNavigate();

  const { courseId } = useParams();
  const location = useLocation();
  const is_new = location.state?.is_new;

  const [students, setStudents] = useState([]);
  const [selectedStudents, setSelectedStudents] = useState([]);

  const title = is_new ? "Create Course" : "Edit Course";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: { name: "" },
  });

  useEffect(() => {
    const getCourse = async () => {
      try {
        const response = await fetch(`/api/courses/${courseId}`, {
          credentials: "same-origin",
        });

        if (!response.ok) {
          throw new Error("Failed to fetch course");
        }

        const course = await response.json();

        reset({
          name: course.courseName,
        });

        setSelectedStudents(
          (course.students || []).map((student) =>
            typeof student === "string" ? student : student._id,
          ),
        );
      } catch (error) {
        console.error("Error fetching course:", error);
      }
    };

    if (authenticated && !is_new && courseId) {
      getCourse();
    }
  }, [authenticated, is_new, courseId, reset]);

  // Fetch students when the component loads
  useEffect(() => {
    console.log("CourseForm mounted");
    console.log("Authenticated:", authenticated);

    const getStudents = async () => {
      console.log("Fetching students...");

      try {
        const response = await fetch("/api/students", {
          credentials: "same-origin",
        });

        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();

        console.log("Students returned:", data);

        setStudents(data);
      } catch (error) {
        console.error("Error fetching students:", error);
      }
    };

    if (authenticated) {
      getStudents();
    }
  }, [authenticated]);

  // Submit course
  const onSubmit = (data) => {
    const payload = {
      courseName: data.name,
      students: selectedStudents,
    };

    fetch(`/api/courses${is_new ? "" : "/" + courseId}`, {
      method: is_new ? "POST" : "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify(payload),
    })
      .then((response) => response.json())
      .then((resp) => {
        if (resp.success === false) {
          navigate("/errorapi");
        } else {
          navigate("/courses");
        }
      })
      .catch((err) => {
        console.log(err);
        navigate("/errorapi");
      });
  };

  if (!authenticated) {
    document.location = "/signin";
    return <></>;
  }

  return (
    <div className="react-stuff form">
      <form onSubmit={handleSubmit(onSubmit)}>
        <h1>{title}</h1>

        <div className="field">
          <label htmlFor="name">Course Name</label>
          <div className="control">
            <input
              type="text"
              id="name"
              {...register("name", {
                required: "Name is required",
              })}
            />
            {errors.name && <p className="help">{errors.name.message}</p>}
          </div>
        </div>

        <div className="field">
          <label htmlFor="students">Enrolled Students</label>
          <div className="control">
            <select
              id="students"
              multiple
              value={selectedStudents}
              onChange={(e) =>
                setSelectedStudents(
                  Array.from(
                    e.target.selectedOptions,
                    (option) => option.value,
                  ),
                )
              }
            >
              {students.map((student) => (
                <option key={student._id} value={student._id}>
                  {student.firstName} {student.lastName}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="field">
          <div className="control">
            <button className="btn btn-primary" type="submit">
              Submit
            </button>

            <button
              className="btn btn-primary"
              type="button"
              onClick={() => navigate("/courses")}
            >
              Cancel
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
