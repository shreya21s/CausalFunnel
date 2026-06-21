const express = require('express');
const router = express.Router();
const sessionController = require('../controllers/sessionController');

// Map GET /api/sessions
router.get('/', sessionController.getSessions);

// Map GET /api/sessions/:sessionId
router.get('/:sessionId', sessionController.getSessionDetails);

module.exports = router;
