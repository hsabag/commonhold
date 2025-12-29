import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProject } from '../../hooks/useProjects';

export function BrokerProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { project, loading, error } = useProject(id || '');

  if (loading) {
    return (
      <div className="relative flex size-full min-h-screen flex-col bg-[var(--background-color)] items-center justify-center">
        <div className="text-white text-lg">Loading project details...</div>
        <div className="mt-4 animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="relative flex size-full min-h-screen flex-col bg-[var(--background-color)] items-center justify-center">
        <div className="text-red-400 text-lg mb-4">Failed to load project details</div>
        <div className="text-gray-400 text-sm mb-4">{error || 'Project not found'}</div>
        <button 
          onClick={() => navigate('/broker/projects/list')} 
          className="px-4 py-2 bg-[var(--primary-color)] text-[var(--text-dark-color)] rounded-lg hover:opacity-90"
        >
          Back to Projects
        </button>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE': return 'bg-green-600/80';
      case 'DRAFT': return 'bg-yellow-600/80';
      case 'FOR_SALE': return 'bg-blue-600/80';
      case 'SOLD': return 'bg-gray-600/80';
      case 'NEW': return 'bg-emerald-600/80';
      case 'POPULAR': return 'bg-purple-600/80';
      default: return 'bg-gray-600/80';
    }
  };

  const formatPrice = (price?: number, currency?: string) => {
    if (!price) return 'Price on request';
    return `Starting at ${currency || '$'}${price.toLocaleString()}`;
  };

  const getMainImage = (images?: string[]) => {
    return images && images.length > 0 
      ? images[0] 
      : 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80';
  };

  return (
    <div className="relative flex size-full min-h-screen flex-col bg-[var(--background-color)]">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[var(--background-color)]/80 backdrop-blur-sm">
        <div className="flex items-center p-4 pb-2 justify-between">
          <button 
            onClick={() => navigate('/broker/projects/list')}
            className="flex items-center text-white hover:bg-white/10 transition-colors rounded-full p-2"
          >
            <span className="material-symbols-outlined" style={{fontSize: '24px'}}>arrow_back</span>
          </button>
          <h1 className="text-white text-xl font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">
            Project Details
          </h1>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => navigate(`/broker/projects/${id}/edit`)}
              className="bg-[var(--input-background-color)] text-white px-4 py-2 rounded-lg font-semibold hover:bg-gray-800/50 transition-colors"
            >
              Edit
            </button>
            <button 
              onClick={() => navigate(`/broker/purchase-groups/new?projectId=${id}`)}
              className="bg-[var(--primary-color)] text-[var(--text-dark-color)] px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              Create Group
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {/* Hero Image */}
        <div className="relative h-64 md:h-80 bg-gray-800">
          <img
            src={getMainImage(project.images)}
            alt={project.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80';
            }}
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center gap-2 mb-2">
              <span className={`px-3 py-1 rounded-full text-sm font-medium text-white ${getStatusColor(project.status)}`}>
                {project.status}
              </span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                project.type === 'RESIDENTIAL' ? 'bg-blue-600/20 text-blue-400' :
                project.type === 'COMMERCIAL' ? 'bg-purple-600/20 text-purple-400' :
                project.type === 'MIXED_USE' ? 'bg-green-600/20 text-green-400' :
                'bg-gray-600/20 text-gray-400'
              }`}>
                {project.type}
              </span>
            </div>
            <h1 className="text-white text-2xl font-bold mb-1">{project.name}</h1>
            <p className="text-gray-200 text-sm">{project.location}</p>
          </div>
        </div>

        {/* Project Information */}
        <div className="p-4 space-y-6">
          {/* Price and Basic Info */}
          <div className="bg-[var(--input-background-color)] p-4 rounded-xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <h3 className="text-gray-400 text-sm font-medium mb-1">Price Range</h3>
                <p className="text-white text-lg font-semibold">{formatPrice(project.startingPrice, project.currency)}</p>
              </div>
              <div>
                <h3 className="text-gray-400 text-sm font-medium mb-1">Project Type</h3>
                <p className="text-white text-lg font-semibold">{project.type}</p>
              </div>
              <div>
                <h3 className="text-gray-400 text-sm font-medium mb-1">Status</h3>
                <p className="text-white text-lg font-semibold">{project.status}</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-[var(--input-background-color)] p-4 rounded-xl">
            <h3 className="text-white text-lg font-semibold mb-3">Description</h3>
            <p className="text-gray-300 leading-relaxed">{project.description}</p>
          </div>

          {/* Purchase Groups Summary */}
          <div className="bg-[var(--input-background-color)] p-4 rounded-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white text-lg font-semibold">Purchase Groups</h3>
              <button 
                onClick={() => navigate(`/broker/purchase-groups/new?projectId=${id}`)}
                className="bg-[var(--primary-color)] text-[var(--text-dark-color)] px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity text-sm"
              >
                Create New Group
              </button>
            </div>
            
            {/* This would show existing purchase groups for this project */}
            <div className="text-center py-8 text-gray-400">
              <span className="material-symbols-outlined text-4xl mb-2 block">groups</span>
              <p>No purchase groups created yet</p>
              <p className="text-sm">Create a purchase group to start organizing buyers for this project</p>
            </div>
          </div>

          {/* Additional Images */}
          {project.images && project.images.length > 1 && (
            <div className="bg-[var(--input-background-color)] p-4 rounded-xl">
              <h3 className="text-white text-lg font-semibold mb-3">Project Gallery</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {project.images.slice(1).map((image, index) => (
                  <div key={index} className="aspect-video bg-gray-800 rounded-lg overflow-hidden">
                    <img
                      src={image}
                      alt={`${project.name} view ${index + 2}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80';
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col md:flex-row gap-4">
            <button 
              onClick={() => navigate(`/broker/projects/${id}/edit`)}
              className="flex-1 bg-[var(--input-background-color)] text-white py-3 px-6 rounded-lg font-semibold hover:bg-gray-800/50 transition-colors flex items-center justify-center"
            >
              <span className="material-symbols-outlined mr-2">edit</span>
              Edit Project
            </button>
            <button 
              onClick={() => navigate(`/broker/purchase-groups/new?projectId=${id}`)}
              className="flex-1 bg-[var(--primary-color)] text-[var(--text-dark-color)] py-3 px-6 rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center justify-center"
            >
              <span className="material-symbols-outlined mr-2">add</span>
              Create Purchase Group
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}