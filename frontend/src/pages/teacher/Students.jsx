import TeacherLayout
from "../../layouts/TeacherLayout";

function Students() {

  return (

    <TeacherLayout>

      <h1 className="text-4xl font-bold mb-8">

        My Students

      </h1>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

        <table className="w-full">

          <thead className="bg-slate-200">

            <tr>

              <th className="p-4 text-left">
                Student Name
              </th>

              <th className="p-4 text-left">
                Email
              </th>

              <th className="p-4 text-left">
                Course
              </th>

            </tr>

          </thead>

          <tbody>

            <tr className="border-b">

              <td className="p-4">
                Sabry
              </td>

              <td className="p-4">
                sabry@gmail.com
              </td>

              <td className="p-4">
                Mathematics
              </td>

            </tr>

            <tr className="border-b">

              <td className="p-4">
                Almas
              </td>

              <td className="p-4">
                almas@gmail.com
              </td>

              <td className="p-4">
                Science
              </td>

            </tr>

          </tbody>

        </table>

      </div>

    </TeacherLayout>

  );

}

export default Students;