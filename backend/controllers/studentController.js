const Student =
  require("../models/Student");

/* =========================
   GET STUDENTS
========================= */

exports.getStudents =
  async (req, res) => {

  try {

    const students =
      await Student.find()
      .populate("subjects");

    res.status(200).json(
      students
    );

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

/* =========================
   DELETE STUDENT
========================= */

exports.deleteStudent =
  async (req, res) => {

  try {

    await Student.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({
      message:
        "Student Deleted",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

/* =========================
   ASSIGN SUBJECTS
========================= */

exports.assignSubjects =
  async (req, res) => {

  try {

    const {
      subjects
    } = req.body;

    const student =
      await Student.findByIdAndUpdate(

        req.params.id,

        {
          subjects,
        },

        {
          new: true,
        }

      );

    res.status(200).json(
      student
    );

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

