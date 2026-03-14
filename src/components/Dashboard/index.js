import React, { useState, useEffect } from 'react';
import './index.css'
import  fetchComponents  from '../FetchComponents';

const Dashboard = () => {
  const [image, setImage] = useState(null);
  const [components, setComponents] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    fetchComponents().then(setComponents);
  }, []);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) setImage(URL.createObjectURL(file));
  };

  return (
    <div className="dashboard-container">
      {/* Upload Section [cite: 9, 12] */}
      <div className="upload-section">
        <input type="file" onChange={handleImageUpload} id="upload" hidden />
        <label htmlFor="upload" style={{ cursor: 'pointer', color: 'blue' }}>
          {image ? "Replace Diagram" : "Upload Diagram (PNG/JPG)"}
        </label>
      </div>

      <div className="main-layout">
        {/* Diagram Viewer [cite: 16, 17] */}
        <div className="viewer-container">
          <div style={{ position: 'absolute', zIndex: 10, padding: '10px' }}>
            <button style={{height:'30px',width:'100px',backgroundColor:'yellowgreen',borderRadius:'15px'}} onClick={() => setScale(s =>s + 0.1)}>Zoom +</button>
            <button style={{height:'30px',width:'100px',backgroundColor:'yellow',borderRadius:'15px'}} onClick={() => setScale(s => Math.max(0.1, s - 1))}>Zoom -</button>
            <button style={{height:'30px',width:'100px',backgroundColor:'lightblue',borderRadius:'15px'}} onClick={() => setScale(1)}>Reset</button>
          </div>
          
          <div className="image-wrapper" style={{ transform: `scale(${scale})` }}>
            {image ? <img src={image} alt="Circuit" style={{ maxWidth: '100%' }} /> : "No image uploaded"}
          </div>
        </div>

        {/* Component List Sidebar [cite: 22, 27] */}
        <div className="sidebar">
          <h3>Components</h3>
          <ul>
            {components.map(item => (
              <li 
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                className={`component-item ${selectedId === item.id ? 'selected' : ''}`}
              >
                {item.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;