import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProject } from '../../hooks/useProjects';

interface PurchaseGroup {
  id: string;
  name: string;
  project: {
    id: string;
    name: string;
    location: string;
  };
  broker: {
    id: string;
    name: string;
    email: string;
  };
  status: string;
  minParticipants: number;
  terms?: string;
  deadline?: string;
  memberships: Array<{
    id: string;
    status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'WITHDRAWN';
    buyer: {
      id: string;
      name: string;
    };
  }>;
  createdAt: string;
}

export function JoinPurchaseGroup() {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const { project, loading: projectLoading } = useProject(projectId || '');

  const [purchaseGroups, setPurchaseGroups] = useState<PurchaseGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);
  const [applicationMessage, setApplicationMessage] = useState('');
  const [applying, setApplying] = useState(false);

  // Fetch purchase groups for this project
  useEffect(() => {
    const fetchPurchaseGroups = async () => {
      if (!projectId) return;
      
      try {
        setLoading(true);
        const response = await fetch(`http://localhost:3333/api/purchase-groups?projectId=${projectId}`);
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
  }, [projectId]);

  const handleApplyToGroup = async () => {
    if (!selectedGroup) return;

    try {
      setApplying(true);
      const response = await fetch('http://localhost:3333/api/group-memberships/apply', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          groupId: selectedGroup,
          buyerId: '44444444-4444-4444-4444-444444444444', // Alice Johnson (buyer)
          applicationMessage,
        }),
      });

      if (!response.ok) throw new Error('Failed to apply to purchase group');

      // Success - navigate back or show success message
      alert('Application submitted successfully! The broker will review your request.');
      navigate(`/buyer/project/${projectId}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to apply to purchase group');
    } finally {
      setApplying(false);
    }
  };

  const getApprovedMembersCount = (group: PurchaseGroup) => {
    return group.memberships?.filter(m => m.status === 'APPROVED').length || 0;
  };

  const getPendingMembersCount = (group: PurchaseGroup) => {
    return group.memberships?.filter(m => m.status === 'PENDING').length || 0;
  };

  const formatDeadline = (deadline?: string) => {
    if (!deadline) return 'No deadline set';
    return new Date(deadline).toLocaleDateString();
  };

  if (projectLoading || loading) {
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
        <div className="text-red-400 text-lg mb-4">Error loading purchase groups</div>
        <div className="text-gray-400 text-sm mb-4">{error}</div>
        <button 
          onClick={() => navigate(`/buyer/project/${projectId}`)}
          className="px-4 py-2 bg-[var(--primary-color)] text-[var(--text-dark-color)] rounded-lg hover:opacity-90"
        >
          Back to Project
        </button>
      </div>
    );
  }

  return (
    <div className="relative flex size-full min-h-screen flex-col bg-[var(--background-color)]">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[var(--background-color)]/80 backdrop-blur-sm">
        <div className="flex items-center p-4 pb-2 justify-between">
          <button 
            onClick={() => navigate(`/buyer/project/${projectId}`)}
            className="flex items-center text-white hover:bg-white/10 transition-colors rounded-full p-2"
          >
            <span className="material-symbols-outlined" style={{fontSize: '24px'}}>arrow_back</span>
          </button>
          <h1 className="text-white text-xl font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
            Join Purchase Group
          </h1>
          <div className="w-10"></div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow p-4 space-y-6">
        {/* Project Info */}
        {project && (
          <div className="bg-[var(--input-background-color)] p-4 rounded-xl">
            <h2 className="text-white text-lg font-semibold mb-2">{project.name}</h2>
            <p className="text-gray-400 text-sm">
              <span className="material-symbols-outlined text-sm mr-1">location_on</span>
              {project.location}
            </p>
          </div>
        )}

        {/* Purchase Groups List */}
        <div className="space-y-4">
          <h3 className="text-white text-lg font-semibold">Available Purchase Groups</h3>
          
          {purchaseGroups.length === 0 ? (
            <div className="bg-[var(--input-background-color)] p-6 rounded-xl text-center">
              <p className="text-gray-400 text-base mb-2">No purchase groups available for this project</p>
              <p className="text-gray-500 text-sm">Check back later or contact the broker to create a group.</p>
            </div>
          ) : (
            purchaseGroups.map((group) => (
              <div 
                key={group.id} 
                className={`bg-[var(--input-background-color)] p-4 rounded-xl border-2 transition-colors cursor-pointer ${
                  selectedGroup === group.id 
                    ? 'border-[var(--primary-color)]' 
                    : 'border-transparent hover:border-gray-600'
                }`}
                onClick={() => setSelectedGroup(group.id)}
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="text-white text-base font-semibold">{group.name}</h4>
                    <p className="text-gray-400 text-sm">Managed by {group.broker.name}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    group.status === 'active' ? 'bg-green-600/20 text-green-400' : 'bg-gray-600/20 text-gray-400'
                  }`}>
                    {group.status}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-3">
                  <div className="text-center">
                    <p className="text-white font-bold text-lg">{getApprovedMembersCount(group)}</p>
                    <p className="text-gray-400 text-xs">Members</p>
                  </div>
                  <div className="text-center">
                    <p className="text-white font-bold text-lg">{getPendingMembersCount(group)}</p>
                    <p className="text-gray-400 text-xs">Pending</p>
                  </div>
                  <div className="text-center">
                    <p className="text-white font-bold text-lg">{group.minParticipants}</p>
                    <p className="text-gray-400 text-xs">Min Required</p>
                  </div>
                </div>

                {group.terms && (
                  <div className="mb-3">
                    <p className="text-gray-400 text-sm font-medium mb-1">Terms:</p>
                    <p className="text-gray-300 text-sm">{group.terms}</p>
                  </div>
                )}

                <div className="flex justify-between text-sm text-gray-400">
                  <span>Deadline: {formatDeadline(group.deadline)}</span>
                  <span>Created: {new Date(group.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Application Form */}
        {selectedGroup && (
          <div className="bg-[var(--input-background-color)] p-4 rounded-xl space-y-4">
            <h3 className="text-white text-lg font-semibold">Application Message</h3>
            <textarea
              value={applicationMessage}
              onChange={(e) => setApplicationMessage(e.target.value)}
              placeholder="Tell the broker why you want to join this purchase group..."
              className="w-full p-3 bg-gray-700 text-white rounded-lg border border-gray-600 focus:border-[var(--primary-color)] focus:outline-none resize-none"
              rows={4}
            />
            <button
              onClick={handleApplyToGroup}
              disabled={applying || !selectedGroup}
              className="w-full bg-[var(--primary-color)] text-[var(--text-dark-color)] py-3 px-6 rounded-full font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {applying ? 'Applying...' : 'Apply to Join Group'}
            </button>
          </div>
        )}
      </main>
    </div>
  );
}