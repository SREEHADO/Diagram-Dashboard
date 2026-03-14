// src/components/ComponentList/index.jsx
import React from 'react';
import './ComponentList.css'; // Import the new CSS file

const ComponentList = ({ components, selectedId, onSelect }) => {
  return (
    <div className="component-list-container">
      <h2 className="list-title">Detected Components</h2>
      
      {/* List of components using mock data [cite: 23, 27] */}
      <ul className="component-ul">
        {components.map((comp) => (
          <li
            key={comp.id}
            onClick={() => onSelect(comp.id)}
            /* Requirement: Highlight selected component  */
            className={`component-item ${selectedId === comp.id ? 'selected' : ''}`}
          >
            <div className="item-content">
              <span className="comp-name">{comp.name}</span>
              <span className="comp-id">ID: {comp.id}</span>
            </div>
          </li>
        ))}
      </ul>

      {components.length === 0 && (
        <p className="loading-text">Loading components...</p>
      )}
    </div>
  );
};

export default ComponentList;