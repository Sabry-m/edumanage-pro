import StudentLayout from "../../layouts/StudentLayout";

function StudentDashboard() {

  return (

    <StudentLayout>

      <h1 className="text-4xl font-bold mb-8">
        Student Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-2xl shadow-lg">

          <h2 className="text-xl font-semibold">
            Subjects
          </h2>

          <p className="text-5xl font-bold mt-3 text-blue-600">
            6
          </p>

        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg">

          <h2 className="text-xl font-semibold">
            Attendance
          </h2>

          <p className="text-5xl font-bold mt-3 text-green-600">
            92%
          </p>

        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg">

          <h2 className="text-xl font-semibold">
            Pending Fees
          </h2>

          <p className="text-4xl font-bold mt-3 text-red-500">
            Rs.5000
          </p>

        </div>

      </div>

    </StudentLayout>

  );

}

export default StudentDashboard;