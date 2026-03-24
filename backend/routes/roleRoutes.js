const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const { getAllRoles, getRoleSkills, setStudentGoal } = require('../controllers/roleController');

router.get('/', authMiddleware, getAllRoles);
router.get('/:roleId/skills', authMiddleware, getRoleSkills);
router.put('/set-goal', authMiddleware, setStudentGoal);

module.exports = router;