import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './DeveloperDashboard.css';

interface User {
  id: string;
  email: string;
  role: string;
  name: string;
}

interface Project {
  id: string;
  name: string;
  location: string;
  status: 'planning' | 'construction' | 'ready' | 'sold';
  units: number;
  soldUnits: number;
  totalValue: number;
}

export function DeveloperDashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserAndProjects = async () => {
      try {
        // TODO: Replace with actual API calls
        // const userResponse = await fetch('/api/auth/me');
        // const userData = await userResponse.json();
        
        // For now, redirect to login since no API is implemented
        navigate('/login?message=API integration required');
        
        // if (userData.role !== 'developer') {
        //   navigate('/login');
        //   return;
        // }
        
        // setUser(userData);
        
        // const projectsResponse = await fetch('/api/projects');
        // const projectsData = await projectsResponse.json();
        // setProjects(projectsData);
        
      } catch (error) {
        console.error('Failed to fetch data:', error);
        navigate('/login');
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserAndProjects();
  }, [navigate, setProjects, setIsLoading]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'planning': return '#f59e0b';
      case 'construction': return '#3b82f6';
      case 'ready': return '#10b981';
      case 'sold': return '#6b7280';
      default: return '#6b7280';
    }
  };

  const totalUnits = projects.reduce((sum, project) => sum + project.units, 0);
  const totalSoldUnits = projects.reduce((sum, project) => sum + project.soldUnits, 0);
  const totalValue = projects.reduce((sum, project) => sum + project.totalValue, 0);

  if (isLoading) {
    return (
      <div className="loading-container">
        <div>Loading dashboard...</div>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect to login
  }

  return (
    <div className="developer-dashboard">
      {/* Dashboard Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="welcome-section">
            <h1>Welcome back, {user.name}</h1>
            <p>Developer Dashboard</p>
          </div>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
      </header>

      {/* Stats Overview */}
      <section className="stats-section">
        <div className="stats-container">
          <div className="stat-card">
            <div className="stat-icon">
              <span role="img" aria-label="Building">🏢</span>
            </div>
            <div className="stat-content">
              <h3>{projects.length}</h3>
              <p>Active Projects</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <span role="img" aria-label="House">🏠</span>
            </div>
            <div className="stat-content">
              <h3>{totalUnits}</h3>
              <p>Total Units</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <span role="img" aria-label="Check mark">✅</span>
            </div>
            <div className="stat-content">
              <h3>{totalSoldUnits}</h3>
              <p>Units Sold</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <span role="img" aria-label="Money">💰</span>
            </div>
            <div className="stat-content">
              <h3>₪{(totalValue / 1000000).toFixed(1)}M</h3>
              <p>Total Value</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="projects-section">
        <div className="section-header">
          <h2>Your Projects</h2>
          <button className="add-project-button">
            + Add New Project
          </button>
        </div>

        {projects.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-content">
              <h3>No Projects Yet</h3>
              <p>You haven't created any projects yet. Start by adding your first development project.</p>
              <button className="add-project-button">
                + Add Your First Project
              </button>
            </div>
          </div>
        ) : (
          <div className="projects-grid">
            {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-header">
                <h3>{project.name}</h3>
                <div 
                  className="project-status"
                  style={{ backgroundColor: getStatusColor(project.status) }}
                >
                  {project.status}
                </div>
              </div>
              <div className="project-details">
                <p className="project-location">
                  <span role="img" aria-label="Location">📍</span> {project.location}
                </p>
                <div className="project-stats">
                  <div className="project-stat">
                    <span>Units:</span>
                    <span>{project.units}</span>
                  </div>
                  <div className="project-stat">
                    <span>Sold:</span>
                    <span>{project.soldUnits}</span>
                  </div>
                  <div className="project-stat">
                    <span>Value:</span>
                    <span>₪{(project.totalValue / 1000000).toFixed(1)}M</span>
                  </div>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill"
                    style={{ 
                      width: `${(project.soldUnits / project.units) * 100}%` 
                    }}
                  ></div>
                </div>
                <p className="progress-text">
                  {Math.round((project.soldUnits / project.units) * 100)}% sold
                </p>
              </div>
              <div className="project-actions">
                <button className="action-button primary">View Details</button>
                <button className="action-button secondary">Edit</button>
              </div>
            </div>
          ))}
          </div>
        )}
      </section>

      {/* Quick Actions */}
      <section className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="actions-grid">
          <button className="action-card">
            <span className="action-icon" role="img" aria-label="Analytics">📊</span>
            <span>View Analytics</span>
          </button>
          <button className="action-card">
            <span className="action-icon" role="img" aria-label="Messages">💬</span>
            <span>Buyer Messages</span>
          </button>
          <button className="action-card">
            <span className="action-icon" role="img" aria-label="Reports">📋</span>
            <span>Generate Reports</span>
          </button>
          <button className="action-card">
            <span className="action-icon" role="img" aria-label="Settings">⚙️</span>
            <span>Settings</span>
          </button>
        </div>
      </section>
    </div>
  );
}