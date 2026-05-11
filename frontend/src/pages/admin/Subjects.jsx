import { useEffect, useState } from "react";

import API from "../../services/api";

function Subjects() {

  const [subjects, setSubjects] =
    useState([]);

  /* =========================
     FETCH SUBJECTS
  ========================= */

  const fetchSubjects = async () => {

    try {

      const { data } =
        await API.get("/subjects");

      setSubjects(data);

    } catch (error) {

      console.log(error);

    }

  };

  /* =========================
     USE EFFECT
  ========================= */

 useEffect(() => {

  const loadSubjects = async () => {

    await fetchSubjects();

  };

  loadSubjects();

}, []);

  return (

    <div className="p-8">

      <h1 className="text-4xl font-bold mb-8">
        Subjects
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        {subjects.map((subject) => (

          <div
            key={subject._id}
            className="bg-white p-6 rounded-2xl shadow-lg"
          >

            <h2 className="text-2xl font-bold">
              {subject.subjectName}
            </h2>

            <p className="text-gray-500 mt-2">
              {subject.subjectCode}
            </p>

            <p className="text-green-600 font-bold mt-4">
              Rs. {subject.monthlyFee}
            </p>

          </div>

        ))}

      </div>

    </div>

  );

}

export default Subjects;