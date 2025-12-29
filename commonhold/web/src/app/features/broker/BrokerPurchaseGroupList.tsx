import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface PurchaseGroup {
  id: string;
  name: string;
  project: {
    id: string;
    name: string;
    location: string;
    images?: string[];
  };
  maxMembers: number;
  deadline: string;
  createdAt: string;
  memberships: {
    id: string;
    status: 'pending' | 'approved' | 'rejected';
    buyer: {
      id: string;
      name: string;
    };
  }[];
}

export function BrokerPurchaseGroupList() {
  const navigate = useNavigate();
  const [purchaseGroups, setPurchaseGroups] = useState<PurchaseGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<string>('createdAt');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Mock broker ID - replace with actual authentication
  const brokerId = 'temp-broker-id';

  useEffect(() => {
    const fetchPurchaseGroups = async () => {
      try {
        setLoading(true);
        // For now, fetch all purchase groups since the broker filtering is causing issues
        const response = await fetch(`http://localhost:3333/api/purchase-groups`);
        if (!response.ok) throw new Error('Failed to fetch purchase groups');
        
        const groups = await response.json();
        setPurchaseGroups(groups);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load purchase groups');
      } finally {
        setLoading(false);
      }
    };

    fetchPurchaseGroups();
  }, [brokerId]);

  const getGroupStats = (group: PurchaseGroup) => {
    const total = group.memberships.length;
    const pending = group.memberships.filter(m => m.status === 'pending').length;
    const approved = group.memberships.filter(m => m.status === 'approved').length;
    const rejected = group.memberships.filter(m => m.status === 'rejected').length;
    
    return { total, pending, approved, rejected };
  };

  const filteredAndSortedGroups = purchaseGroups
    .filter(group => {
      return group.project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
             group.project.location.toLowerCase().includes(searchTerm.toLowerCase());
    })
    .sort((a, b) => {
      let comparison = 0;
      
      switch (sortBy) {
        case 'project':
          comparison = a.project.name.localeCompare(b.project.name);
          break;
        case 'deadline':
          if (!a.deadline && !b.deadline) comparison = 0;
          else if (!a.deadline) comparison = 1;
          else if (!b.deadline) comparison = -1;
          else comparison = new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
          break;
        case 'applications':
          comparison = a.memberships.length - b.memberships.length;
          break;
        case 'createdAt':
        default:
          comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
          break;
      }
      
      return sortOrder === 'desc' ? -comparison : comparison;
    });

  const getMainImage = (images?: string[]) => {
    return images && images.length > 0 
      ? images[0] 
      : 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80';
  };

  if (loading) {
    return (
      <div className="relative flex size-full min-h-screen flex-col bg-[var(--background-color)] items-center justify-center">
        <div className="text-white text-lg">Loading purchase groups...</div>
        <div className="mt-4 animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="relative flex size-full min-h-screen flex-col bg-[var(--background-color)] items-center justify-center">
        <div className="text-red-400 text-lg mb-4">Failed to load purchase groups</div>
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
              Purchase Groups
            </h1>
          </div>
          <button 
            onClick={() => navigate('/broker/purchase-groups/new')}
            className="bg-[var(--primary-color)] text-[var(--text-dark-color)] px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            Create Group
          </button>
        </div>
      </header>

      {/* Search and Sort */}
      <div className="px-4 py-3">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search purchase groups..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full h-12 px-4 bg-[var(--input-background-color)] text-white rounded-full border-none outline-none placeholder-gray-400"
            />
          </div>
          
          {/* Sort Controls */}
          <div className="flex flex-col md:flex-row gap-2 md:w-auto">
            {/* Sort Field */}
            <div className="md:w-48">
              <label className="block text-sm text-gray-400 mb-1">Sort by:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full h-12 px-4 text-black rounded-lg border border-gray-600 outline-none cursor-pointer"
                style={{
                  backgroundColor: 'white',
                  color: 'black',
                  fontSize: '14px'
                }}
              >
                <option value="createdAt">Created Date</option>
                <option value="project">Project Name</option>
                <option value="deadline">Deadline</option>
                <option value="applications">Applications</option>
              </select>
            </div>
            
            {/* Sort Order */}
            <div className="md:w-32">
              <label className="block text-sm text-gray-400 mb-1">Order:</label>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc')}
                className="w-full h-12 px-4 text-black rounded-lg border border-gray-600 outline-none cursor-pointer"
                style={{
                  backgroundColor: 'white',
                  color: 'black',
                  fontSize: '14px'
                }}
              >
                <option value="desc">
                  {sortBy === 'project' ? 'Z → A' : 
                   sortBy === 'deadline' ? 'Latest → Earliest' :
                   sortBy === 'applications' ? 'Most → Least' :
                   'Newest → Oldest'}
                </option>
                <option value="asc">
                  {sortBy === 'project' ? 'A → Z' : 
                   sortBy === 'deadline' ? 'Earliest → Latest' :
                   sortBy === 'applications' ? 'Least → Most' :
                   'Oldest → Newest'}
                </option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Results Summary */}
      {purchaseGroups.length > 0 && (
        <div className="px-4">
          <div className="flex items-center justify-between text-sm text-gray-400 mb-2">
            <span>
              Showing {filteredAndSortedGroups.length} of {purchaseGroups.length} purchase groups
              {searchTerm && ` matching "${searchTerm}"`}
            </span>
            <span>
              {sortBy === 'project' && `Sorted by Project Name (${sortOrder === 'asc' ? 'A → Z' : 'Z → A'})`}
              {sortBy === 'deadline' && `Sorted by Deadline (${sortOrder === 'asc' ? 'Earliest → Latest' : 'Latest → Earliest'})`}
              {sortBy === 'applications' && `Sorted by Applications (${sortOrder === 'asc' ? 'Least → Most' : 'Most → Least'})`}
              {sortBy === 'createdAt' && `Sorted by Created Date (${sortOrder === 'asc' ? 'Oldest → Newest' : 'Newest → Oldest'})`}
            </span>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-grow p-4">
        {filteredAndSortedGroups.length === 0 ? (
          <div className="bg-[var(--input-background-color)] p-8 rounded-xl text-center">
            <h2 className="text-white text-lg font-semibold mb-2">
              {purchaseGroups.length === 0 ? 'No Purchase Groups Yet' : 'No Groups Found'}
            </h2>
            <p className="text-gray-400 mb-4">
              {purchaseGroups.length === 0 
                ? 'Create your first purchase group to start organizing buyers.' 
                : 'Try adjusting your search criteria.'}
            </p>
            <button 
              onClick={() => navigate('/broker/purchase-groups/new')}
              className="bg-[var(--primary-color)] text-[var(--text-dark-color)] px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              Create Purchase Group
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAndSortedGroups.map((group) => {
              const stats = getGroupStats(group);
              const isDeadlinePassed = new Date(group.deadline) < new Date();
              
              return (
                <div 
                  key={group.id} 
                  className="bg-[var(--input-background-color)] rounded-xl overflow-hidden cursor-pointer hover:bg-gray-800/50 transition-colors"
                  onClick={() => navigate(`/broker/purchase-groups/${group.id}`)}
                >
                  {/* Project Image */}
                  <div className="aspect-video bg-gray-700">
                    <img
                      src={getMainImage(group.project.images)}
                      alt={group.project.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80';
                      }}
                    />
                  </div>

                  {/* Group Info */}
                  <div className="p-4">
                    <div className="mb-3">
                      <h3 className="text-white font-semibold text-lg">{group.name}</h3>
                      <p className="text-gray-400 text-sm">{group.project.name} • {group.project.location}</p>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-2 mb-3">
                      <div className="text-center bg-gray-800/50 rounded-lg p-2">
                        <p className="text-white font-bold text-lg">{stats.total}</p>
                        <p className="text-gray-400 text-xs">Total</p>
                      </div>
                      <div className="text-center bg-gray-800/50 rounded-lg p-2">
                        <p className="text-yellow-400 font-bold text-lg">{stats.pending}</p>
                        <p className="text-gray-400 text-xs">Pending</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 mb-3">
                      <div className="text-center bg-gray-800/50 rounded-lg p-2">
                        <p className="text-green-400 font-bold text-lg">{stats.approved}</p>
                        <p className="text-gray-400 text-xs">Approved</p>
                      </div>
                      <div className="text-center bg-gray-800/50 rounded-lg p-2">
                        <p className="text-gray-400 font-bold text-lg">{group.maxMembers}</p>
                        <p className="text-gray-400 text-xs">Max Size</p>
                      </div>
                    </div>

                    {/* Deadline */}
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-gray-400 text-xs">Deadline</span>
                        <span className={`text-sm font-medium ${
                          isDeadlinePassed ? 'text-red-400' : 'text-white'
                        }`}>
                          {new Date(group.deadline).toLocaleDateString()}
                        </span>
                      </div>
                      
                      {/* Status Indicator */}
                      <div className="flex items-center">
                        {stats.pending > 0 && (
                          <span className="bg-yellow-600/20 text-yellow-400 px-2 py-1 rounded-full text-xs font-medium">
                            {stats.pending} Pending
                          </span>
                        )}
                        {isDeadlinePassed && (
                          <span className="bg-red-600/20 text-red-400 px-2 py-1 rounded-full text-xs font-medium ml-2">
                            Expired
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}