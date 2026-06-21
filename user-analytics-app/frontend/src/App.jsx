import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import SessionsPage from './pages/SessionsPage';
import SessionDetailsPage from './pages/SessionDetailsPage';
import HeatmapPage from './pages/HeatmapPage';

/**
 * Root React application shell managing global routing and dashboard header navigation.
 */
function App() {
  return (
    <Router>
      <div className="app-container">
        
        {/* Persistent Navigation Header */}
        <header className="dashboard-header">
          <NavLink to="/" className="brand-logo">
            <span className="brand-icon">🎯</span>
            <span>Analytics Hub</span>
          </NavLink>

          <nav className="nav-links">
            <NavLink 
              to="/" 
              className={({ isActive }) => `nav-button ${isActive ? 'active' : ''}`}
              end
            >
              Sessions List
            </NavLink>
            <NavLink 
              to="/heatmap" 
              className={({ isActive }) => `nav-button ${isActive ? 'active' : ''}`}
            >
              Click Heatmaps
            </NavLink>
          </nav>
        </header>

        {/* Dashboard Viewport Page Layout */}
        <main className="dashboard-main">
          <Routes>
            {/* Route Map */}
            <Route path="/" element={<SessionsPage />} />
            <Route path="/session/:sessionId" element={<SessionDetailsPage />} />
            <Route path="/heatmap" element={<HeatmapPage />} />
            {/* Fallback to Sessions list */}
            <Route path="*" element={<SessionsPage />} />
          </Routes>
        </main>

        {/* Persistent Footer */}
        <footer className="app-footer">
          <p>© 2026 User Analytics App. Made with MERN stack & Vanilla CSS.</p>
        </footer>

      </div>
    </Router>
  );
}

export default App;
