import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProject } from '../../hooks/useProjects';

export function ProjectDetail() {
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
          onClick={() => navigate('/buyer/browse')} 
          className="px-4 py-2 bg-[var(--primary-color)] text-[var(--text-dark-color)] rounded-lg hover:opacity-90"
        >
          Back to Browse
        </button>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'NEW': return 'bg-green-600/80';
      case 'POPULAR': return 'bg-yellow-600/80';
      case 'FOR_SALE': return 'bg-blue-600/80';
      case 'ACTIVE': return 'bg-emerald-600/80';
      case 'SOLD': return 'bg-red-600/80';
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
            onClick={() => navigate('/buyer/browse')}
            className="flex items-center text-white hover:bg-white/10 transition-colors rounded-full p-2"
          >
            <span className="material-symbols-outlined" style={{fontSize: '24px'}}>arrow_back</span>
          </button>
          <h1 className="text-white text-xl font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
            Project Details
          </h1>
          <div className="w-10"></div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow p-4 space-y-6">
        {/* Hero Image */}
        <div className="relative overflow-hidden rounded-xl h-[300px] bg-gray-800">
          <img 
            src={getMainImage(project.images)}
            alt={project.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80';
            }}
          />
          <div className={`absolute top-4 right-4 ${getStatusColor(project.status)} text-white text-sm font-bold px-3 py-1 rounded-full z-10`}>
            {project.status.replace('_', ' ')}
          </div>
        </div>

        {/* Project Info */}
        <div className="space-y-4">
          <div>
            <h2 className="text-white text-2xl font-bold leading-tight mb-2">{project.name}</h2>
            <div className="flex items-center gap-4 text-gray-400 text-sm">
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined" style={{fontSize: '16px'}}>location_on</span>
                {project.location}
              </div>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined" style={{fontSize: '16px'}}>business</span>
                {project.type.replace('_', ' ')}
              </div>
            </div>
          </div>

          {/* Price */}
          <div className="bg-[var(--input-background-color)] p-4 rounded-xl">
            <div className="text-[var(--primary-color)] text-lg font-semibold mb-1">
              {formatPrice(project.startingPrice, project.currency)}
            </div>
            <div className="text-gray-400 text-sm">
              {project.totalUnits} total units • {project.availableUnits} available
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h3 className="text-white text-lg font-semibold">About this project</h3>
            <p className="text-gray-400 text-base leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Project Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[var(--input-background-color)] p-4 rounded-xl">
              <h4 className="text-white text-base font-semibold mb-2">Project Information</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Status:</span>
                  <span className="text-white">{project.status.replace('_', ' ')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Type:</span>
                  <span className="text-white">{project.type.replace('_', ' ')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Total Units:</span>
                  <span className="text-white">{project.totalUnits}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Available:</span>
                  <span className="text-white">{project.availableUnits}</span>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-[var(--input-background-color)] p-4 rounded-xl">
              <h4 className="text-white text-base font-semibold mb-2">Contact Information</h4>
              <div className="space-y-2 text-sm">
                {project.broker && (
                  <div>
                    <div className="text-gray-400 mb-1">Broker:</div>
                    <div className="text-white">
                      {project.broker.firstName} {project.broker.lastName}
                    </div>
                    <div className="text-gray-400">{project.broker.email}</div>
                  </div>
                )}
                {project.developer && (
                  <div>
                    <div className="text-gray-400 mb-1">Developer:</div>
                    <div className="text-white">
                      {project.developer.firstName} {project.developer.lastName}
                    </div>
                    <div className="text-gray-400">{project.developer.email}</div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4">
            <button 
              onClick={() => navigate(`/buyer/join-group/${project.id}`)}
              className="flex-1 bg-[var(--primary-color)] text-[var(--text-dark-color)] py-3 px-6 rounded-full font-semibold hover:opacity-90 transition-opacity"
            >
              Join Purchase Group
            </button>
            <button className="flex-1 border border-[var(--primary-color)] text-[var(--primary-color)] py-3 px-6 rounded-full font-semibold hover:bg-[var(--primary-color)] hover:text-[var(--text-dark-color)] transition-colors">
              Contact Broker
            </button>
          </div>

          {/* Additional Images */}
          {project.images && project.images.length > 1 && (
            <div className="space-y-2">
              <h3 className="text-white text-lg font-semibold">More Images</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {project.images.slice(1, 7).map((image, index) => (
                  <div key={index} className="aspect-video rounded-lg overflow-hidden">
                    <div 
                      className="w-full h-full bg-center bg-no-repeat bg-cover hover:scale-105 transition-transform cursor-pointer"
                      style={{backgroundImage: `url("${image}")`}}
                    ></div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}