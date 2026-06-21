const Event = require('../models/Event');

/**
 * @desc    Get all session aggregates (ID, total events, first/last active time)
 * @route   GET /api/sessions
 * @access  Public
 */
exports.getSessions = async (req, res) => {
  try {
    const sessions = await Event.aggregate([
      {
        $group: {
          _id: '$sessionId',
          totalEvents: { $sum: 1 },
          firstActivity: { $min: '$timestamp' },
          lastActivity: { $max: '$timestamp' }
        }
      },
      {
        $project: {
          _id: 0,
          sessionId: '$_id',
          totalEvents: 1,
          firstActivity: 1,
          lastActivity: 1
        }
      },
      {
        // Order by latest active session first
        $sort: { lastActivity: -1 }
      }
    ]);

    return res.status(200).json({
      success: true,
      count: sessions.length,
      data: sessions
    });
  } catch (error) {
    console.error('Error in getSessions aggregation:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve sessions list'
    });
  }
};

/**
 * @desc    Get chronological events for a specific session ID
 * @route   GET /api/sessions/:sessionId
 * @access  Public
 */
exports.getSessionDetails = async (req, res) => {
  try {
    const { sessionId } = req.params;

    const events = await Event.find({ sessionId })
      .sort({ timestamp: 1 }); // Sort chronologically

    return res.status(200).json({
      success: true,
      sessionId,
      count: events.length,
      data: events
    });
  } catch (error) {
    console.error(`Error in getSessionDetails for ${req.params.sessionId}:`, error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve session details'
    });
  }
};
