import React from 'react';
import './UploadBox.css';

const UploadBox = ({ setImage, setFileName, fileName }) => {
  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Set the file name for display 
      setFileName(file.name); 
      // Create a preview URL for the viewer [cite: 13]
      setImage(URL.createObjectURL(file)); 
    }
  };

  return (
    <div className="upload-box-container">
      {/* Hidden file input supporting PNG/JPG [cite: 10] */}
      <input 
        type="file" 
        accept="image/png, image/jpeg" 
        onChange={handleUpload} 
        className="file-input-hidden" 
        id="fileInput" 
      />
      
      {/* Label acts as the styled button [cite: 12] */}
      <label htmlFor="fileInput" className="upload-label">
        {fileName ? 'Replace Image' : 'Upload Diagram'} 
      </label>

      {/* Display uploaded file name  */}
      {fileName && (
        <p className="file-name-display">
          Current file: <strong>{fileName}</strong>
        </p>
      )}
    </div>
  );
};

export default UploadBox;