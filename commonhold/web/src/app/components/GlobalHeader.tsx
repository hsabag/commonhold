import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import './GlobalHeader.css';

export function GlobalHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'developer':
        return '🏗️';
      case 'broker':
        return '🤝';
      case 'buyer':
        return '🏠';
      default:
        return '👤';
    }
  };

  const getRoleDisplayName = (role: string) => {
    switch (role) {
      case 'developer':
        return 'Developer';
      case 'broker':
        return 'Broker';
      case 'buyer':
        return 'Buyer';
      default:
        return 'User';
    }
  };

  return (
    <header className="global-header">
      <div className="header-container">
        {/* Left - Hamburger Menu and Auth Status */}
        <div className="left-section">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="hamburger-button"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
              <path fill="#303030" fillRule="evenodd" d="M4 11h16c.667 0 .667 1 0 1H4c-.667 0-.667-1 0-1zm0 6h16c.667 0 .667 1 0 1H4c-.667 0-.667-1 0-1zM4 5h16c.667 0 .667 1 0 1H4c-.667 0-.667-1 0-1z"></path>
            </svg>
          </button>
          
          {user ? (
            <div className="user-info">
              <div className="user-details">
                <span className="user-role-icon" role="img" aria-label={getRoleDisplayName(user.getPrimaryRole?.() || 'user')}>
                  {getRoleIcon(user.getPrimaryRole?.() || 'user')}
                </span>
                <div className="user-text">
                  <span className="user-name">{user.name}</span>
                  <span className="user-role">{getRoleDisplayName(user.getPrimaryRole?.() || 'user')}</span>
                </div>
              </div>
              <button onClick={logout} className="logout-button-small">
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="login-button">
              Login
            </Link>
          )}
        </div>

        {/* Spacer to push logo to the right */}
        <div className="spacer"></div>

        {/* Right - Navigation */}
        <nav className="nav-container">
          <Link to="/projects" className="nav-button">
            Projects
          </Link>
          <Link to="/broker" className="nav-button">
            Broker
          </Link>
          <Link to="/developer" className="nav-button">
            Developer
          </Link>
        </nav>
        
        {/* Right - Logo */}
        <div className="logo-container">
          <img src="/assets/shared-home.png" alt="Shared Home Logo" className="logo-image" />
          <Link to="/" className="logo-text">
            Shared Home
          </Link>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="mobile-menu md-hidden">
          <div className="mobile-menu-container">
            <Link
              to="/projects"
              className="mobile-menu-link"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Projects
            </Link>
            <Link
              to="/broker"
              className="mobile-menu-link"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Broker
            </Link>
            <Link
              to="/developer"
              className="mobile-menu-link"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Developer
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}