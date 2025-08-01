const Student = require('../models/Student');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');

// Register Student
exports.registerStudent = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const existingStudent = await Student.findOne({ email });
    if (existingStudent) {
      return res.status(400).json({ message: 'Student already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newStudent = new Student({
      name,
      email,
      password: hashedPassword
    });

    await newStudent.save();

    res.status(201).json({ message: 'Student registered successfully' });
  } catch (err) {
    next(err);
  }
};

// Login Student
exports.loginStudent = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const student = await Student.findOne({ email });
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: student._id }, process.env.JWT_SECRET, {
      expiresIn: '7d',
    });

    res.status(200).json({ token, student });
  } catch (err) {
    next(err);
  }
};

// ✅ Get Enrolled Courses
exports.getEnrolledCourses = async (req, res) => {
  try {
    const studentId = req.student.id; // assumes protectStudent middleware sets req.student

    const enrollments = await Enrollment.find({ student: studentId }).populate('course');

    const enrolledCourses = enrollments.map(e => e.course);

    res.json({ enrolledCourses });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server Error' });
  }
};
