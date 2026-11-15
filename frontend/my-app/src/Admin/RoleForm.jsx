import React, { useContext, useState } from "react";
import { AppContext } from "../Auth/AuthContext.jsx";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

export default function RoleForm() {
  let { authenticated } = useContext(AppContext);
  const navigate = useNavigate();

  const { roleId } = useParams();
  const location = useLocation();
  const is_new = location.state?.is_new;
  const [role, setRole] = useState({ name: "" });

  const title = is_new ? "Create Role" : "Edit Role";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
    },
  });

  const onSubmit = (data) => {
    const payload = {
      name: data.name,
    };

    fetch(`api/roles${is_new ? "" : "/" + roleId}`, {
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
          navigate("/admin/roles");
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
          <label htmlFor="name">Name</label>
          <div className="control">
            <input
              type="text"
              {...register("name", { required: "Name is required" })}
            />
            {errors.name && <p className="help">{errors.name.message}</p>}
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
              onClick={() => navigate("/admin/roles")}
            >
              Cancel
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
