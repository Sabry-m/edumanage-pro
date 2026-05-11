const mongoose =
  require("mongoose");

const timetableSchema =
  new mongoose.Schema({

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

    classRoom: {
      type: String,
    },

    day: {
      type: String,
    },

    startTime: {
      type: String,
    },

    endTime: {
      type: String,
    },

  });

module.exports =
  mongoose.model(
    "Timetable",
    timetableSchema
  );