import React from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * Renders list of tracked user sessions in tabular format.
 * Clicking a row redirects the administrator to the session's timeline.
 */
const SessionTable = ({ sessions }) => {
  const navigate = useNavigate();

  // Helper to format ISO timestamps into user-friendly locale representation
  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleString();
  };

  if (!sessions || sessions.length === 0) {
    return (
      <div className="placeholder-card">
        <div className="placeholder-icon">📭</div>
        <h3>No sessions recorded yet</h3>
        <p>Make sure the tracking script is embedded and trigger some events on the demo page.</p>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="analytics-table">
        <thead>
          <tr>
            <th>Session ID</th>
            <th>Total Events</th>
            <th>First Activity</th>
            <th>Last Activity</th>
          </tr>
        </thead>
        <tbody>
          {sessions.map((session) => (
            <tr 
              key={session.sessionId}
              onClick={() => navigate(`/session/${session.sessionId}`)}
              title="Click to view full user journey timeline"
            >
              <td>
                <span style={{ fontFamily: 'monospace', fontWeight: 600, color: '#a78bfa' }}>
                  {session.sessionId}
                </span>
              </td>
              <td>
                <span className="event-badge badge-total">
                  {session.totalEvents} events
                </span>
              </td>
              <td>{formatDate(session.firstActivity)}</td>
              <td>{formatDate(session.lastActivity)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SessionTable;
