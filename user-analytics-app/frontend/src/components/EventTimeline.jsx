import React from 'react';

/**
 * Renders chronological events list within a single session as a structured timeline.
 */
const EventTimeline = ({ events }) => {
  // Extract simple time stamp (HH:MM:SS) for the timeline items
  const formatTime = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit',
      hour12: false
    });
  };

  if (!events || events.length === 0) {
    return (
      <div className="placeholder-card">
        <h3>No event data in this session</h3>
      </div>
    );
  }

  return (
    <div className="timeline">
      {events.map((event) => (
        <div key={event._id || event.timestamp} className={`timeline-item ${event.eventType}`}>
          {/* Vertical path node */}
          <div className="timeline-marker" />
          
          <div className="timeline-content">
            <div className="timeline-header">
              <span className={`event-badge badge-${event.eventType}`}>
                {event.eventType.replace('_', ' ')}
              </span>
              <span className="timeline-time">
                {formatTime(event.timestamp)}
              </span>
            </div>

            <div className="timeline-url">
              {event.pageUrl}
            </div>

            {event.eventType === 'click' && (
              <div className="timeline-details">
                X: {event.x}px | Y: {event.y}px
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default EventTimeline;
