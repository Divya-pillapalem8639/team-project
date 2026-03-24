const pool = require('../config/db');

const saveStudentSkills = async (req, res) => {
  const studentId = req.user.id;
  const { skills } = req.body;

  try {
    for (const skill of skills) {
      await pool.query(
        `INSERT INTO student_skills (student_id, skill_id, current_level, updated_at)
         VALUES ($1, $2, $3, NOW())
         ON CONFLICT (student_id, skill_id)
         DO UPDATE SET current_level = $3, updated_at = NOW()`,
        [studentId, skill.skill_id, skill.current_level]
      );
    }
    res.json({ message: 'Skills saved successfully' });
  } catch (err) {
    console.error('Save skills error:', err.message);
    res.status(500).json({ error: 'Failed to save skills' });
  }
};

const getStudentSkills = async (req, res) => {
  const studentId = req.user.id;
  try {
    const result = await pool.query(
      `SELECT ss.skill_id, ss.current_level, s.skill_name, s.category
       FROM student_skills ss
       JOIN skills s ON ss.skill_id = s.id
       WHERE ss.student_id = $1`,
      [studentId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch skills' });
  }
};

module.exports = { saveStudentSkills, getStudentSkills };