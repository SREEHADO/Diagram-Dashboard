import React, { useState } from 'react';
import './index.css'; // Import standard CSS

const DiagramViewer = ({ image }) => {
  const [scale, setScale] = useState(1);

  // Requirement: Show placeholder if no image is uploaded [cite: 13]
  if (!image) {
    return (
      <div className="viewer-placeholder">
        Upload a diagram to view
      </div>
    );
  }

  return (
    <div className="viewer-container">
      {/* Requirement: Zoom In, Zoom Out, and Reset buttons [cite: 18-20] */}
      <div className="controls-overlay">
        <button className="control-btn" onClick={() => setScale(s => s + 0.2)}>
          Zoom In
        </button>
        <button className="control-btn" onClick={() => setScale(s => Math.max(1, s - 0.1))}>
          Zoom Out
        </button>

        
        <button className="control-btn" onClick={() => setScale(1)}>
          Reset
        </button>
      </div>
      
      {/* Requirement: Zoom functionality using CSS transform  */}
      <div 
        className="image-stage" 
        style={{ transform: `scale(${scale})` }}
      >
        <img 
          src={image} 
          alt="Diagram Preview" 
          className="diagram-image" 
        />
      </div>
    </div>
  );
};

export default DiagramViewer;