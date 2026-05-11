import { useEffect, useState }
from "react";

import API from "../../services/api";

import AdminLayout
from "../../layouts/AdminLayout";

function Students() {

  const [students, setStudents]
    = useState([]);

  const fetchStudents =
    async () => {

    try {

      const { data } =
        await API.get("/students");

      setStudents(data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchStudents();

  }, []);

  const deleteStudent =
    async (id) => {

    try {

      await API.delete(
        `/students/${id}`
      );

      fetchStudents();

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <AdminLayout>

      <h1 className="text-4xl font-bold mb-8">
        Students Management
      </h1>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

        <table className="w-full">

          <thead className="bg-slate-200">

            <tr>

              <th className="p-4 text-left">
                Student ID
              </th>

              <th className="p-4 text-left">
                Name
              </th>

              <th className="p-4 text-left">
                Email
              </th>

              <th className="p-4 text-left">
                Attendance
              </th>

              <th className="p-4 text-left">
                Pending Fees
              </th>

              <th className="p-4 text-left">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {students.map((student) => (

              <tr
                key={student._id}
                className="border-b"
              >

                <td className="p-4">
                  {student.studentId}
                </td>

                <td className="p-4">
                  {student.name}
                </td>

                <td className="p-4">
                  {student.email}
                </td>

                <td className="p-4">
                  {student.attendance}%
                </td>

                <td className="p-4 text-red-500">
                  Rs.{student.pendingFees}
                </td>

                <td className="p-4">

                  <button
                    onClick={() =>
                      deleteStudent(
                        student._id
                      )
                    }
                    className="bg-red-500 text-white px-4 py-2 rounded-lg"
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </AdminLayout>

  );

}

export default Students;