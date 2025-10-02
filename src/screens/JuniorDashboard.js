import React from 'react';
import { useNavigate } from 'react-router-dom';
import './JuniorDashboard.css';

function JuniorDashboard() {
  const navigate = useNavigate();

  const handleUploadClick = () => {
    navigate('/junior/upload');
  };

  const handleReportClick = (reportId) => {
    navigate(`/junior/report/${reportId}`);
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

      <div className="dashboard-main">
        <div className="upload-section">
          <button className="btn-upload" onClick={handleUploadClick}>
            <span className="upload-icon">+</span>
            Upload New UFDR
          </button>
        </div>

        <div className="search-section">
          <div className="search-bar">
            <input
              type="text"
              placeholder="e.g., 'Find chats with crypto addresses'"
              className="search-input"
            />
            <button className="btn-search">Search</button>
          </div>
        </div>

        <div className="drafts-section">
          <h2>My Recent Drafts</h2>
          <div className="drafts-list">
            <div className="draft-item" onClick={() => handleReportClick('CASE-001')}>
              <div className="draft-info">
                <span className="draft-id">Report #CASE-001</span>
                <span className="draft-divider">|</span>
                <span className="draft-status status-draft">
                  <span className="status-indicator"></span>
                  Draft
                </span>
              </div>
              <div className="draft-arrow">→</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default JuniorDashboard;