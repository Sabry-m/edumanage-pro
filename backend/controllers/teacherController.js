const Teacher =
  require("../models/Teacher");

/* =========================
   GET TEACHERS
========================= */

exports.getTeachers =
  async (req, res) => {

  try {

    const teachers =
      await Teacher.find()
      .populate("subjects");

    res.status(200).json(
      teachers
    );

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

/* =========================
   CREATE TEACHER
========================= */

exports.createTeacher =
  async (req, res) => {

  try {

    const teacherCount =
      await Teacher.countDocuments();

    const generatedTeacherId =
      `TEA${1000 + teacherCount + 1}`;

    const teacher =
      await Teacher.create({

        teacherId:
          generatedTeacherId,

        ...req.body,

      });

    res.status(201).json(
      teacher
    );

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

/* =========================
   DELETE TEACHER
========================= */

exports.deleteTeacher =
  async (req, res) => {

  try {

    await Teacher.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({

      message:
        "Teacher Deleted",

    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};