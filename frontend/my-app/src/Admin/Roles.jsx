import React, { useState, useContext, useEffect } from "react";
import { AppContext } from "../Auth/AuthContext.jsx";
import { Link, useNavigate } from "react-router-dom";
import "../stylesheets/Users.css";

export default function Roles() {
  let { authenticated, roles, setRoles } = useContext(AppContext);
  const navigate = useNavigate();
  const [DBUpdated, setDBUpdated] = useState(false);
  const [role, setRole] = useState({ name: "" });

  useEffect(() => {
    fetch("api/roles", {
      method: "GET",
    })
      .then((response) => {
        return response.json();
      })
      .then((resp) => {
        if (resp.success === false) {
          navigate("/errorapi");
        } else {
          setRoles(resp);
          setDBUpdated(false);
        }
      })
      .catch((err) => {
        console.log(err.message);
        navigate("/errorapi");
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [DBUpdated]);

  // The following test isn't strictly needed since the API is protected.
  if (!authenticated) {
    document.location = "/signin";
    return <></>;
  }

  const deleteMe = (param) => {
    fetch(`api/roles/${param}`, {
      method: "DELETE",
      credentials: "same-origin",
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to delete role");
        }
        return response.json();
      })
      .then((resp) => {
        if (resp.success === false) {
          navigate("/errorapi");
        } else {
          setDBUpdated("changed");
        }
      })
      .catch((err) => {
        console.log(err);
        navigate("/errorapi");
      });
  };

  return (
    <div className="react-stuff users-component table-responsive">
      <h1>Roles</h1>

      <div className="table-header">
        <Link to="/admin/roles/new" state={{ is_new: true }}>
          <button className="btn btn-primary">Create Role</button>{" "}
        </Link>
      </div>

      <table className="table">
        <thead>
          <tr>
            <td>_id</td>
            <td>Role Name</td>
            <td>Edit</td>
            <td>Delete</td>
          </tr>
        </thead>

        <tbody>
          {roles.map((role) => (
            <tr key={role._id}>
              <td>{role._id}</td>
              <td>{role.name}</td>

              <td>
                <Link
                  to={`/admin/roles/${role._id}/edit`}
                  state={{ is_new: false }}
                >
                  <button className="btn btn-sm btn-outline-primary">
                    Edit
                  </button>
                </Link>
              </td>

              <td>
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => deleteMe(role._id)}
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
}
