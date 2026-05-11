import {
  useEffect,
  useState,
} from "react";

import API
from "../../services/api";

import AdminLayout
from "../../layouts/AdminLayout";

function Attendance() {

  const [attendance, setAttendance]
    = useState([]);

  const fetchAttendance =
    async () => {

    try {

      const { data } =
        await API.get("/attendance");

      setAttendance(data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchAttendance();

  }, []);

  return (

    <AdminLayout>

      <h1 className="text-4xl font-bold mb-8">
        Attendance Management
      </h1>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

        <table className="w-full">

          <thead className="bg-slate-200">

            <tr>

              <th className="p-4 text-left">
                Student
              </th>

              <th className="p-4 text-left">
                Subject
              </th>

              <th className="p-4 text-left">
                Teacher
              </th>

              <th className="p-4 text-left">
                Date
              </th>

              <th className="p-4 text-left">
                Status
              </th>

            </tr>

          </thead>

          <tbody>

            {attendance.map((item) => (

              <tr
                key={item._id}
                className="border-b"
              >

                <td className="p-4">
                  {item.student?.name}
                </td>

                <td className="p-4">
                  {item.subject?.subjectName}
                </td>

                <td className="p-4">
                  {item.teacher?.name}
                </td>

                <td className="p-4">

                  {
                    new Date(
                      item.date
                    ).toLocaleDateString()
                  }

                </td>

                <td
                  className={`p-4 font-bold ${
                    item.status === "Present"
                    ? "text-green-600"
                    : "text-red-500"
                  }`}
                >

                  {item.status}

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </AdminLayout>

  );

}

export default Attendance;