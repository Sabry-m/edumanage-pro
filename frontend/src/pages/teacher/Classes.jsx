import TeacherLayout
from "../../layouts/TeacherLayout";

function Classes() {

  return (

    <TeacherLayout>

      <h1 className="text-4xl font-bold mb-8">

        My Classes

      </h1>

      <div className="bg-white rounded-2xl shadow-lg p-6">

        <table className="w-full">

          <thead>

            <tr className="border-b">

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

            <tr>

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

          </tbody>

        </table>

      </div>

    </TeacherLayout>

  );

}

export default Classes;