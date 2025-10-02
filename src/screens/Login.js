import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleJuniorLogin = () => {
    navigate('/junior/home');
  };

  const handleSeniorLogin = () => {
    navigate('/senior/home');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>UFDR AI Analyst</h1>
          <p className="login-subtitle">Digital Forensics Investigation Tool</p>
        </div>
        
        <form className="login-form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>
          
          <div className="login-buttons">
            <button 
              type="button" 
              className="btn btn-junior"
              onClick={handleJuniorLogin}
            >
              Log In as Junior Officer
            </button>
            
            <button 
              type="button" 
              className="btn btn-senior"
              onClick={handleSeniorLogin}
            >
              Log In as Senior Approver
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;