const pool = require('../config/db');

// Convert text level to number for comparison
const levelToNumber = (level) => {
  const map = { 'Beginner': 1, 'Intermediate': 2, 'Advanced': 3 };
  return map[level] || 0;
};

const getGapReport = async (req, res) => {
  const studentId = req.user.id;

  try {
    // Step 1: Get student's goal
    const studentResult = await pool.query(
      `SELECT s.goal_id, s.name, r.role_name 
       FROM students s
       LEFT JOIN roles r ON s.goal_id = r.id
       WHERE s.id = $1`,
      [studentId]
    );
    const student = studentResult.rows[0];

    if (!student.goal_id) {
      return res.status(400).json({ error: 'Please select a career goal first' });
    }

    // Step 2: Get all required skills for the goal role
    const requiredResult = await pool.query(
      `SELECT rs.skill_id, rs.required_level, rs.priority,
              s.skill_name, s.category
       FROM role_skills rs
       JOIN skills s ON rs.skill_id = s.id
       WHERE rs.role_id = $1
       ORDER BY rs.priority ASC`,
      [student.goal_id]
    );
    const requiredSkills = requiredResult.rows;

    // Step 3: Get student's current skill levels
    const studentSkillsResult = await pool.query(
      'SELECT skill_id, current_level FROM student_skills WHERE student_id = $1',
      [studentId]
    );

    // Convert to a map for quick lookup: { skill_id: current_level }
    const studentSkillMap = {};
    studentSkillsResult.rows.forEach(row => {
      studentSkillMap[row.skill_id] = row.current_level;
    });

    // Step 4: Compare and classify each required skill
    const metSkills = [];
    const gapSkills = [];
    const missingSkills = [];

    requiredSkills.forEach(skill => {
      const studentLevel = studentSkillMap[skill.skill_id];
      const requiredNum = levelToNumber(skill.required_level);
      const studentNum = levelToNumber(studentLevel);

      if (!studentLevel) {
        // Student hasn't rated this skill at all
        missingSkills.push({ ...skill, status: 'missing', student_level: null });
      } else if (studentNum >= requiredNum) {
        // Student meets or exceeds the required level
        metSkills.push({ ...skill, status: 'met', student_level: studentLevel });
      } else {
        // Student has the skill but at a lower level
        gapSkills.push({ ...skill, status: 'gap', student_level: studentLevel });
      }
    });

    // Step 5: Calculate readiness score
    const totalSkills = requiredSkills.length;
    const metCount = metSkills.length;
    const readinessScore = Math.round((metCount / totalSkills) * 100);

    // Step 6: Build roadmap — missing first (by priority), then gaps
    const roadmap = [
      ...missingSkills.sort((a, b) => a.priority - b.priority),
      ...gapSkills.sort((a, b) => a.priority - b.priority)
    ];

    res.json({
      student_name: student.name,
      role_name: student.role_name,
      readiness_score: readinessScore,
      total_skills: totalSkills,
      met_count: metCount,
      gap_count: gapSkills.length,
      missing_count: missingSkills.length,
      met_skills: metSkills,
      gap_skills: gapSkills,
      missing_skills: missingSkills,
      roadmap: roadmap
    });

  } catch (err) {
    console.error('Gap report error:', err.message);
    res.status(500).json({ error: 'Failed to generate gap report' });
  }
};

module.exports = { getGapReport };