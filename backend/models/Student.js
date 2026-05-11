const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({

  studentId: {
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
    default: "student",
  },

  subjects: [

    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Subject",
    },

  ],

  totalFees: {
    type: Number,
    default: 0,
  },

  paidFees: {
    type: Number,
    default: 0,
  },

  pendingFees: {
    type: Number,
    default: 0,
  },

  attendance: {
    type: Number,
    default: 0,
  },

}, {
  timestamps: true,
});

module.exports =
  mongoose.model(
    "Student",
    studentSchema
  );