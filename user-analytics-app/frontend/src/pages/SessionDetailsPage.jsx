import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getSessionDetails } from '../services/api';
import EventTimeline from '../components/EventTimeline';

/**
 * Page displaying the sequential interactions / user journey within a specific session.
 */
const SessionDetailsPage = () => {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSessionEvents = async () => {
      try {
        setLoading(true);
        const res = await getSessionDetails(sessionId);
        setEvents(res.data || []);
        setError(null);
      } catch (err) {
        console.error('[SessionDetailsPage] Error fetching events:', err);
        setError('Failed to retrieve event timeline for this session.');
      } finally {
        setLoading(false);
      }
    };

    if (sessionId) {
      fetchSessionEvents();
    }
  }, [sessionId]);

  return (
    <div>
      <button className="btn-back" onClick={() => navigate('/')}>
        ← Back to Sessions
      </button>

      <h1 className="page-title">User Journey</h1>
      <p className="page-subtitle" style={{ fontSize: '0.95rem' }}>
        Session Trace: <code style={{ color: '#a78bfa', fontFamily: 'monospace', fontWeight: 600 }}>{sessionId}</code>
      </p>

      {loading ? (
        <div className="spinner-container">
          <div className="spinner" />
          <p>Compiling interaction timeline...</p>
        </div>
      ) : error ? (
        <div className="glass-panel" style={{ textAlign: 'center', borderColor: 'var(--accent-warning)' }}>
          <h3 style={{ color: 'var(--accent-warning)', marginBottom: '0.5rem' }}>⚠️ Error</h3>
          <p style={{ color: 'var(--text-secondary)' }}>{error}</p>
        </div>
      ) : (
        <div className="glass-panel">
          <EventTimeline events={events} />
        </div>
      )}
    </div>
  );
};

export default SessionDetailsPage;
