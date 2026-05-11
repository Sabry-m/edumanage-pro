const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const authRoutes = require("./routes/authRoutes");
const app = express();

const subjectRoutes =
  require("./routes/subjectRoutes");
  const studentRoutes =
  require("./routes/studentRoutes");
  const teacherRoutes =
  require("./routes/teacherRoutes");
 const timetableRoutes =
  require("./routes/timetableRoutes");
  const attendanceRoutes =
  require("./routes/attendanceRoutes");
/* =========================
   Middleware
========================= */

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/students",studentRoutes);
app.use("/api/subjects",subjectRoutes);
app.use(
  "/api/teachers",
  teacherRoutes
);
app.use(
  "/api/timetable",
  timetableRoutes
);

app.use("/api/students", studentRoutes);

app.use("/api/subjects", subjectRoutes);

app.use("/api/attendance", attendanceRoutes);

/* =========================
   MongoDB Connection
========================= */

mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log("MongoDB Connected");
})
.catch((error) => {
  console.log("MongoDB Connection Error:", error);
});

/* =========================
   Home Route
========================= */

app.get("/", (req, res) => {
  res.status(200).send("EduManage Backend Running");
});

/* =========================
   Test API
========================= */

app.get("/api/test", (req, res) => {
  res.json({
    message: "Backend API Working Successfully"
  });
});

/* =========================
   Server
========================= */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});