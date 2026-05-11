import {

  FaUsers,
  FaBook,
  FaMoneyBill,
  FaClipboardCheck,
  FaCalendarAlt,

} from "react-icons/fa";

import {
  Link,
} from "react-router-dom";

function Sidebar() {

  return (

    <div className="w-72 bg-slate-900 text-white min-h-screen p-6">

      <h1 className="text-4xl font-bold mb-10">

        EduManage

      </h1>

      <ul className="space-y-6">

        {/* DASHBOARD */}

        <Link to="/teacher/dashboard">

          <li className="flex items-center gap-3 cursor-pointer hover:text-blue-400">

            <FaUsers />

            Dashboard

          </li>

        </Link>

        {/* STUDENTS */}

        <Link to="/teacher/students">

          <li className="flex items-center gap-3 cursor-pointer hover:text-blue-400">

            <FaUsers />

            Students

          </li>

        </Link>

        {/* CLASSES */}

        <Link to="/teacher/classes">

          <li className="flex items-center gap-3 cursor-pointer hover:text-blue-400">

            <FaBook />

            Classes

          </li>

        </Link>

        {/* ASSIGNMENTS */}

        <Link to="/teacher/assignments">

          <li className="flex items-center gap-3 cursor-pointer hover:text-blue-400">

            <FaMoneyBill />

            Assignments

          </li>

        </Link>

        {/* ATTENDANCE */}

        <Link to="/teacher/attendance">

          <li className="flex items-center gap-3 cursor-pointer hover:text-blue-400">

            <FaClipboardCheck />

            Attendance

          </li>

        </Link>

      </ul>

    </div>

  );

}

export default Sidebar;