const pool = require('../config/db');

// Get all career roles
const getAllRoles = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM roles ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch roles' });
  }
};

// Get skills required for a specific role
const getRoleSkills = async (req, res) => {
  const { roleId } = req.params;
  try {
    const result = await pool.query(
      `SELECT s.id, s.skill_name, s.category, rs.required_level, rs.priority
       FROM role_skills rs
       JOIN skills s ON rs.skill_id = s.id
       WHERE rs.role_id = $1
       ORDER BY rs.priority ASC`,
      [roleId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch role skills' });
  }
};

// Save the student's chosen career goal
const setStudentGoal = async (req, res) => {
  const studentId = req.user.id; // from JWT
  const { goal_id } = req.body;
  try {
    await pool.query(
      'UPDATE students SET goal_id = $1 WHERE id = $2',
      [goal_id, studentId]
    );
    res.json({ message: 'Goal updated successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update goal' });
  }
};

module.exports = { getAllRoles, getRoleSkills, setStudentGoal };