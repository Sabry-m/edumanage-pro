import {
  useEffect,
  useState,
} from "react";

import API
from "../../services/api";

import AdminLayout
from "../../layouts/AdminLayout";

function Timetable() {

  const [timetable, setTimetable]
    = useState([]);

  const fetchTimetable =
    async () => {

    try {

      const { data } =
        await API.get("/timetable");

      setTimetable(data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchTimetable();

  }, []);

  return (

    <AdminLayout>

      <h1 className="text-4xl font-bold mb-8">
        Timetable Management
      </h1>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

        <table className="w-full">

          <thead className="bg-slate-200">

            <tr>

              <th className="p-4 text-left">
                Subject
              </th>

              <th className="p-4 text-left">
                Teacher
              </th>

              <th className="p-4 text-left">
                Day
              </th>

              <th className="p-4 text-left">
                Time
              </th>

              <th className="p-4 text-left">
                Room
              </th>

            </tr>

          </thead>

          <tbody>

            {timetable.map((item) => (

              <tr
                key={item._id}
                className="border-b"
              >

                <td className="p-4">
                  {item.subject?.subjectName}
                </td>

                <td className="p-4">
                  {item.teacher?.name}
                </td>

                <td className="p-4">
                  {item.day}
                </td>

                <td className="p-4">
                  {item.startTime}
                  -
                  {item.endTime}
                </td>

                <td className="p-4">
                  {item.classRoom}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </AdminLayout>

  );

}

export default Timetable;