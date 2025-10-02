import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './UploadEvidence.css';

function UploadEvidence() {
  const navigate = useNavigate();
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    // Handle file drop
  };

  const handleCancel = () => {
    navigate('/junior/dashboard');
  };

  const handleUpload = () => {
    navigate('/junior/query');
  };

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Welcome, Officer Alex</h1>
          <button className="btn-logout" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <div className="upload-container">
        <h2 className="upload-title">Upload Evidence</h2>
        
        <div
          className={`dropzone ${dragActive ? 'active' : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <div className="dropzone-content">
            <div className="upload-icon-large">📁</div>
            <p className="dropzone-text">Drag UFDR file here</p>
            <p className="dropzone-or">or</p>
            <label className="browse-link">
              Browse files
              <input type="file" style={{ display: 'none' }} />
            </label>
          </div>
        </div>

        <div className="upload-actions">
          <button className="btn btn-cancel" onClick={handleCancel}>
            Cancel
          </button>
          <button className="btn btn-upload-process" onClick={handleUpload}>
            Upload & Process
          </button>
        </div>
      </div>
    </div>
  );
}

export default UploadEvidence;