const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');
const { getAllStudents, getStudentDetail } = require('../controllers/adminController');

// Both middlewares run: first check login, then check admin role
router.get('/students', authMiddleware, adminMiddleware, getAllStudents);
router.get('/students/:studentId', authMiddleware, adminMiddleware, getStudentDetail);

module.exports = router;