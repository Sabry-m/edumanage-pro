import {
  useEffect,
  useState,
} from "react";

import TeacherLayout
from "../../layouts/TeacherLayout";

import API
from "../../services/api";

function TeacherDashboard() {

  /* =========================
     STATES
  ========================= */

  const [students,
    setStudents] = useState([]);

  const [subjects,
    setSubjects] = useState([]);

  const [attendance,
    setAttendance] = useState([]);

  const [assignments,
    setAssignments] = useState([]);

  /* =========================
     FETCH DATA
  ========================= */

  const fetchDashboardData =
    async () => {

    try {

      /* STUDENTS */

      const studentsRes =
        await API.get(
          "/students"
        );

      setStudents(
        studentsRes.data
      );

      /* SUBJECTS */

      const subjectsRes =
        await API.get(
          "/subjects"
        );

      setSubjects(
        subjectsRes.data
      );

      /* ATTENDANCE */

      const attendanceRes =
        await API.get(
          "/attendance"
        );

      setAttendance(
        attendanceRes.data
      );

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchDashboardData();

  }, []);

  return (

    <TeacherLayout>

      {/* PAGE TITLE */}

      <h1 className="text-4xl font-bold mb-8">

        Teacher Dashboard

      </h1>

      {/* DASHBOARD CARDS */}

      <div className="grid md:grid-cols-4 gap-6">

        {/* SUBJECTS */}

        <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all">

          <h2 className="text-xl font-semibold">

            Subjects

          </h2>

          <p className="text-5xl font-bold text-blue-600 mt-4">

            {subjects.length}

          </p>

        </div>

        {/* STUDENTS */}

        <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all">

          <h2 className="text-xl font-semibold">

            Students

          </h2>

          <p className="text-5xl font-bold text-green-600 mt-4">

            {students.length}

          </p>

        </div>

        {/* ATTENDANCE */}

        <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all">

          <h2 className="text-xl font-semibold">

            Attendance Records

          </h2>

          <p className="text-5xl font-bold text-purple-600 mt-4">

            {attendance.length}

          </p>

        </div>

        {/* ASSIGNMENTS */}

        <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all">

          <h2 className="text-xl font-semibold">

            Assignments

          </h2>

          <p className="text-5xl font-bold text-red-500 mt-4">

            {assignments.length}

          </p>

        </div>

      </div>

      {/* UPCOMING CLASSES */}

      <div className="bg-white mt-10 rounded-2xl shadow-lg p-6">

        <h2 className="text-2xl font-bold mb-6">

          Upcoming Classes

        </h2>

        <table className="w-full">

          <thead className="bg-slate-200">

            <tr>

              <th className="p-4 text-left">
                Subject
              </th>

              <th className="p-4 text-left">
                Day
              </th>

              <th className="p-4 text-left">
                Time
              </th>

            </tr>

          </thead>

          <tbody>

            <tr className="border-b">

              <td className="p-4">
                Mathematics
              </td>

              <td className="p-4">
                Monday
              </td>

              <td className="p-4">
                9.00 AM
              </td>

            </tr>

            <tr className="border-b">

              <td className="p-4">
                Science
              </td>

              <td className="p-4">
                Wednesday
              </td>

              <td className="p-4">
                11.00 AM
              </td>

            </tr>

          </tbody>

        </table>

      </div>

    </TeacherLayout>

  );

}

export default TeacherDashboard;