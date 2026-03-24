const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const { saveStudentSkills, getStudentSkills } = require('../controllers/skillController');

router.post('/my-skills', authMiddleware, saveStudentSkills);
router.get('/my-skills', authMiddleware, getStudentSkills);

module.exports = router;
