import React, { useState, createContext, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { BrowserRouter as Router } from "react-router-dom";
import Admin from "./Admin.jsx";
import DashCards from "./DashCards.jsx";
import Users from "./Admin/Users.jsx";
import Dev from "./Dev.jsx";
import UserForm from "./Admin/UserForm.jsx";
//333 Role related components needed here
import Roles from "./Admin/Roles.jsx";
import RoleForm from "./Admin/RoleForm.jsx";
import Teacher from "./Teacher.jsx";

import CourseList from "./Teacher/Courses.jsx";
//444 Course related component needed here

//555 Course related component needed here */
import Other from "./Other.jsx";
import Nav from "./components/Nav.jsx";
import ErrorAPI from "./ErrorAPI.jsx";

//666 CourseForm related component needed here
import SignInForm from "./Auth/SignInForm.jsx";
import SignOutForm from "./Auth/SignOut.jsx";
import SignUpForm from "./Auth/SignUpForm.jsx";
import Home from "./components/home.jsx";
import CourseForm from "./Teacher/CourseForm.jsx";

//import SignUpForm from "./Auth/SignUpForm.jsx";
import { ToastContainer } from "react-toastify";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";
import { AppContext } from "./Auth/AuthContext.jsx";

export default function App() {
  // authenticated helps to determine what elements like "Log Out" or "Dashboard" to show in Nav.js
  let [authenticated, setAuthenticated] = useState(false);
  // this contains the logged in user's profile info (like firstname, lastname and their roles/role names)
  // used to display user info in nav, the roles info determines what tools to display in the dashboard
  let [profile, setProfile] = useState([]);
  // users is the list of all users in the DB
  let [users, setUsers] = useState([]);
  // roles is the list of all available roles in the DB (not the logged in user's roles which are in profile)
  let [roles, setRoles] = useState([]);
  // courses is the list of courses that belong to the logged in teacher
  // users who have the role student
  let [students, setStudents] = useState([]);

  function hasRole(role) {
    let roleFound = false;
    if (profile.roles) {
      profile.roles.forEach((element) => {
        if (element === role) {
          roleFound = true;
        }
      });
    }

    return roleFound;
  }

  const { roleId } = useParams();
  return (
    <AppContext.Provider
      value={{
        authenticated,
        setAuthenticated,
        users,
        setUsers,
        roles,
        setRoles,
        hasRole,
        profile,
        setProfile,
        students,
        setStudents,
      }}
    >
      <div className="react-stuff">
        <ToastContainer />
        <Router>
          <Routes>
            <Route path="/" element={<Nav />}>
              <Route index element={<Home />} />
              <Route path="/signin" element={<SignInForm />} />
              <Route path="/signout" element={<SignOutForm />} />
              <Route path="/signup" element={<SignUpForm />} />

              <Route path="errorapi" element={<ErrorAPI />}></Route>
              <Route path="dashboard" element={<DashCards />}></Route>
              <Route path="/admin" element={<Admin />}>
                <Route path="users" element={<Users />}></Route>
                <Route path="users/new" element={<UserForm />} />
                <Route path="users/:uid/edit" element={<UserForm />} />
                <Route path="roles" element={<Roles />} />
                <Route path="roles/new" element={<RoleForm />} />
                <Route
                  path="/admin/roles/:roleId/edit"
                  element={<RoleForm />}
                />
              </Route>

              <Route path="/courses" element={<CourseList />} />
              <Route path="/courses/create" element={<CourseForm />} />
              <Route path="/courses/:courseId/edit" element={<CourseForm />} />

              {/* //555 Routing for courseform neede here */}

              <Route path="/other" element={<Other />}></Route>
            </Route>
          </Routes>
        </Router>
      </div>
    </AppContext.Provider>
  );
}
