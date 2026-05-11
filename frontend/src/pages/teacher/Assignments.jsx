import TeacherLayout
from "../../layouts/TeacherLayout";

function Assignments() {

  return (

    <TeacherLayout>

      <h1 className="text-4xl font-bold mb-8">

        Assignments

      </h1>

      <div className="bg-white p-6 rounded-2xl shadow-lg">

        <input
          type="text"
          placeholder="Assignment Title"
          className="w-full border p-4 rounded-xl mb-4"
        />

        <textarea
          placeholder="Description"
          className="w-full border p-4 rounded-xl mb-4"
        />

        <button
          className="bg-slate-900 text-white px-6 py-3 rounded-xl"
        >

          Create Assignment

        </button>

      </div>

    </TeacherLayout>

  );

}

export default Assignments;