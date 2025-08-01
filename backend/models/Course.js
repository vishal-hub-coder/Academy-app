// models/Course.js
const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  teacher: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Teacher',
    required: true
  },
  enrolledStudents: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Student' }],
  lectures: [
  {
    title: String,
    content: String,
    videoUrl: String,
    createdAt: { type: Date, default: Date.now },
  },
],
assignments: [
  {
    title: String,
    description: String,
    dueDate: Date,
    createdAt: { type: Date, default: Date.now },
  },
],
quizzes: [
  {
    question: String,
    options: [String],
    correctAnswer: String,
  }
],
certification: {
  enabled: { type: Boolean, default: false },
  minScore: Number
},


}, { timestamps: true });

module.exports = mongoose.model('Course', courseSchema);
