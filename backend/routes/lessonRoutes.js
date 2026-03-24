const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const {
  getLessonsForSkill,
  getLessonById,
  markLessonComplete
} = require('../controllers/lessonController');

router.get('/skill/:skillId', authMiddleware, getLessonsForSkill);
router.get('/:lessonId', authMiddleware, getLessonById);
router.post('/:lessonId/complete', authMiddleware, markLessonComplete);

module.exports = router;