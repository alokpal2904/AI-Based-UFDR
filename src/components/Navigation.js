import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Navigation.css';

function Navigation({ userRole }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div>
          <div className="nav-logo">
            <h1>UFDR AI Analyst</h1>
          </div>
          <div className="nav-links">
          <Link
            to={userRole === 'junior' ? '/junior/home' : '/senior/home'}
            className={location.pathname.includes('/home') ? 'nav-link active' : 'nav-link'}
          >
            Home
          </Link>
          
          {userRole === 'junior' && (
            <>
              <Link
                to="/junior/investigation"
                className={location.pathname.includes('/investigation') ? 'nav-link active' : 'nav-link'}
              >
                Investigation Agent
              </Link>
            </>
          )}
          
          {userRole === 'senior' && (
            <>
              <Link
                to="/senior/review"
                className={location.pathname.includes('/review') ? 'nav-link active' : 'nav-link'}
              >
                Review Cases
              </Link>
            </>
          )}
          </div>
        </div>

        <button className="btn-logout-nav" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}

export default Navigation;