const express =
  require("express");

const router =
  express.Router();

const {

  getStudents,
  deleteStudent,
  assignSubjects,

} = require(
  "../controllers/studentController"
);

router.get(
  "/",
  getStudents
);

router.delete(
  "/:id",
  deleteStudent
);

router.put(
  "/assign-subjects/:id",
  assignSubjects
);

module.exports = router;
