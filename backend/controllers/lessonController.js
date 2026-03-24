// const pool = require('../config/db');

// // Get all lessons for a skill at the right level for this student
// const getLessonsForSkill = async (req, res) => {
//   const studentId = req.user.id;
//   const { skillId } = req.params;

//   try {
//     // Find what level student needs to learn for this skill
//     const skillLevelResult = await pool.query(
//       `SELECT rs.required_level
//        FROM role_skills rs
//        JOIN students s ON s.goal_id = rs.role_id
//        WHERE s.id = $1 AND rs.skill_id = $2`,
//       [studentId, skillId]
//     );

//     const targetLevel = skillLevelResult.rows[0]?.required_level || 'Beginner';

//     // Get lessons + whether student has completed each one
//     const result = await pool.query(
//       `SELECT ml.id, ml.title, ml.day_number, ml.level,
//               COALESCE(lp.status, 'locked') AS status,
//               lp.completed_at, lp.quiz_score
//        FROM micro_lessons ml
//        LEFT JOIN lesson_progress lp
//          ON ml.id = lp.lesson_id AND lp.student_id = $1
//        WHERE ml.skill_id = $2 AND ml.level = $3
//        ORDER BY ml.day_number ASC`,
//       [studentId, skillId, targetLevel]
//     );

//     res.json(result.rows);
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to fetch lessons' });
//   }
// };

// // Get a single lesson's full content
// const getLessonById = async (req, res) => {
//   const { lessonId } = req.params;
//   try {
//     const result = await pool.query(
//       'SELECT * FROM micro_lessons WHERE id = $1',
//       [lessonId]
//     );
//     if (result.rows.length === 0) {
//       return res.status(404).json({ error: 'Lesson not found' });
//     }
//     res.json(result.rows[0]);
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to fetch lesson' });
//   }
// };

// // Mark lesson as completed and update streak
// const markLessonComplete = async (req, res) => {
//   const studentId = req.user.id;
//   const { lessonId } = req.params;
//   const { quiz_score } = req.body;

//   try {
//     // Save completion
//     await pool.query(
//       `INSERT INTO lesson_progress (student_id, lesson_id, status, completed_at, quiz_score)
//        VALUES ($1, $2, 'done', NOW(), $3)
//        ON CONFLICT (student_id, lesson_id)
//        DO UPDATE SET status = 'done', completed_at = NOW(), quiz_score = $3`,
//       [studentId, lessonId, quiz_score || null]
//     );

//     // Update streak
//     const today = new Date().toISOString().split('T')[0];
//     await pool.query(
//       `INSERT INTO daily_streak (student_id, streak_count, last_active, longest_streak)
//        VALUES ($1, 1, $2, 1)
//        ON CONFLICT (student_id) DO UPDATE
//        SET streak_count = CASE
//          WHEN daily_streak.last_active = $2::date - 1
//          THEN daily_streak.streak_count + 1
//          WHEN daily_streak.last_active = $2::date
//          THEN daily_streak.streak_count
//          ELSE 1 END,
//        last_active = $2,
//        longest_streak = GREATEST(
//          daily_streak.longest_streak,
//          CASE WHEN daily_streak.last_active = $2::date - 1
//               THEN daily_streak.streak_count + 1 ELSE 1 END
//        )`,
//       [studentId, today]
//     );

//     res.json({ message: 'Lesson marked as complete' });
//   } catch (err) {
//     console.error('Complete lesson error:', err.message);
//     res.status(500).json({ error: 'Failed to mark lesson complete' });
//   }
// };

// module.exports = { getLessonsForSkill, getLessonById, markLessonComplete };


const pool = require('../config/db');

// Get all lessons for a skill at the right level for this student
const getLessonsForSkill = async (req, res) => {
  const studentId = req.user.id;
  const { skillId } = req.params;

  try {
    const skillLevelResult = await pool.query(
      `SELECT rs.required_level
       FROM role_skills rs
       JOIN students s ON s.goal_id = rs.role_id
       WHERE s.id = $1 AND rs.skill_id = $2`,
      [studentId, skillId]
    );

    const targetLevel = skillLevelResult.rows[0]?.required_level || 'Beginner';

    const result = await pool.query(
      `SELECT ml.id, ml.title, ml.day_number, ml.level,
              COALESCE(lp.status, 'locked') AS status,
              lp.completed_at, lp.quiz_score
       FROM micro_lessons ml
       LEFT JOIN lesson_progress lp
         ON ml.id = lp.lesson_id AND lp.student_id = $1
       WHERE ml.skill_id = $2 AND ml.level = $3
       ORDER BY ml.day_number ASC`,
      [studentId, skillId, targetLevel]
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch lessons' });
  }
};

// Get a single lesson's full content
const getLessonById = async (req, res) => {
  const { lessonId } = req.params;
  try {
    const result = await pool.query(
      'SELECT * FROM micro_lessons WHERE id = $1',
      [lessonId]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Lesson not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch lesson' });
  }
};

// NEW: Get quiz for a specific lesson
const getQuizByLessonId = async (req, res) => {
  const { lessonId } = req.params;
  try {
    const result = await pool.query(
      `SELECT id, question, option_a, option_b, option_c, option_d, correct_option 
       FROM quizzes WHERE lesson_id = $1`,
      [lessonId]
    );
    res.json(result.rows[0] || null);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch quiz' });
  }
};

// Mark lesson as completed and update streak
const markLessonComplete = async (req, res) => {
  const studentId = req.user.id;
  const { lessonId } = req.params;
  const { quiz_score } = req.body;

  try {
    // Save completion
    await pool.query(
      `INSERT INTO lesson_progress (student_id, lesson_id, status, completed_at, quiz_score)
       VALUES ($1, $2, 'done', NOW(), $3)
       ON CONFLICT (student_id, lesson_id)
       DO UPDATE SET status = 'done', completed_at = NOW(), quiz_score = $3`,
      [studentId, lessonId, quiz_score || null]
    );

    // Update streak logic
    const today = new Date().toISOString().split('T')[0];
    await pool.query(
      `INSERT INTO daily_streak (student_id, streak_count, last_active, longest_streak)
       VALUES ($1, 1, $2, 1)
       ON CONFLICT (student_id) DO UPDATE
       SET streak_count = CASE
         WHEN daily_streak.last_active = $2::date - 1 THEN daily_streak.streak_count + 1
         WHEN daily_streak.last_active = $2::date THEN daily_streak.streak_count
         ELSE 1 END,
       last_active = $2,
       longest_streak = GREATEST(daily_streak.longest_streak, 
         CASE WHEN daily_streak.last_active = $2::date - 1 THEN daily_streak.streak_count + 1 ELSE 1 END)`,
      [studentId, today]
    );

    res.json({ message: 'Lesson marked as complete' });
  } catch (err) {
    console.error('Complete lesson error:', err.message);
    res.status(500).json({ error: 'Failed to mark lesson complete' });
  }
};

// Add getQuizByLessonId to the exports
module.exports = { getLessonsForSkill, getLessonById, getQuizByLessonId, markLessonComplete };