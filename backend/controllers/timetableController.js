const Timetable =
  require("../models/Timetable");

/* =========================
   GET TIMETABLE
========================= */

exports.getTimetable =
  async (req, res) => {

  try {

    const timetable =
      await Timetable.find()

      .populate("subject")

      .populate("teacher");

    res.status(200).json(
      timetable
    );

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

/* =========================
   CREATE TIMETABLE
========================= */

exports.createTimetable =
  async (req, res) => {

  try {

    const timetable =
      await Timetable.create(
        req.body
      );

    res.status(201).json(
      timetable
    );

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};