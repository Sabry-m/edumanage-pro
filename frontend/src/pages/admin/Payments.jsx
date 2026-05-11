import AdminLayout
from "../../layouts/AdminLayout";

function Payments() {

  return (

    <AdminLayout>

      <h1 className="text-4xl font-bold mb-8">
        Payments Management
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-2xl shadow-lg">

          <h2 className="text-xl font-semibold">
            Total Revenue
          </h2>

          <p className="text-4xl font-bold text-green-600 mt-4">
            Rs.250,000
          </p>

        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg">

          <h2 className="text-xl font-semibold">
            Pending Payments
          </h2>

          <p className="text-4xl font-bold text-red-500 mt-4">
            Rs.45,000
          </p>

        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg">

          <h2 className="text-xl font-semibold">
            Paid Students
          </h2>

          <p className="text-4xl font-bold text-blue-600 mt-4">
            120
          </p>

        </div>

      </div>

      <div className="bg-white rounded-2xl shadow-lg mt-10 overflow-hidden">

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
                Amount
              </th>

              <th className="p-4 text-left">
                Status
              </th>

            </tr>

          </thead>

          <tbody>

            <tr className="border-b">

              <td className="p-4">
                Sabry
              </td>

              <td className="p-4">
                Mathematics
              </td>

              <td className="p-4">
                Rs.5000
              </td>

              <td className="p-4 text-green-600 font-bold">
                Paid
              </td>

            </tr>

            <tr className="border-b">

              <td className="p-4">
                Almas
              </td>

              <td className="p-4">
                Science
              </td>

              <td className="p-4">
                Rs.4500
              </td>

              <td className="p-4 text-red-500 font-bold">
                Pending
              </td>

            </tr>

          </tbody>

        </table>

      </div>

    </AdminLayout>

  );

}

export default Payments;