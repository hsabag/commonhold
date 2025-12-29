import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { GlobalHeader } from '../components/GlobalHeader';
import './AccessDenied.css';

interface AccessDeniedState {
  message?: string;
  requiredRole?: string;
  currentRole?: string;
}

export function AccessDenied() {
  const location = useLocation();
  const state = location.state as AccessDeniedState | null;
  
  const message = state?.message || 'Access denied';
  const requiredRole = state?.requiredRole;
  const currentRole = state?.currentRole;

  return (
    <div className="access-denied-page">
      <GlobalHeader />
      
      <div className="access-denied-container">
        <div className="access-denied-content">
          <div className="access-denied-icon">
            <span role="img" aria-label="Access denied">🚫</span>
          </div>
          
          <h1 className="access-denied-title">You Don't Have Access Here</h1>
          
          <div className="access-denied-message">
            <p className="primary-message">{message}</p>
            
            {requiredRole && (
              <p className="role-info">
                This page requires <strong>{requiredRole}</strong> access.
              </p>
            )}
            
            {currentRole && currentRole !== 'unknown' && (
              <p className="current-role">
                Your current role: <strong>{currentRole}</strong>
              </p>
            )}
          </div>
          
          <div className="access-denied-actions">
            <Link to="/" className="btn-primary">
              Go to Homepage
            </Link>
            
            <Link to="/login" className="btn-secondary">
              Login with Different Account
            </Link>
            
            {requiredRole && (
              <div className="help-text">
                <p>
                  Need {requiredRole} access? 
                  <Link to="/contact" className="help-link"> Contact Support</Link>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}