import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navigation from '../components/Navigation';
import './Home.css';

function Home({ userRole = 'junior' }) {
  const navigate = useNavigate();

  const cases = [
    {
      id: 'CASE-001',
      title: 'Cryptocurrency Transaction Investigation',
      status: 'In Progress',
      date: '2024-01-15',
      officer: 'Officer Alex',
      priority: 'High',
      description: 'Investigation of suspicious BTC transactions involving multiple wallets.'
    },
    {
      id: 'CASE-002',
      title: 'Social Media Fraud Case',
      status: 'Pending Review',
      date: '2024-01-14',
      officer: 'Officer Alex',
      priority: 'Medium',
      description: 'Analysis of fraudulent activities on social media platforms.'
    },
    {
      id: 'CASE-003',
      title: 'Email Phishing Investigation',
      status: 'Completed',
      date: '2024-01-10',
      officer: 'Officer Sarah',
      priority: 'Low',
      description: 'Investigation of phishing emails targeting corporate employees.'
    }
  ];

  const handleViewCase = (caseId) => {
    navigate(`/junior/report/${caseId}`);
  };

  const handleStartInvestigation = () => {
    navigate('/junior/investigation');
  };

  return (
    <div className="home-container">
      <Navigation userRole={userRole} />
      
      <div className="home-content">
        <div className="home-header">
          <div>
            <h1>Welcome, {userRole === 'junior' ? 'Officer Alex' : 'Approver Sarah'}</h1>
            <p className="home-subtitle">Digital Forensics Investigation Dashboard</p>
          </div>
          {userRole === 'junior' && (
            <button className="btn-new-investigation" onClick={handleStartInvestigation}>
              + New Investigation
            </button>
          )}
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#ebf8ff' }}>📊</div>
            <div className="stat-info">
              <h3>Total Cases</h3>
              <p className="stat-number">24</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#fef3c7' }}>⏳</div>
            <div className="stat-info">
              <h3>In Progress</h3>
              <p className="stat-number">8</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#d1fae5' }}>✅</div>
            <div className="stat-info">
              <h3>Completed</h3>
              <p className="stat-number">14</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#fed7d7' }}>🔴</div>
            <div className="stat-info">
              <h3>High Priority</h3>
              <p className="stat-number">2</p>
            </div>
          </div>
        </div>

        <div className="cases-section">
          <h2>Recent Cases</h2>
          <div className="cases-grid">
            {cases.map((caseItem) => (
              <div key={caseItem.id} className="case-card" onClick={() => handleViewCase(caseItem.id)}>
                <div className="case-header">
                  <h3>{caseItem.id}</h3>
                  <span className={`priority-badge priority-${caseItem.priority.toLowerCase()}`}>
                    {caseItem.priority}
                  </span>
                </div>
                <h4 className="case-title">{caseItem.title}</h4>
                <p className="case-description">{caseItem.description}</p>
                <div className="case-footer">
                  <div className="case-meta">
                    <span className="case-date">📅 {caseItem.date}</span>
                    <span className="case-officer">👤 {caseItem.officer}</span>
                  </div>
                  <span className={`status-badge status-${caseItem.status.toLowerCase().replace(' ', '-')}`}>
                    {caseItem.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;