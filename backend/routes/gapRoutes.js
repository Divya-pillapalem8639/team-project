const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const { getGapReport } = require('../controllers/gapController');

router.get('/report', authMiddleware, getGapReport);

module.exports = router;