import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ApprovalConfirmation.css';

function ApprovalConfirmation() {
  const navigate = useNavigate();

  const handleBackToDashboard = () => {
    navigate('/senior/dashboard');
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

      <div className="confirmation-container">
        <div className="confirmation-card">
          <div className="success-icon">✅</div>
          <h2 className="confirmation-title">Success!</h2>
          <p className="confirmation-message">
            Report #CASE-001 has been successfully approved and digitally signed.
          </p>
          <button className="btn btn-back" onClick={handleBackToDashboard}>
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

export default ApprovalConfirmation;