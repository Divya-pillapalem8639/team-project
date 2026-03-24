const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware — runs on EVERY request
app.use(cors({ origin: ['http://localhost:5173', 'http://127.0.0.1:5173'] })); // allow React dev server
app.use(express.json()); // parse JSON request bodies

// Import routes
const authRoutes = require('./routes/authRoutes');
const roleRoutes = require('./routes/roleRoutes');
const skillRoutes = require('./routes/skillRoutes');
const gapRoutes = require('./routes/gapRoutes');
const lessonRoutes = require('./routes/lessonRoutes');
const adminRoutes = require('./routes/adminRoutes');

// Mount routes — all start with /api
app.use('/api/auth', authRoutes);
app.use('/api/roles', roleRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/gap', gapRoutes);
app.use('/api/lessons', lessonRoutes);
app.use('/api/admin', adminRoutes);

// Health check route
app.get('/', (req, res) => {
  res.json({ message: 'Skill Gap Analyzer API is running' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong on the server' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});