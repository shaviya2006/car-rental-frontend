import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Navbar.css';

function Navbar({ isLoggedIn, user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user');
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="navbar-logo">🚗 CarRent</h1>

        <div className="navbar-links">
          {isLoggedIn ? (
            <>
              <span className="user-name">Hello, {user?.name}</span>
              <button onClick={() => navigate('/bookings')} className="nav-button">
                My Bookings
              </button>
              {user?.role === 'ADMIN' && (
                <button onClick={() => navigate('/admin')} className="nav-button">
                  Admin
                </button>
              )}
              <button onClick={handleLogout} className="nav-button logout">
                Logout
              </button>
            </>
          ) : (
            <>
              <button onClick={() => navigate('/login')} className="nav-button">
                Login
              </button>
              <button onClick={() => navigate('/register')} className="nav-button">
                Register
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;