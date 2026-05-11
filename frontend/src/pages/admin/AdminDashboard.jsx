import AdminLayout from "../../layouts/AdminLayout";

import {
  FaUsers,
  FaMoneyBillWave,
  FaChalkboardTeacher,
  FaBookOpen,
} from "react-icons/fa";

function AdminDashboard() {

  return (
    <AdminLayout>

      <div>

        <h1 className="text-4xl font-bold mb-8">
          Dashboard Overview
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="bg-white p-6 rounded-2xl shadow-lg">

            <FaUsers className="text-5xl text-blue-500 mb-4" />

            <h2 className="text-3xl font-bold">
              500
            </h2>

            <p className="text-gray-500">
              Total Students
            </p>

          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg">

            <FaChalkboardTeacher className="text-5xl text-green-500 mb-4" />

            <h2 className="text-3xl font-bold">
              45
            </h2>

            <p className="text-gray-500">
              Teachers
            </p>

          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg">

            <FaMoneyBillWave className="text-5xl text-red-500 mb-4" />

            <h2 className="text-3xl font-bold">
              Rs. 850K
            </h2>

            <p className="text-gray-500">
              Income
            </p>

          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg">

            <FaBookOpen className="text-5xl text-purple-500 mb-4" />

            <h2 className="text-3xl font-bold">
              30
            </h2>

            <p className="text-gray-500">
              Subjects
            </p>

          </div>

        </div>

      </div>

    </AdminLayout>
  );
}

export default AdminDashboard;
