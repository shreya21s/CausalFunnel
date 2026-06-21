const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  sessionId: {
    type: String,
    required: [true, 'Session ID is required'],
    index: true
  },
  eventType: {
    type: String,
    required: [true, 'Event type is required'],
    enum: {
      values: ['page_view', 'click'],
      message: 'Event type must be either page_view or click'
    }
  },
  pageUrl: {
    type: String,
    required: [true, 'Page URL is required']
  },
  timestamp: {
    type: Date,
    default: Date.now,
    index: true
  },
  x: {
    type: Number,
    required: function() {
      return this.eventType === 'click';
    }
  },
  y: {
    type: Number,
    required: function() {
      return this.eventType === 'click';
    }
  }
});

// Compound index for session_id + timestamp query optimization
eventSchema.index({ sessionId: 1, timestamp: 1 });

const Event = mongoose.model('Event', eventSchema);

module.exports = Event;
