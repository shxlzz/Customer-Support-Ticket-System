const express = require('express');
const { getSummary, getByPriority, getMetrics } = require('../controllers/reportController');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/summary', auth, getSummary);
router.get('/by-priority', auth, getByPriority);
router.get('/metrics', auth, getMetrics);

module.exports = router;
