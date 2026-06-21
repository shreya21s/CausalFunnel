const express = require('express');
const router = express.Router();
const heatmapController = require('../controllers/heatmapController');

// Map GET /api/heatmap/urls (needs to go before GET / to avoid conflicts if any, though GET / has no params except query params)
router.get('/urls', heatmapController.getUniqueUrls);

// Map GET /api/heatmap
router.get('/', heatmapController.getHeatmapData);

module.exports = router;
