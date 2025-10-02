import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './QueryResults.css';

function QueryResults() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('summary');

  const handleGenerateReport = () => {
    navigate('/junior/report/CASE-001');
  };

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Investigation Results</h1>
          <button className="btn-logout" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <div className="query-container">
        <div className="results-container">
          <div className="tabs">
            <button
              className={`tab ${activeTab === 'summary' ? 'active' : ''}`}
              onClick={() => setActiveTab('summary')}
            >
              Summary
            </button>
            <button
              className={`tab ${activeTab === 'evidence' ? 'active' : ''}`}
              onClick={() => setActiveTab('evidence')}
            >
              Evidence
            </button>
            <button
              className={`tab ${activeTab === 'graph' ? 'active' : ''}`}
              onClick={() => setActiveTab('graph')}
            >
              Relationships
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'summary' ? (
              <div className="summary-view">
                <h3>Analysis Summary</h3>
                <p>Based on the uploaded UFDR file and your queries, here is a summary of key findings:</p>
                <ul>
                  <li>UFDR file processed successfully with multiple data chunks analyzed.</li>
                  <li>AI assistant identified relevant information based on your investigation queries.</li>
                  <li>Key evidence extracted and ready for report generation.</li>
                  <li>No critical errors detected during processing.</li>
                </ul>
                <div className="summary-stats">
                  <div className="stat-item">
                    <h4>Files Processed</h4>
                    <p>1 UFDR file</p>
                  </div>
                  <div className="stat-item">
                    <h4>Queries Analyzed</h4>
                    <p>Multiple AI interactions</p>
                  </div>
                  <div className="stat-item">
                    <h4>Evidence Found</h4>
                    <p>Ready for review</p>
                  </div>
                </div>
              </div>
            ) : activeTab === 'evidence' ? (
              <div className="evidence-view">
                <h3>Extracted Evidence</h3>
                <p>Review the key evidence identified from your AI queries:</p>
                <div className="evidence-list">
                  <div className="evidence-item">
                    <h4>Communication Analysis</h4>
                    <p>AI identified relevant conversations and patterns based on your queries.</p>
                  </div>
                  <div className="evidence-item">
                    <h4>Data Patterns</h4>
                    <p>Transaction patterns, user interactions, and other relevant data extracted.</p>
                  </div>
                  <div className="evidence-item">
                    <h4>Timeline</h4>
                    <p>Chronological view of events based on the UFDR data.</p>
                  </div>
                </div>
                <p className="evidence-note">For detailed query responses, refer to the AI Assistant chat history.</p>
              </div>
            ) : (
              <div className="graph-view">
                <div className="graph-placeholder">
                  <div className="graph-info">
                    <h3>Relationship Analysis</h3>
                    <p>Graph visualization of user connections and data relationships will be generated based on your investigation findings.</p>
                    <p>Currently, detailed graph data is being prepared from the AI analysis.</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="generate-report-section">
            <button className="btn-generate-report" onClick={handleGenerateReport}>
              Generate Full Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default QueryResults;