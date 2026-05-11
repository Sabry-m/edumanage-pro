const Attendance =
  require("../models/Attendance");

/* =========================
   GET ATTENDANCE
========================= */

exports.getAttendance =
  async (req, res) => {

  try {

    const attendance =
      await Attendance.find()

      .populate("student")

      .populate("subject")

      .populate("teacher");

    res.status(200).json(
      attendance
    );

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

/* =========================
   CREATE ATTENDANCE
========================= */

exports.createAttendance =
  async (req, res) => {

  try {

    const attendance =
      await Attendance.create(
        req.body
      );

    res.status(201).json(
      attendance
    );

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};