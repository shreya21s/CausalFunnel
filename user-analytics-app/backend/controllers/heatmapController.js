const Event = require('../models/Event');

/**
 * @desc    Get all click coordinates for a specific page URL
 * @route   GET /api/heatmap
 * @access  Public
 */
exports.getHeatmapData = async (req, res) => {
  try {
    const { url } = req.query;

    if (!url) {
      return res.status(400).json({
        success: false,
        message: 'URL query parameter is required. Example: /api/heatmap?url=http://example.com'
      });
    }

    // Query click events for this specific URL and project only x & y
    const clicks = await Event.find(
      { pageUrl: url, eventType: 'click' },
      'x y -_id'
    );

    // Format exactly as the problem statement specifies: [{ x: 120, y: 340 }, ...]
    const coordinates = clicks.map(c => ({
      x: c.x,
      y: c.y
    }));

    return res.status(200).json(coordinates);
  } catch (error) {
    console.error(`Error in getHeatmapData for URL ${req.query.url}:`, error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve heatmap data'
    });
  }
};

/**
 * @desc    Get all unique tracked URLs (used to populate heatmap selector dropdown)
 * @route   GET /api/heatmap/urls
 * @access  Public
 */
exports.getUniqueUrls = async (req, res) => {
  try {
    const urls = await Event.distinct('pageUrl');
    return res.status(200).json({
      success: true,
      data: urls
    });
  } catch (error) {
    console.error('Error in getUniqueUrls:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve unique page URLs'
    });
  }
};
