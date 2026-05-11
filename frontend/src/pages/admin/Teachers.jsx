import {
  useEffect,
  useState,
} from "react";

import API
from "../../services/api";

import AdminLayout
from "../../layouts/AdminLayout";

function Teachers() {

  const [teachers, setTeachers]
    = useState([]);

  const fetchTeachers =
    async () => {

    try {

      const { data } =
        await API.get("/teachers");

      setTeachers(data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchTeachers();

  }, []);

  return (

    <AdminLayout>

      <h1 className="text-4xl font-bold mb-8">
        Teachers Management
      </h1>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

        <table className="w-full">

          <thead className="bg-slate-200">

            <tr>

              <th className="p-4 text-left">
                Teacher ID
              </th>

              <th className="p-4 text-left">
                Name
              </th>

              <th className="p-4 text-left">
                Email
              </th>

              <th className="p-4 text-left">
                Salary
              </th>

            </tr>

          </thead>

          <tbody>

            {teachers.map((teacher) => (

              <tr
                key={teacher._id}
                className="border-b"
              >

                <td className="p-4">
                  {teacher.teacherId}
                </td>

                <td className="p-4">
                  {teacher.name}
                </td>

                <td className="p-4">
                  {teacher.email}
                </td>

                <td className="p-4">
                  Rs.{teacher.salary}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </AdminLayout>

  );

}

export default Teachers;