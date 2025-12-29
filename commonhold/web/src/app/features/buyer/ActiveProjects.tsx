import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePublicProjects } from '../../hooks/useProjects';

interface ActiveProjectsProps {
  // Legacy prop - no longer used but kept for compatibility
  projects?: { id: string; name: string; location: string; status: string }[];
}

export function ActiveProjects({ projects: legacyProjects }: ActiveProjectsProps) {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilters, setSelectedFilters] = useState({
    status: [] as string[],
    location: '',
    priceRange: '',
    type: ''
  });
  const [activeFilter, setActiveFilter] = useState('All');
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  // Fetch real data from API
  const { projects, loading, error } = usePublicProjects();

  // Extract unique values for dropdowns from actual data
  const availableLocations = [...new Set(projects.map(p => p.location))].sort();
  const availableStatuses = [...new Set(projects.map(p => p.status))].sort();
  const availableTypes = [...new Set(projects.map(p => p.type))].sort();
  const priceRanges = [
    { label: 'Under $500K', value: 'under-500k' },
    { label: '$500K - $1M', value: '500k-1m' },
    { label: '$1M - $2M', value: '1m-2m' },
    { label: 'Over $2M', value: 'over-2m' }
  ];



  // Close dropdown when clicking outside
  const dropdownRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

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
    if (!price) return '';
    return `, starting at ${currency || '$'}${price.toLocaleString()}`;
  };

  const getMainImage = (images?: string[]) => {
    return images && images.length > 0 
      ? images[0] 
      : 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
  };

  const handleFilterClick = (filterType: string) => {
    if (filterType === 'All') {
      setActiveFilter(filterType);
      setOpenDropdown(null);
      setSelectedFilters({
        status: [],
        location: '',
        priceRange: '',
        type: ''
      });
    } else {
      // Toggle dropdown for filter buttons
      setOpenDropdown(openDropdown === filterType ? null : filterType);
    }
  };

  const handleFilterSelect = (type: string, value: string) => {
    setSelectedFilters(prev => ({ ...prev, [type.toLowerCase()]: value }));
    setOpenDropdown(null);
  };

  const handleProjectClick = (projectId: string) => {
    navigate(`/buyer/project/${projectId}`);
  };



  const getFilterTextClass = (filterName: string) => {
    const isActive = activeFilter === filterName || openDropdown === filterName;
    return `text-sm leading-normal ${
      isActive 
        ? 'text-black font-semibold' 
        : 'text-gray-200 font-medium'
    }`;
  };

  const getFilterButtonClass = (filterName: string) => {
    const isActive = activeFilter === filterName || openDropdown === filterName;
    return `flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full pl-4 pr-4 cursor-pointer transition-colors relative ${
      isActive 
        ? 'bg-[var(--primary-color)]' 
        : 'bg-[var(--input-background-color)] hover:bg-[var(--input-background-color)]/80'
    }`;
  };

  const renderDropdown = (filterType: string) => {
    if (openDropdown !== filterType) return null;

    let options: { label: string; value: string }[] = [];
    
    switch (filterType) {
      case 'Location':
        // Use API data if available, otherwise fallback to hardcoded options
        if (availableLocations.length > 0) {
          options = availableLocations.map(loc => ({ label: loc, value: loc }));
        } else {
          options = [
            { label: 'Coastal', value: 'Coastal' },
            { label: 'Downtown', value: 'Downtown' },
            { label: 'Midtown', value: 'Midtown' },
            { label: 'Suburbs', value: 'Suburbs' },
            { label: 'Business District', value: 'Business District' }
          ];
        }
        break;
      case 'Status':
        if (availableStatuses.length > 0) {
          options = availableStatuses.map(status => ({ label: status.replace('_', ' '), value: status }));
        } else {
          options = [
            { label: 'For Sale', value: 'FOR_SALE' },
            { label: 'New', value: 'NEW' },
            { label: 'Popular', value: 'POPULAR' },
            { label: 'Active', value: 'ACTIVE' }
          ];
        }
        break;
      case 'Type':
        if (availableTypes.length > 0) {
          options = availableTypes.map(type => ({ label: type.replace('_', ' '), value: type }));
        } else {
          options = [
            { label: 'Residential', value: 'RESIDENTIAL' },
            { label: 'Commercial', value: 'COMMERCIAL' }
          ];
        }
        break;
      case 'Price':
        options = priceRanges;
        break;
    }

    if (options.length === 0) {
      return (
        <div className="absolute top-full left-0 mt-1 bg-[var(--input-background-color)] rounded-lg shadow-lg border border-gray-600 min-w-[200px] z-[9999]">
          <div className="px-4 py-2 text-gray-400 text-sm">No options available</div>
        </div>
      );
    }

    return (
      <div 
        className="absolute top-full left-0 mt-1 rounded-lg shadow-xl border min-w-[200px]"
        style={{
          backgroundColor: '#2a2a2a',
          borderColor: '#666',
          maxHeight: '300px',
          overflowY: 'auto',
          zIndex: 9999
        }}
      >
        {options.map((option, index) => (
          <button
            key={`${filterType}-${option.value || index}`}
            className="block w-full px-4 py-3 text-left transition-colors whitespace-nowrap border-b border-gray-700 last:border-b-0"
            style={{
              color: '#e5e5e5',
              backgroundColor: 'transparent'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#0066cc';
              e.currentTarget.style.color = '#fff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = '#e5e5e5';
            }}
            onClick={() => handleFilterSelect(filterType, option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    );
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
        <div className="text-gray-400 text-sm">{error}</div>
        <button 
          onClick={() => window.location.reload()} 
          className="mt-4 px-4 py-2 bg-[var(--primary-color)] text-[var(--text-dark-color)] rounded-lg hover:opacity-90"
        >
          Retry
        </button>
      </div>
    );
  }

  // Filter projects based on search term
  const filteredProjects = projects.filter(project => 
    project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="relative flex size-full min-h-screen flex-col bg-[var(--background-color)]">
      <header className="sticky top-0 z-50 bg-[var(--background-color)]/80 backdrop-blur-sm">
        <div className="flex items-center p-4 pb-2 justify-between">
          <h1 className="text-white text-xl font-bold leading-tight tracking-[-0.015em] flex-1 text-center pl-12">Browse Projects</h1>
          <div className="flex w-12 items-center justify-end">
            <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 bg-transparent text-white gap-2 text-base font-bold leading-normal tracking-[0.015em] min-w-0 p-0 hover:bg-white/10 transition-colors">
              <span className="material-symbols-outlined text-white" style={{fontSize: '24px'}}>tune</span>
            </button>
          </div>
        </div>
        
        <div className="px-4 py-3">
          <label className="flex flex-col min-w-40 h-12 w-full">
            <div className="flex w-full flex-1 items-stretch rounded-full h-full">
              <div className="text-[var(--placeholder-color)] flex border-none bg-[var(--input-background-color)] items-center justify-center pl-4 rounded-l-full border-r-0">
                <span className="material-symbols-outlined text-[var(--placeholder-color)]" style={{fontSize: '24px'}}>search</span>
              </div>
              <input 
                className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-full h-full px-4 text-base font-normal leading-normal border-none focus:outline-0 focus:ring-0 text-white placeholder:text-[var(--placeholder-color)]"
                style={{
                  backgroundColor: 'var(--input-background-color)',
                  color: 'white'
                }}
                placeholder="Search projects by name, location..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </label>
        </div>
        
        <div className="flex gap-3 px-4 pb-4 pt-1 overflow-x-auto relative z-50" ref={dropdownRef}>
          <button 
            className={getFilterButtonClass('All')}
            onClick={() => handleFilterClick('All')}
          >
            <p className={getFilterTextClass('All')}>All</p>
          </button>
          <div className="relative z-50">
            <button 
              className={getFilterButtonClass('Location')}
              onClick={() => handleFilterClick('Location')}
            >
              <p className={getFilterTextClass('Location')}>Location</p>
              <span className={`material-symbols-outlined ${(activeFilter === 'Location' || openDropdown === 'Location') ? 'text-black/70' : 'text-gray-200/70'}`} style={{fontSize: '20px'}}>arrow_drop_down</span>
            </button>
            {renderDropdown('Location')}
          </div>
          <div className="relative z-50">
            <button 
              className={getFilterButtonClass('Price')}
              onClick={() => handleFilterClick('Price')}
            >
              <p className={getFilterTextClass('Price')}>Price</p>
              <span className={`material-symbols-outlined ${(activeFilter === 'Price' || openDropdown === 'Price') ? 'text-black/70' : 'text-gray-200/70'}`} style={{fontSize: '20px'}}>arrow_drop_down</span>
            </button>
            {renderDropdown('Price')}
          </div>
          <div className="relative z-50">
            <button 
              className={getFilterButtonClass('Status')}
              onClick={() => handleFilterClick('Status')}
            >
              <p className={getFilterTextClass('Status')}>Status</p>
              <span className={`material-symbols-outlined ${(activeFilter === 'Status' || openDropdown === 'Status') ? 'text-black/70' : 'text-gray-200/70'}`} style={{fontSize: '20px'}}>arrow_drop_down</span>
            </button>
            {renderDropdown('Status')}
          </div>
          <div className="relative z-50">
            <button 
              className={getFilterButtonClass('Type')}
              onClick={() => handleFilterClick('Type')}
            >
              <p className={getFilterTextClass('Type')}>Type</p>
              <span className={`material-symbols-outlined ${(activeFilter === 'Type' || openDropdown === 'Type') ? 'text-black/70' : 'text-gray-200/70'}`} style={{fontSize: '20px'}}>arrow_drop_down</span>
            </button>
            {renderDropdown('Type')}
          </div>
        </div>
      </header>
      
      <main className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-4 relative z-10">
        {filteredProjects.length === 0 ? (
          <div className="col-span-full text-center py-8">
            <div className="text-gray-400 text-lg">No projects found</div>
            {searchTerm && (
              <div className="text-gray-500 text-sm mt-2">
                Try adjusting your search criteria
              </div>
            )}
          </div>
        ) : (
          filteredProjects.map(project => (
            <div 
              key={project.id} 
              className="flex flex-col gap-3 pb-3 group cursor-pointer hover:bg-gray-800/30 rounded-xl p-2 transition-all duration-200 hover:shadow-lg hover:scale-[1.02]"
              onClick={() => handleProjectClick(project.id)}
            >
              <div className="relative overflow-hidden rounded-xl">
                <div 
                  className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl transition-transform duration-300 group-hover:scale-105"
                  style={{backgroundImage: `url("${getMainImage(project.images)}")`}}
                ></div>
                <div className={`absolute top-2 right-2 ${getStatusColor(project.status)} text-white text-xs font-bold px-2 py-1 rounded-full`}>
                  {project.status.replace('_', ' ')}
                </div>
              </div>
              <div>
                <p className="text-white text-lg font-bold leading-tight group-hover:text-[var(--primary-color)] transition-colors">
                  {project.name}
                </p>
                <p className="text-gray-400 text-sm font-normal leading-normal">
                  {project.location}{formatPrice(project.startingPrice, project.currency)}
                </p>
                <p className="text-gray-500 text-xs mt-1 line-clamp-2">
                  {project.description}
                </p>
              </div>
            </div>
          ))
        )}
      </main>
    </div>
  );
}
