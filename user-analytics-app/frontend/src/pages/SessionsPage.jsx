import React, { useState, useEffect } from 'react';
import { getSessions } from '../services/api';
import SessionTable from '../components/SessionTable';

/**
 * Page displaying the table of unique visitor sessions.
 */
const SessionsPage = () => {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSessionData = async () => {
    try {
      setLoading(true);
      const res = await getSessions();
      setSessions(res.data || []);
      setError(null);
    } catch (err) {
      console.error('[SessionsPage] Error fetching sessions:', err);
      setError('Could not establish connection to the analytics server. Check if Node.js backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSessionData();
  }, []);

  if (loading) {
    return (
      <div className="spinner-container">
        <div className="spinner" />
        <p style={{ color: 'var(--text-secondary)' }}>Retrieving visitor sessions...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass-panel" style={{ textAlign: 'center', borderColor: 'var(--accent-warning)' }}>
        <h3 style={{ color: 'var(--accent-warning)', marginBottom: '0.5rem' }}>⚠️ Connection Error</h3>
        <p style={{ color: 'var(--text-secondary)' }}>{error}</p>
        <button 
          onClick={fetchSessionData}
          style={{
            marginTop: '1.25rem',
            padding: '0.5rem 1.25rem',
            backgroundColor: 'var(--accent-primary)',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 600
          }}
        >
          Retry Connection
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1 className="page-title">Visitor Sessions</h1>
      <p className="page-subtitle">Tracked browsing sessions, click rates, and entry points</p>
      
      <div className="glass-panel">
        <SessionTable sessions={sessions} />
      </div>
    </div>
  );
};

export default SessionsPage;
