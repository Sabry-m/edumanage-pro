const mongoose =
  require("mongoose");

const attendanceSchema =
  new mongoose.Schema({

    student: {

      type:
        mongoose.Schema.Types.ObjectId,

      ref: "Student",

    },

    subject: {

      type:
        mongoose.Schema.Types.ObjectId,

      ref: "Subject",

    },

    teacher: {

      type:
        mongoose.Schema.Types.ObjectId,

      ref: "Teacher",

    },

    date: {
      type: Date,
      default: Date.now,
    },

    status: {

      type: String,

      enum: [
        "Present",
        "Absent",
      ],

      default: "Present",

    },

  });

module.exports =
  mongoose.model(
    "Attendance",
    attendanceSchema
  );
