import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface PurchaseGroup {
  id: string;
  name: string;
  project: {
    id: string;
    name: string;
    location: string;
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
      email: string;
    };
    appliedAt: string;
    applicationMessage?: string;
  }>;
  createdAt: string;
}

export function BrokerGroupManagement() {
  const navigate = useNavigate();
  const [purchaseGroups, setPurchaseGroups] = useState<PurchaseGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedGroup, setSelectedGroup] = useState<PurchaseGroup | null>(null);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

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

  const handleMembershipAction = async (membershipId: string, action: 'APPROVED' | 'REJECTED', rejectionReason?: string) => {
    try {
      setActionLoading(membershipId);
      
      const response = await fetch(`http://localhost:3333/api/group-memberships/${membershipId}/status?brokerId=${brokerId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          status: action,
          rejectionReason,
        }),
      });

      if (!response.ok) throw new Error('Failed to update membership status');

      // Refresh the data
      const updatedResponse = await fetch(`http://localhost:3333/api/purchase-groups`);
      const updatedGroups = await updatedResponse.json();
      setPurchaseGroups(updatedGroups);

      // Update selected group if it's the same one
      if (selectedGroup) {
        const updatedGroup = updatedGroups.find((g: PurchaseGroup) => g.id === selectedGroup.id);
        if (updatedGroup) {
          setSelectedGroup(updatedGroup);
        }
      }

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update membership status');
    } finally {
      setActionLoading(null);
    }
  };

  const getGroupStats = (group: PurchaseGroup) => {
    const memberships = group.memberships || [];
    return {
      total: memberships.length,
      pending: memberships.filter(m => m.status === 'PENDING').length,
      approved: memberships.filter(m => m.status === 'APPROVED').length,
      rejected: memberships.filter(m => m.status === 'REJECTED').length,
    };
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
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
        <div className="text-red-400 text-lg mb-4">Error loading purchase groups</div>
        <div className="text-gray-400 text-sm mb-4">{error}</div>
        <button 
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-[var(--primary-color)] text-[var(--text-dark-color)] rounded-lg hover:opacity-90"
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
              onClick={() => navigate('/broker/purchase-groups/list')}
              className="text-white hover:bg-white/10 transition-colors rounded-full p-2"
            >
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <h1 className="text-white text-xl font-bold leading-tight tracking-[-0.015em]">
              Create Purchase Group
            </h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow p-4">
        {purchaseGroups.length === 0 ? (
          <div className="bg-[var(--input-background-color)] p-8 rounded-xl text-center">
            <h2 className="text-white text-lg font-semibold mb-2">No Purchase Groups Yet</h2>
            <p className="text-gray-400 mb-4">Create your first purchase group to start managing buyers.</p>
            <button 
              onClick={() => navigate('/broker/create-group')}
              className="bg-[var(--primary-color)] text-[var(--text-dark-color)] px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              Create Purchase Group
            </button>
          </div>
        ) : selectedGroup ? (
          /* Group Detail View */
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setSelectedGroup(null)}
                className="text-white hover:bg-white/10 transition-colors rounded-full p-2"
              >
                <span className="material-symbols-outlined">arrow_back</span>
              </button>
              <h2 className="text-white text-lg font-semibold">{selectedGroup.name}</h2>
            </div>

            {/* Group Info */}
            <div className="bg-[var(--input-background-color)] p-4 rounded-xl">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div className="text-center">
                  <p className="text-white font-bold text-xl">{getGroupStats(selectedGroup).total}</p>
                  <p className="text-gray-400 text-sm">Total Applications</p>
                </div>
                <div className="text-center">
                  <p className="text-yellow-400 font-bold text-xl">{getGroupStats(selectedGroup).pending}</p>
                  <p className="text-gray-400 text-sm">Pending</p>
                </div>
                <div className="text-center">
                  <p className="text-green-400 font-bold text-xl">{getGroupStats(selectedGroup).approved}</p>
                  <p className="text-gray-400 text-sm">Approved</p>
                </div>
                <div className="text-center">
                  <p className="text-red-400 font-bold text-xl">{getGroupStats(selectedGroup).rejected}</p>
                  <p className="text-gray-400 text-sm">Rejected</p>
                </div>
              </div>

              {selectedGroup.terms && (
                <div>
                  <h3 className="text-white font-semibold mb-2">Group Terms</h3>
                  <p className="text-gray-300 text-sm">{selectedGroup.terms}</p>
                </div>
              )}
            </div>

            {/* Member Applications */}
            <div className="space-y-4">
              <h3 className="text-white text-lg font-semibold">Member Applications</h3>
              
              {selectedGroup.memberships?.length === 0 ? (
                <div className="bg-[var(--input-background-color)] p-6 rounded-xl text-center">
                  <p className="text-gray-400">No applications yet</p>
                </div>
              ) : (
                selectedGroup.memberships?.map((membership) => (
                  <div key={membership.id} className="bg-[var(--input-background-color)] p-4 rounded-xl">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="text-white font-semibold">{membership.buyer.name}</h4>
                        <p className="text-gray-400 text-sm">{membership.buyer.email}</p>
                        <p className="text-gray-500 text-xs">Applied: {formatDate(membership.appliedAt)}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        membership.status === 'PENDING' ? 'bg-yellow-600/20 text-yellow-400' :
                        membership.status === 'APPROVED' ? 'bg-green-600/20 text-green-400' :
                        membership.status === 'REJECTED' ? 'bg-red-600/20 text-red-400' :
                        'bg-gray-600/20 text-gray-400'
                      }`}>
                        {membership.status}
                      </span>
                    </div>

                    {membership.applicationMessage && (
                      <div className="mb-3">
                        <p className="text-gray-300 text-sm italic">"{membership.applicationMessage}"</p>
                      </div>
                    )}

                    {membership.status === 'PENDING' && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleMembershipAction(membership.id, 'APPROVED')}
                          disabled={actionLoading === membership.id}
                          className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
                        >
                          {actionLoading === membership.id ? 'Processing...' : 'Approve'}
                        </button>
                        <button
                          onClick={() => {
                            const reason = prompt('Reason for rejection (optional):');
                            handleMembershipAction(membership.id, 'REJECTED', reason || undefined);
                          }}
                          disabled={actionLoading === membership.id}
                          className="flex-1 bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        ) : (
          /* Groups List View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {purchaseGroups.map((group) => {
              const stats = getGroupStats(group);
              return (
                <div 
                  key={group.id} 
                  className="bg-[var(--input-background-color)] p-4 rounded-xl cursor-pointer hover:bg-gray-800/50 transition-colors"
                  onClick={() => setSelectedGroup(group)}
                >
                  <h3 className="text-white font-semibold mb-2">{group.name}</h3>
                  <p className="text-gray-400 text-sm mb-3">{group.project.name} • {group.project.location}</p>

                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div className="text-center">
                      <p className="text-yellow-400 font-bold text-lg">{stats.pending}</p>
                      <p className="text-gray-400 text-xs">Pending</p>
                    </div>
                    <div className="text-center">
                      <p className="text-green-400 font-bold text-lg">{stats.approved}</p>
                      <p className="text-gray-400 text-xs">Approved</p>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-xs text-gray-500">
                    <span>Min: {group.minParticipants} members</span>
                    <span>{formatDate(group.createdAt)}</span>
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