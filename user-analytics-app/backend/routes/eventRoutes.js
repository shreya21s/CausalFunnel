const express = require('express');
const router = express.Router();
const eventController = require('../controllers/eventController');

// Map POST /api/events
router.post('/', eventController.createEvent);

module.exports = router;
