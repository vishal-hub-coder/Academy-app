const express = require('express');
const router = express.Router();
const {
  createCourse,
  getAllCourses,
  enrollInCourse,
  addLecture,
  addAssignment,
  addQuiz,
  enableCertification,
  getCourseDetailsForStudent // ✅ Add this line
} = require('../controllers/courseController');

const { protectTeacher, protectStudent } = require('../middleware/authMiddleware');

// Routes
router.post('/create', protectTeacher, createCourse);
router.get('/', getAllCourses);
router.post('/enroll', protectStudent, enrollInCourse);
router.get('/:courseId/details', protectStudent, getCourseDetailsForStudent);

// Teacher operations
router.post('/:courseId/lecture', protectTeacher, addLecture);
router.post('/:courseId/assignment', protectTeacher, addAssignment);
router.post('/:courseId/quiz', protectTeacher, addQuiz);
router.post('/:courseId/certification', protectTeacher, enableCertification);

module.exports = router;
