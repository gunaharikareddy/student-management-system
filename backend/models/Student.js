const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  studentId: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  gender: String,
  dob: Date,
  email: {
    type: String,
    required: true,
    unique: true
  },
  phone: String,
  address: String,
  course: String,
  year: Number,
  department: String,
  cgpa: Number,
  attendance: Number
});

module.exports = mongoose.model("Student", studentSchema);