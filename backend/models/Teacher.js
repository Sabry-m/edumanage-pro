const mongoose = require("mongoose");

const teacherSchema =
  new mongoose.Schema({

    teacherId: {
      type: String,
      unique: true,
    },

    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      default: "teacher",
    },

    subjects: [

      {
        type:
          mongoose.Schema.Types.ObjectId,

        ref: "Subject",
      },

    ],

    salary: {
      type: Number,
      default: 0,
    },

  });

module.exports =
  mongoose.models.Teacher ||

  mongoose.model(
    "Teacher",
    teacherSchema
  );
