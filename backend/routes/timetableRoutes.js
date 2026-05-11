const express =
  require("express");

const router =
  express.Router();

const {

  getTimetable,
  createTimetable,

} = require(
  "../controllers/timetableController"
);

router.get(
  "/",
  getTimetable
);

router.post(
  "/",
  createTimetable
);

module.exports = router;