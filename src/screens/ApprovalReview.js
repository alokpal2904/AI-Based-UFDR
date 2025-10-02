import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './ApprovalReview.css';

function ApprovalReview() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [signatureKey, setSignatureKey] = useState('');

  const handleReject = () => {
    navigate('/senior/dashboard');
  };

  const handleApprove = () => {
    navigate('/senior/confirmation');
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

      <div className="report-container">
        <div className="report-header">
          <h2>Review Report #{id}</h2>
          <div className="status-badge badge-pending">
            <span className="badge-icon">🟠</span>
            PENDING APPROVAL
          </div>
        </div>

        <div className="report-content">
          <section className="report-section">
            <h3>Investigation Query</h3>
            <div className="query-box">
              <p><strong>Search Query:</strong> chats with crypto addresses</p>
            </div>
          </section>

          <section className="report-section">
            <h3>Evidence Found</h3>
            
            <div className="evidence-item">
              <h4>Chat Messages</h4>
              <div className="evidence-content">
                <div className="chat-bubble-report chat-left">
                  <div className="chat-header">
                    <strong>John Doe</strong>
                    <span className="chat-time">10:23 AM</span>
                  </div>
                  <p>Hey, did you check the latest transaction?</p>
                </div>

                <div className="chat-bubble-report chat-right">
                  <div className="chat-header">
                    <strong>Alex Smith</strong>
                    <span className="chat-time">10:25 AM</span>
                  </div>
                  <p>Yes, I'm reviewing it now. Looks suspicious.</p>
                </div>

                <div className="chat-bubble-report chat-left">
                  <div className="chat-header">
                    <strong>John Doe</strong>
                    <span className="chat-time">10:27 AM</span>
                  </div>
                  <p>
                    Send <span className="highlight">0.5 BTC to 1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa</span> as soon as possible.
                  </p>
                </div>

                <div className="chat-bubble-report chat-right">
                  <div className="chat-header">
                    <strong>Alex Smith</strong>
                    <span className="chat-time">10:28 AM</span>
                  </div>
                  <p>Got it, processing now.</p>
                </div>
              </div>
            </div>

            <div className="evidence-item">
              <h4>Key Findings</h4>
              <ul className="findings-list">
                <li>Cryptocurrency wallet address detected in conversation</li>
                <li>Transaction amount: 0.5 BTC</li>
                <li>Wallet address: 1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa</li>
                <li>Timestamp: 10:27 AM</li>
              </ul>
            </div>
          </section>

          <section className="report-section">
            <h3>Analysis Summary</h3>
            <p className="summary-text">
              The investigation revealed suspicious cryptocurrency-related communications between two individuals. 
              A specific Bitcoin wallet address was identified along with a transaction request for 0.5 BTC. 
              This evidence warrants further investigation and approval for formal documentation.
            </p>
          </section>
        </div>

        <div className="approval-section">
          <h3>Digital Signature</h3>
          <div className="signature-input-group">
            <label htmlFor="signature">Enter Digital Signature Key Password</label>
            <input
              type="password"
              id="signature"
              value={signatureKey}
              onChange={(e) => setSignatureKey(e.target.value)}
              placeholder="Enter your signature key"
              className="signature-input"
            />
          </div>

          <div className="approval-actions">
            <button className="btn btn-reject" onClick={handleReject}>
              Reject
            </button>
            <button className="btn btn-approve" onClick={handleApprove}>
              Approve & Sign
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ApprovalReview;