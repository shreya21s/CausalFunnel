/**
 * User Analytics Tracker Script
 * Tracks user interactions (page views and clicks) and sends data to the MERN backend.
 */
(function () {
  // Configured backend endpoint for analytics events
  const BACKEND_URL = 'http://localhost:5000/api/events';

  /**
   * Generates a unique session ID
   * @returns {string} Unique session string
   */
  function generateSessionId() {
    return 'sess_' + Math.random().toString(36).substring(2, 15) + '_' + Date.now().toString(36);
  }

  /**
   * Retrieves or creates the session ID from localStorage
   * @returns {string} Session ID
   */
  function getSessionId() {
    let sessionId = localStorage.getItem('analytics_session_id');
    if (!sessionId) {
      sessionId = generateSessionId();
      localStorage.setItem('analytics_session_id', sessionId);
    }
    return sessionId;
  }

  /**
   * Sends events payload to the backend
   * @param {string} eventType - The type of event (e.g. 'page_view', 'click')
   * @param {object} [additionalData={}] - Additional details to include
   */
  function sendEvent(eventType, additionalData = {}) {
    const payload = {
      sessionId: getSessionId(),
      eventType: eventType,
      pageUrl: window.location.href,
      timestamp: new Date().toISOString(),
      ...additionalData
    };

    fetch(BACKEND_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    })
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        console.log(`[Analytics] Tracked '${eventType}' successfully:`, data);
      })
      .catch(err => {
        console.error(`[Analytics] Failed to track '${eventType}':`, err);
      });
  }

  /**
   * Tracks a page view event
   */
  function trackPageView() {
    sendEvent('page_view');
  }

  /**
   * Tracks a click event and records coordinates relative to the page document
   * @param {MouseEvent} event - The mouse click event object
   */
  function trackClick(event) {
    // Avoid double tracking if clicking on elements that trigger navigation without preventing default
    // pageX / pageY represent the coordinates relative to the whole document (including scrolled area)
    const x = event.pageX !== undefined ? event.pageX : (event.clientX + document.documentElement.scrollLeft);
    const y = event.pageY !== undefined ? event.pageY : (event.clientY + document.documentElement.scrollTop);

    sendEvent('click', { x, y });
  }

  /**
   * Initializes event tracking
   */
  function init() {
    console.log('[Analytics] Initializing tracking...');
    
    // Auto-create session if not active
    const sessionId = getSessionId();
    console.log('[Analytics] Active Session:', sessionId);

    // Auto-track Page View
    if (document.readyState === 'complete' || document.readyState === 'interactive') {
      trackPageView();
    } else {
      window.addEventListener('DOMContentLoaded', trackPageView);
    }

    // Auto-track click coordinates globally
    document.addEventListener('click', trackClick);
  }

  // Self-start analytics tracking
  init();

  // Expose APIs on window for validation and custom integrations
  window.AnalyticsTracker = {
    generateSessionId,
    getSessionId,
    trackPageView,
    trackClick,
    sendEvent
  };
})();
