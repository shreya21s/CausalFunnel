import React, { useRef, useState, useEffect } from 'react';

/**
 * Visualizes mouse click locations over an iframe of the actual page URL.
 * Employs absolute position dots with a box-shadow radial glow to mimic heat intensity.
 */
const HeatmapCanvas = ({ url, coordinates }) => {
  const [canvasHeight, setCanvasHeight] = useState(1200); // Default tall canvas
  const iframeRef = useRef(null);

  // Attempt to resize canvas to fit content length if on same origin
  const adjustHeightOnLoad = () => {
    try {
      if (iframeRef.current && iframeRef.current.contentWindow) {
        const bodyHeight = iframeRef.current.contentWindow.document.documentElement.scrollHeight;
        if (bodyHeight && bodyHeight > 0) {
          setCanvasHeight(bodyHeight);
        }
      }
    } catch (err) {
      console.log('[Heatmap] Running cross-origin, using default scroll height context.');
    }
  };

  // Re-adjust height if URL changes
  useEffect(() => {
    setCanvasHeight(1200); // reset to default height when url changes
  }, [url]);

  return (
    <div>
      <div 
        style={{
          position: 'relative',
          width: '100%',
          height: '620px',
          overflow: 'auto',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          backgroundColor: '#ffffff',
          boxShadow: 'var(--shadow-glow)'
        }}
      >
        {/* Webpage iframe - pointer-events: none stops active links in dashboard */}
        <iframe
          ref={iframeRef}
          src={url}
          onLoad={adjustHeightOnLoad}
          style={{
            width: '100%',
            height: `${canvasHeight}px`,
            border: 'none',
            pointerEvents: 'none'
          }}
          title="Heatmap Viewport Canvas"
        />

        {/* Absolute Click Overlay container */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: `${canvasHeight}px`,
            pointerEvents: 'none'
          }}
        >
          {coordinates.map((point, index) => (
            <div
              key={index}
              style={{
                position: 'absolute',
                left: `${point.x}px`,
                top: `${point.y}px`,
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                backgroundColor: 'rgba(239, 68, 68, 0.8)',
                border: '2.5px solid #ffffff',
                boxShadow: '0 0 10px 4px rgba(239, 68, 68, 0.75), 0 0 20px 8px rgba(251, 146, 60, 0.4)',
                transform: 'translate(-50%, -50%)',
                pointerEvents: 'auto', // Allows hovering to trigger standard browser tooltips
                cursor: 'help',
                transition: 'transform 0.15s ease'
              }}
              title={`Click #${index + 1} at coordinates (${point.x}px, ${point.y}px)`}
              onMouseEnter={(e) => { e.target.style.transform = 'translate(-50%, -50%) scale(1.4)'; }}
              onMouseLeave={(e) => { e.target.style.transform = 'translate(-50%, -50%) scale(1)'; }}
            />
          ))}
        </div>
      </div>

      <div
        style={{
          marginTop: '1.25rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          padding: '0.5rem 0.25rem'
        }}
      >
        <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          📊 Captured Click Volume: <strong style={{ color: '#d946ef' }}>{coordinates.length} clicks</strong>
        </span>
        <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          💡 Hover cursor over coordinates to view exact pixel coordinates.
        </span>
      </div>
    </div>
  );
};

export default HeatmapCanvas;
