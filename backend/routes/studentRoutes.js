const express = require('express');
const router = express.Router();

const {
  registerStudent,
  loginStudent,
  getEnrolledCourses
} = require('../controllers/studentController');

const authMiddleware = require('../middleware/authMiddleware');

// Routes
router.post('/register', registerStudent);
router.post('/login', loginStudent);
router.get('/courses', authMiddleware.protectStudent, getEnrolledCourses);
router.get('/enrolled', authMiddleware.protectStudent, getEnrolledCourses);

module.exports = router;
