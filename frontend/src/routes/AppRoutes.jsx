import { Routes, Route }
from "react-router-dom";

/* AUTH */

import Login
from "../pages/auth/Login";

import Register
from "../pages/auth/Register";

import TeacherDashboard
from "../pages/teacher/TeacherDashboard";
import Assignments
from "../pages/teacher/Assignments";

import Classes
from "../pages/teacher/Classes";

import Students
from "../pages/teacher/Students";

/* ADMIN */

import AdminDashboard
from "../pages/admin/AdminDashboard";


import Teachers
from "../pages/admin/Teachers";

import Subjects
from "../pages/admin/Subjects";

import Timetable
from "../pages/admin/Timetable";

import Attendance
from "../pages/admin/Attendance";

import Payments
from "../pages/admin/Payments";

/* STUDENT */

import StudentDashboard
from "../pages/student/StudentDashboard";

function AppRoutes() {

  return (

    <Routes>

      {/* AUTH */}

      <Route
        path="/"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      {/* STUDENT */}

      <Route
        path="/student/dashboard"
        element={<StudentDashboard />}
      />

      {/* ADMIN */}

      <Route
        path="/admin/dashboard"
        element={<AdminDashboard />}
      />

      <Route
        path="/admin/students"
        element={<Students />}
      />

      <Route
        path="/admin/teachers"
        element={<Teachers />}
      />

      <Route
        path="/admin/subjects"
        element={<Subjects />}
      />

      <Route
        path="/admin/timetable"
        element={<Timetable />}
      />

      <Route
        path="/admin/attendance"
        element={<Attendance />}
      />

      <Route
        path="/admin/payments"
        element={<Payments />}
      />



<Route
  path="/teacher/dashboard"
  element={<TeacherDashboard />}
/>

<Route
  path="/teacher/classes"
  element={<Classes />}
/>

<Route
  path="/teacher/students"
  element={<Students />}
/>

<Route
  path="/teacher/assignments"
  element={<Assignments />}
/>

<Route
  path="/teacher/attendance"
  element={<Attendance />}
/>
    </Routes>

  );

}

export default AppRoutes;
