const pool = require('../config/db');

const getAllStudents = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT s.id, s.name, s.email, s.created_at,
              r.role_name AS goal,
              COUNT(ss.id) AS skills_rated
       FROM students s
       LEFT JOIN roles r ON s.goal_id = r.id
       LEFT JOIN student_skills ss ON s.id = ss.student_id
       WHERE s.role = 'student'
       GROUP BY s.id, r.role_name
       ORDER BY s.created_at DESC`
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch students' });
  }
};

const getStudentDetail = async (req, res) => {
  const { studentId } = req.params;
  try {
    const result = await pool.query(
      `SELECT s.name, s.email, ss.current_level, sk.skill_name
       FROM students s
       JOIN student_skills ss ON s.id = ss.student_id
       JOIN skills sk ON ss.skill_id = sk.id
       WHERE s.id = $1`,
      [studentId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch student details' });
  }
};

module.exports = { getAllStudents, getStudentDetail };