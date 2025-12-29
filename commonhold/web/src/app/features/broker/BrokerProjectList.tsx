import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePublicProjects } from '../../hooks/useProjects';

export function BrokerProjectList() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  // Use the same hook as buyer components
  const { projects, loading, error } = usePublicProjects();

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || project.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getMainImage = (images?: string[]) => {
    return images && images.length > 0 
      ? images[0] 
      : 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80';
  };

  if (loading) {
    return (
      <div className="relative flex size-full min-h-screen flex-col bg-[var(--background-color)] items-center justify-center">
        <div className="text-white text-lg">Loading projects...</div>
        <div className="mt-4 animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="relative flex size-full min-h-screen flex-col bg-[var(--background-color)] items-center justify-center">
        <div className="text-red-400 text-lg mb-4">Failed to load projects</div>
        <div className="text-gray-400 text-sm mb-4">{error}</div>
        <button 
          onClick={() => window.location.reload()} 
          className="bg-[var(--primary-color)] text-[var(--text-dark-color)] px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="relative flex size-full min-h-screen flex-col bg-[var(--background-color)]">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[var(--background-color)]/80 backdrop-blur-sm">
        <div className="flex items-center p-4 pb-2 justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate('/broker')}
              className="text-white hover:bg-white/10 transition-colors rounded-full p-2"
            >
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <h1 className="text-white text-xl font-bold leading-tight tracking-[-0.015em]">
              My Projects
            </h1>
          </div>
          <button 
            onClick={() => navigate('/broker/projects/new')}
            className="bg-[var(--primary-color)] text-[var(--text-dark-color)] px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            Add Project
          </button>
        </div>
      </header>

      {/* Search and Filters */}
      <div className="px-4 py-3">
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          {/* Search */}
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full h-12 px-4 bg-[var(--input-background-color)] text-white rounded-full border-none outline-none placeholder-gray-400"
            />
          </div>
          
          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-12 px-4 bg-[var(--input-background-color)] text-white rounded-lg border-none outline-none"
          >
            <option>All</option>
            <option>DRAFT</option>
            <option>ACTIVE</option>
            <option>FOR_SALE</option>
            <option>NEW</option>
            <option>POPULAR</option>
            <option>SOLD</option>
            <option>CANCELLED</option>
          </select>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-grow p-4">
        {filteredProjects.length === 0 ? (
          <div className="bg-[var(--input-background-color)] p-8 rounded-xl text-center">
            <h2 className="text-white text-lg font-semibold mb-2">
              {projects.length === 0 ? 'No Projects Yet' : 'No Projects Found'}
            </h2>
            <p className="text-gray-400 mb-4">
              {projects.length === 0 
                ? 'Create your first project to get started.' 
                : 'Try adjusting your search or filter criteria.'}
            </p>
            <button 
              onClick={() => navigate('/broker/projects/new')}
              className="bg-[var(--primary-color)] text-[var(--text-dark-color)] px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              Create Project
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <div 
                key={project.id} 
                className="bg-[var(--input-background-color)] rounded-xl overflow-hidden cursor-pointer hover:bg-gray-800/50 transition-colors"
                onClick={() => navigate(`/broker/projects/${project.id}`)}
              >
                {/* Project Image */}
                <div className="aspect-video bg-gray-700">
                  <img
                    src={getMainImage(project.images)}
                    alt={project.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80';
                    }}
                  />
                </div>

                {/* Project Info */}
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-white font-semibold text-lg">{project.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      project.status === 'ACTIVE' ? 'bg-green-600 text-white' :
                      project.status === 'DRAFT' ? 'bg-yellow-600 text-white' :
                      project.status === 'FOR_SALE' ? 'bg-blue-600 text-white' :
                      project.status === 'SOLD' ? 'bg-gray-600 text-white' :
                      'bg-gray-600 text-white'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  
                  <p className="text-gray-400 text-sm mb-2">{project.location}</p>
                  <p className="text-gray-300 text-sm mb-3 line-clamp-2">{project.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      project.type === 'RESIDENTIAL' ? 'bg-blue-600/20 text-blue-400' :
                      project.type === 'COMMERCIAL' ? 'bg-purple-600/20 text-purple-400' :
                      project.type === 'MIXED_USE' ? 'bg-green-600/20 text-green-400' :
                      'bg-gray-600/20 text-gray-400'
                    }`}>
                      {project.type}
                    </span>
                    <span className="text-gray-500 text-xs">
                      {new Date(project.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}