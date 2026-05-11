import TeacherLayout
from "../../layouts/TeacherLayout";

function Attendance() {

  return (

    <TeacherLayout>

      <h1 className="text-4xl font-bold mb-8">

        Mark Attendance

      </h1>

      <div className="bg-white p-6 rounded-2xl shadow-lg">

        <table className="w-full">

          <thead>

            <tr className="border-b">

              <th className="p-4 text-left">
                Student
              </th>

              <th className="p-4 text-left">
                Status
              </th>

            </tr>

          </thead>

          <tbody>

            <tr>

              <td className="p-4">
                Sabry
              </td>

              <td className="p-4">

                <select className="border p-2 rounded-lg">

                  <option>
                    Present
                  </option>

                  <option>
                    Absent
                  </option>

                </select>

              </td>

            </tr>

          </tbody>

        </table>

      </div>

    </TeacherLayout>

  );

}

export default Attendance;