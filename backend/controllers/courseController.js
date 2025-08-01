const Course = require("../models/Course");
const Enrollment = require("../models/Enrollment");
const Student = require("../models/Student");

// ✅ Create a new course (for teacher/admin)
const createCourse = async (req, res) => {
  try {
    const { title, description } = req.body;
    const teacherId = req.teacher.id;

    const course = new Course({
      title,
      description,
      teacher: teacherId
    });

    await course.save();
    res.status(201).json({ message: "Course created successfully", course });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ✅ Get all courses
const getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find().populate("teacher", "name email");
    res.status(200).json({ courses });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ✅ Enroll student in a course (using Enrollment model)
const enrollInCourse = async (req, res) => {
  try {
    const { courseId } = req.body;
    const studentId = req.student.id;

    const already = await Enrollment.findOne({ student: studentId, course: courseId });
    if (already) return res.status(400).json({ message: "Already enrolled" });

    const enrollment = await Enrollment.create({ student: studentId, course: courseId });
    res.status(201).json({ message: "Enrolled successfully", enrollment });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ✅ Add a lecture to a course
const addLecture = async (req, res) => {
  try {
    const { courseId, title, content, videoUrl } = req.body;

    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: "Course not found" });

    course.lectures.push({ title, content, videoUrl });
    await course.save();

    res.status(200).json({ message: "Lecture added", course });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ✅ Add assignment to course
const addAssignment = async (req, res) => {
  try {
    const { courseId, title, description, dueDate } = req.body;

    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: "Course not found" });

    course.assignments.push({ title, description, dueDate });
    await course.save();

    res.status(200).json({ message: "Assignment added", course });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ✅ Add quiz to course
const addQuiz = async (req, res) => {
  try {
    const { courseId, question, options, correctAnswer } = req.body;

    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: "Course not found" });

    course.quizzes.push({ question, options, correctAnswer });
    await course.save();

    res.status(200).json({ message: "Quiz added", course });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ✅ Enable certification
const enableCertification = async (req, res) => {
  try {
    const { courseId, minScore } = req.body;

    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: "Course not found" });

    course.certification = { enabled: true, minScore };
    await course.save();

    res.status(200).json({ message: "Certification enabled", course });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ✅ Get full course details for an enrolled student
const getCourseDetailsForStudent = async (req, res) => {
  try {
    const { courseId } = req.params;
    const studentId = req.student.id;

    // Check if student is enrolled
    const enrollment = await Enrollment.findOne({ student: studentId, course: courseId });
    if (!enrollment) {
      return res.status(403).json({ message: "Access denied. Not enrolled in this course." });
    }

    const course = await Course.findById(courseId)
      .populate("teacher", "name email")
      .select("-__v");

    if (!course) return res.status(404).json({ message: "Course not found" });

    res.status(200).json({ course });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ✅ Export all functions properly
module.exports = {
  createCourse,
  getAllCourses,
  enrollInCourse,
  addLecture,
  addAssignment,
  addQuiz,
  enableCertification,
  getCourseDetailsForStudent
};
