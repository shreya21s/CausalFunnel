import React, { useState, useEffect } from 'react';
import { getUniqueUrls, getHeatmapData } from '../services/api';
import HeatmapCanvas from '../components/HeatmapCanvas';

/**
 * Page letting users pick a tracked URL and visualize user clicks
 * superimposed as glowing points.
 */
const HeatmapPage = () => {
  const [urls, setUrls] = useState([]);
  const [selectedUrl, setSelectedUrl] = useState('');
  const [coordinates, setCoordinates] = useState([]);
  const [loadingUrls, setLoadingUrls] = useState(true);
  const [loadingData, setLoadingData] = useState(false);
  const [error, setError] = useState(null);

  // Load the list of unique tracked URLs on mount
  const loadUrlsList = async () => {
    try {
      setLoadingUrls(true);
      const res = await getUniqueUrls();
      const fetchedUrls = res.data || [];
      setUrls(fetchedUrls);
      
      // Auto-select the first URL if available to save the user a click
      if (fetchedUrls.length > 0) {
        setSelectedUrl(fetchedUrls[0]);
      }
      setError(null);
    } catch (err) {
      console.error('[HeatmapPage] Error loading URLs:', err);
      setError('Could not retrieve available pages from the database.');
    } finally {
      setLoadingUrls(false);
    }
  };

  useEffect(() => {
    loadUrlsList();
  }, []);

  // Fetch coordinates whenever the selected URL changes
  useEffect(() => {
    if (!selectedUrl) {
      setCoordinates([]);
      return;
    }

    const loadCoordinates = async () => {
      try {
        setLoadingData(true);
        const data = await getHeatmapData(selectedUrl);
        setCoordinates(data);
      } catch (err) {
        console.error('[HeatmapPage] Error loading coordinates:', err);
      } finally {
        setLoadingData(false);
      }
    };

    loadCoordinates();
  }, [selectedUrl]);

  return (
    <div>
      <h1 className="page-title">Click Heatmap</h1>
      <p className="page-subtitle">Aggregate overlay of user click hotspots across pages</p>

      <div className="glass-panel" style={{ marginBottom: '2rem' }}>
        {loadingUrls ? (
          <p style={{ color: 'var(--text-secondary)' }}>Loading tracked page URLs...</p>
        ) : error ? (
          <p style={{ color: 'var(--accent-warning)' }}>{error}</p>
        ) : urls.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '1rem 0' }}>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
              No page interaction URLs recorded in database yet.
            </p>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              Open the demo page, click links or elements, and return to check this dashboard.
            </p>
          </div>
        ) : (
          <div className="heatmap-selector-container">
            <label className="heatmap-label" htmlFor="url-select">
              Select Page Url Target:
            </label>
            <select
              id="url-select"
              className="heatmap-select"
              value={selectedUrl}
              onChange={(e) => setSelectedUrl(e.target.value)}
            >
              <option value="">-- Click to choose standard URL --</option>
              {urls.map((url) => (
                <option key={url} value={url}>
                  {url}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {loadingData ? (
        <div className="spinner-container">
          <div className="spinner" />
          <p>Retrieving coordinates matrix...</p>
        </div>
      ) : selectedUrl && coordinates ? (
        <div className="glass-panel">
          <HeatmapCanvas url={selectedUrl} coordinates={coordinates} />
        </div>
      ) : (
        <div className="glass-panel placeholder-card">
          <div className="placeholder-icon">📍</div>
          <h3>Awaiting Page Selection</h3>
          <p>Please pick one of the tracked URLs above to load the visual coordinate overlay.</p>
        </div>
      )}
    </div>
  );
};

export default HeatmapPage;
