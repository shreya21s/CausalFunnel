const Event = require('../models/Event');

/**
 * @desc    Track a new event (page_view or click)
 * @route   POST /api/events
 * @access  Public
 */
exports.createEvent = async (req, res) => {
  try {
    const { 
      session_id, sessionId,
      event_type, eventType,
      page_url, pageUrl,
      timestamp,
      x, y 
    } = req.body;

    // Normalizing keys to support both camelCase and snake_case client libraries
    const eventData = {
      sessionId: sessionId || session_id,
      eventType: eventType || event_type,
      pageUrl: pageUrl || page_url,
      timestamp: timestamp ? new Date(timestamp) : new Date(),
      x,
      y
    };

    const event = new Event(eventData);
    await event.save();

    return res.status(201).json({
      success: true,
      message: 'Event recorded successfully',
      data: event
    });
  } catch (error) {
    console.error('Error in createEvent:', error);
    return res.status(400).json({
      success: false,
      message: error.message || 'Failed to record event'
    });
  }
};
