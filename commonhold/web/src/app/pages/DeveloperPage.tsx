import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GlobalHeader } from '../components/GlobalHeader';
import { useAuth } from '../hooks/useAuth';
import './DeveloperPage.css';

export function DeveloperPage() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // If user is logged in but not a developer, redirect to access denied page
    if (!loading && user && !user.hasRole?.('developer')) {
      navigate('/access-denied', { 
        state: { 
          message: 'Developer access required',
          requiredRole: 'developer',
          currentRole: user.getPrimaryRole?.() || 'unknown'
        }
      });
    }
  }, [user, loading, navigate]);

  // Show loading while checking authentication
  if (loading) {
    return (
      <div className="developer-page">
        <GlobalHeader />
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="developer-page">
      <GlobalHeader />
      {/* Hero Section */}
      <section className="developer-hero">
        <div className="hero-content">
          <h1 className="hero-title">Real Estate Developer Portal</h1>
          <p className="hero-subtitle">
            Submit new residential projects and manage your property developments
          </p>
          <Link to="/login?redirect=developer" className="cta-button">
            Login to Get Started
          </Link>
        </div>
        <div className="hero-image">
          <img src="/assets/developer-hero.jpg" alt="Construction and Development" />
        </div>
      </section>

      {/* Features Section */}
      <section className="developer-features">
        <div className="features-container">
          <h2 className="features-title">Developer Tools & Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <span role="img" aria-label="Construction">🏗️</span>
              </div>
              <h3>Project Submission</h3>
              <p>Submit new residential projects with detailed specifications, floor plans, and pricing information.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <span role="img" aria-label="Analytics">📊</span>
              </div>
              <h3>Project Management</h3>
              <p>Track project status, manage buyer interest, and monitor sales progress in real-time.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <span role="img" aria-label="Money">💰</span>
              </div>
              <h3>Financial Tracking</h3>
              <p>Monitor revenue, track payments, and manage financial aspects of your developments.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <span role="img" aria-label="People">👥</span>
              </div>
              <h3>Buyer Management</h3>
              <p>Connect with potential buyers, manage inquiries, and facilitate purchase group formations.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="developer-benefits">
        <div className="benefits-container">
          <h2 className="benefits-title">Why Choose Our Platform?</h2>
          <div className="benefits-list">
            <div className="benefit-item">
              <span className="benefit-check">✓</span>
              <div>
                <h4>Streamlined Project Management</h4>
                <p>Manage all aspects of your developments from a single dashboard</p>
              </div>
            </div>
            <div className="benefit-item">
              <span className="benefit-check">✓</span>
              <div>
                <h4>Direct Buyer Access</h4>
                <p>Connect directly with interested buyers and purchase groups</p>
              </div>
            </div>
            <div className="benefit-item">
              <span className="benefit-check">✓</span>
              <div>
                <h4>Market Insights</h4>
                <p>Get valuable data and analytics about buyer preferences and market trends</p>
              </div>
            </div>
            <div className="benefit-item">
              <span className="benefit-check">✓</span>
              <div>
                <h4>Secure Transactions</h4>
                <p>Safe and secure platform for managing financial transactions</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="developer-cta">
        <div className="cta-container">
          <h2>Ready to Start Your Next Project?</h2>
          <p>Join our platform today and connect with potential buyers for your residential developments.</p>
          <Link to="/login?redirect=developer" className="cta-button-large">
            Access Developer Portal
          </Link>
        </div>
      </section>
    </div>
  );
}