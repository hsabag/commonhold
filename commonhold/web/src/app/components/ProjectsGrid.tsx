import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiService } from '../services/apiService';
import { useTranslation } from '../hooks/useTranslation';

interface Project {
  id: string;
  name: string;
  description: string;
  location: string;
  status: string;
  type: string;
  startingPrice?: number;
  currency?: string;
  images?: string[] | string; // Allow both array and comma-separated string
}

interface ProjectsGridProps {
  className?: string;
  showDebugInfo?: boolean;
}

export function ProjectsGrid({ className = '', showDebugInfo = false }: ProjectsGridProps) {
  const { t } = useTranslation();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');

  const loadProjects = useCallback(async () => {
    try {
      setLoading(true);
      const data = await apiService.get<Project[]>('/projects/public');
      
      // Filter for active/available projects
      const activeProjects = data.filter((project: Project) => 
        project.status === 'ACTIVE' || project.status === 'FOR_SALE' || project.status === 'NEW' || project.status === 'POPULAR'
      );
      
      setProjects(activeProjects);
    } catch (err) {
      setError('Failed to load projects. Please try again later.');
      console.error('Error loading projects:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'all' || project.type === selectedType;
    const matchesLocation = selectedLocation === 'all' || project.location.includes(selectedLocation);
    
    return matchesSearch && matchesType && matchesLocation;
  });

  const uniqueTypes = Array.from(new Set(projects.map(p => p.type)));
  const uniqueLocations = Array.from(new Set(projects.map(p => p.location)));

  if (loading) {
    return (
      <div className={`${className}`}>
        <div className="flex justify-center items-center h-64">
          <div className="flex items-center gap-3">
            <div className="loading-spinner"></div>
            <div className="text-xl text-gray-600">{t('landing.loadingProjects')}</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      {/* Search Bar */}
      <div className="mb-8">
        <div className="max-w-3xl mx-auto">
          <div className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t('landing.searchPlaceholder')}
              className="form-input w-full text-lg h-16 pr-32"
            />
            <button className="absolute right-3 top-1/2 transform -translate-y-1/2 btn-primary h-10 px-6 text-sm">
              {t('landing.searchButton')}
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-gray-50 border border-gray-100 rounded-lg mb-8">
        <div className="px-6 py-6">
          <div className="flex flex-wrap gap-4 items-center justify-center lg:justify-start">
            <div className="flex items-center gap-4">
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="form-select min-w-48"
              >
                <option value="all">{t('filters.allPropertyTypes')}</option>
                {uniqueTypes.map(type => (
                  <option key={type} value={type}>
                    {type.replace('_', ' ')}
                  </option>
                ))}
              </select>

              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="form-select min-w-48"
              >
                <option value="all">{t('filters.allLocations')}</option>
                {uniqueLocations.map(location => (
                  <option key={location} value={location}>
                    {location}
                  </option>
                ))}
              </select>

              <button
                onClick={loadProjects}
                className="btn-outline"
              >
                {t('landing.refreshResults')}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Section Title */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-3">{t('landing.availableProjects')}</h2>
        <p className="text-lg text-gray-600 mb-4">{t('landing.browseCollection')}</p>
        {filteredProjects.length > 0 && (
          <p className="text-sm text-gray-500 flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
            {t('landing.showingResults', { 
              count: filteredProjects.length,
              plural: filteredProjects.length !== 1 ? 's' : ''
            })}
          </p>
        )}
        {/* Debug info */}
        {showDebugInfo && process.env.NODE_ENV === 'development' && (
          <details className="mt-2 text-xs text-gray-500">
            <summary>Debug: First Project Data</summary>
            <pre className="mt-2 bg-gray-100 p-2 rounded text-xs overflow-x-auto">
              {JSON.stringify(filteredProjects[0], null, 2)}
            </pre>
          </details>
        )}
      </div>

      {/* Error Display */}
      {error && (
        <div className="card bg-red-50 border-red-200 mb-8">
          <div className="card-body">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">!</span>
              </div>
              <p className="text-red-700 font-medium">{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="text-center py-20">
          <div className="mb-6">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-gray-400 text-2xl">search_off</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{t('landing.noProjectsFound')}</h3>
            <p className="text-gray-600 max-w-md mx-auto">{t('landing.adjustFilters')}</p>
          </div>
        </div>
      ) : (
        <div className="grid auto-rows-fr" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '48px' }}>
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const navigate = useNavigate();
  
  // Debug: Remove after images are confirmed working
  // console.log('🏠 Rendering project:', project.name);

  const handleClick = () => {
    navigate(`/project/${project.id}`);
  };

  const getMainImage = (images?: string[] | string): string => {
    if (!images) {
      return 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop';
    }
    
    // Handle both array and comma-separated string
    const imageArray = Array.isArray(images) ? images : images.split(',').map(img => img.trim());
    
    if (imageArray.length > 0) {
      return imageArray.find(img => img.includes('main')) || imageArray[0];
    }
    
    return 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop';
  };

  return (
    <div 
      className="cursor-pointer group bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-200 overflow-hidden"
      style={{ border: '1px solid #d1d5db' }}
      onClick={handleClick}
    >
      {/* Image - keeping it exactly as it was working */}
      <img
        src={getMainImage(project.images)}
        alt={project.name}
        className="w-full object-cover rounded-t-lg transition-transform duration-300 group-hover:scale-105"
        style={{ 
          width: '100%', 
          height: '300px',
          objectFit: 'cover',
          display: 'block'
        }}
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.src = 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop';
        }}
      />
      
      {/* Project Info */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-2 text-sm line-clamp-2">
          {project.name}
        </h3>
        
        <p className="text-xs text-gray-600 mb-2 flex items-center">
          <span className="material-symbols-outlined text-xs mr-1">location_on</span>
          {project.location}
        </p>
        
        {project.startingPrice && (
          <div className="text-sm font-bold text-blue-600">
            ${project.startingPrice?.toLocaleString()}
          </div>
        )}
      </div>
    </div>
  );
}