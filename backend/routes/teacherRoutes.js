const express =
  require("express");

const router =
  express.Router();

const {

  getTeachers,
  createTeacher,
  deleteTeacher,

} = require(
  "../controllers/teacherController"
);

router.get(
  "/",
  getTeachers
);

router.post(
  "/",
  createTeacher
);

router.delete(
  "/:id",
  deleteTeacher
);

module.exports = router;