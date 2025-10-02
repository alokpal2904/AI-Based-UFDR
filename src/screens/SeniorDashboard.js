import React from 'react';
import { useNavigate } from 'react-router-dom';
import './SeniorDashboard.css';

function SeniorDashboard() {
  const navigate = useNavigate();

  const handleReportClick = (reportId) => {
    navigate(`/senior/review/${reportId}`);
  };

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Welcome, Approver Sarah</h1>
          <button className="btn-logout" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <div className="dashboard-main">
        <div className="notification-card">
          <div className="notification-icon">📋</div>
          <div className="notification-content">
            <h2>Reports Pending Approval</h2>
            <div className="pending-count">1</div>
          </div>
        </div>

        <div className="submissions-section">
          <h2>Recent Submissions</h2>
          <div className="submissions-list">
            <div className="submission-item" onClick={() => handleReportClick('CASE-001')}>
              <div className="submission-info">
                <span className="submission-id">Report #CASE-001</span>
                <span className="submission-by">by Officer Alex</span>
                <span className="draft-divider">|</span>
                <span className="submission-status status-pending">
                  <span className="status-indicator"></span>
                  Pending Approval
                </span>
              </div>
              <div className="submission-arrow">→</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SeniorDashboard;