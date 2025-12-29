import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

interface PurchaseGroup {
  id: string;
  name: string;
  project: {
    id: string;
    name: string;
    location: string;
    images?: string[];
  };
  maxMembers?: number;
  minParticipants: number;
  deadline: string;
  createdAt: string;
  terms?: string;
  status: string;
  memberships: {
    id: string;
    status: 'PENDING' | 'APPROVED' | 'REJECTED';
    buyer: {
      id: string;
      name: string;
      email?: string;
    };
    applicationMessage?: string;
    createdAt: string;
  }[];
}

export function BrokerPurchaseGroupDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [purchaseGroup, setPurchaseGroup] = useState<PurchaseGroup | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  useEffect(() => {
    const fetchPurchaseGroup = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        const response = await fetch(`http://localhost:3333/api/purchase-groups/${id}`);
        if (!response.ok) throw new Error('Failed to fetch purchase group');
        
        const group = await response.json();
        setPurchaseGroup(group);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load purchase group');
      } finally {
        setLoading(false);
      }
    };

    fetchPurchaseGroup();
  }, [id]);

  const handleMembershipAction = async (membershipId: string, action: 'APPROVED' | 'REJECTED', rejectionReason?: string) => {
    if (!purchaseGroup) return;

    try {
      setActionLoading(membershipId);
      
      const response = await fetch(`http://localhost:3333/api/group-memberships/${membershipId}/status`, {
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

      // Refresh the purchase group data
      const updatedResponse = await fetch(`http://localhost:3333/api/purchase-groups/${id}`);
      const updatedGroup = await updatedResponse.json();
      setPurchaseGroup(updatedGroup);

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

  const getMainImage = (images?: string[]) => {
    return images && images.length > 0 
      ? images[0] 
      : 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80';
  };

  if (loading) {
    return (
      <div className="relative flex size-full min-h-screen flex-col bg-[var(--background-color)] items-center justify-center">
        <div className="text-white text-lg">Loading purchase group...</div>
        <div className="mt-4 animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
      </div>
    );
  }

  if (error || !purchaseGroup) {
    return (
      <div className="relative flex size-full min-h-screen flex-col bg-[var(--background-color)] items-center justify-center">
        <div className="text-red-400 text-lg mb-4">Failed to load purchase group</div>
        <div className="text-gray-400 text-sm mb-4">{error || 'Purchase group not found'}</div>
        <button 
          onClick={() => navigate('/broker/purchase-groups/list')} 
          className="px-4 py-2 bg-[var(--primary-color)] text-[var(--text-dark-color)] rounded-lg hover:opacity-90"
        >
          Back to Purchase Groups
        </button>
      </div>
    );
  }

  const stats = getGroupStats(purchaseGroup);
  const isDeadlinePassed = purchaseGroup.deadline && new Date(purchaseGroup.deadline) < new Date();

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
              Purchase Group Details
            </h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow p-4">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Project Info */}
          <div className="bg-[var(--input-background-color)] rounded-xl overflow-hidden">
            <div className="aspect-video bg-gray-700">
              <img
                src={getMainImage(purchaseGroup.project.images)}
                alt={purchaseGroup.project.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80';
                }}
              />
            </div>
            <div className="p-6">
              <h2 className="text-white text-2xl font-bold mb-2">{purchaseGroup.name}</h2>
              <p className="text-gray-400 mb-4">{purchaseGroup.project.name} • {purchaseGroup.project.location}</p>
              
              {/* Group Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center bg-gray-800/50 rounded-lg p-3">
                  <p className="text-white font-bold text-xl">{stats.total}</p>
                  <p className="text-gray-400 text-sm">Total Applications</p>
                </div>
                <div className="text-center bg-gray-800/50 rounded-lg p-3">
                  <p className="text-yellow-400 font-bold text-xl">{stats.pending}</p>
                  <p className="text-gray-400 text-sm">Pending</p>
                </div>
                <div className="text-center bg-gray-800/50 rounded-lg p-3">
                  <p className="text-green-400 font-bold text-xl">{stats.approved}</p>
                  <p className="text-gray-400 text-sm">Approved</p>
                </div>
                <div className="text-center bg-gray-800/50 rounded-lg p-3">
                  <p className="text-red-400 font-bold text-xl">{stats.rejected}</p>
                  <p className="text-gray-400 text-sm">Rejected</p>
                </div>
              </div>
            </div>
          </div>

          {/* Group Details */}
          <div className="bg-[var(--input-background-color)] p-6 rounded-xl">
            <h3 className="text-white text-lg font-semibold mb-4">Group Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-gray-400 text-sm">Minimum Participants</p>
                <p className="text-white font-semibold">{purchaseGroup.minParticipants}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Deadline</p>
                <p className={`font-semibold ${isDeadlinePassed ? 'text-red-400' : 'text-white'}`}>
                  {purchaseGroup.deadline ? new Date(purchaseGroup.deadline).toLocaleDateString() : 'No deadline set'}
                  {isDeadlinePassed && ' (Expired)'}
                </p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Status</p>
                <p className="text-white font-semibold capitalize">{purchaseGroup.status}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Created</p>
                <p className="text-white font-semibold">{new Date(purchaseGroup.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
            
            {purchaseGroup.terms && (
              <div className="mt-4">
                <p className="text-gray-400 text-sm mb-2">Terms & Conditions</p>
                <p className="text-white">{purchaseGroup.terms}</p>
              </div>
            )}
          </div>

          {/* Applications */}
          <div className="bg-[var(--input-background-color)] p-6 rounded-xl">
            <h3 className="text-white text-lg font-semibold mb-4">Applications ({stats.total})</h3>
            
            {purchaseGroup.memberships.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <span className="material-symbols-outlined text-4xl mb-2 block">person_add</span>
                <p>No applications yet</p>
                <p className="text-sm">Applications will appear here as buyers join this group</p>
              </div>
            ) : (
              <div className="space-y-4">
                {purchaseGroup.memberships.map((membership) => (
                  <div key={membership.id} className="bg-gray-800/50 p-4 rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="text-white font-semibold">{membership.buyer.name}</h4>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            membership.status === 'APPROVED' ? 'bg-green-600/20 text-green-400' :
                            membership.status === 'PENDING' ? 'bg-yellow-600/20 text-yellow-400' :
                            'bg-red-600/20 text-red-400'
                          }`}>
                            {membership.status}
                          </span>
                        </div>
                        <p className="text-gray-400 text-sm mb-2">Applied: {new Date(membership.createdAt).toLocaleDateString()}</p>
                        {membership.applicationMessage && (
                          <p className="text-gray-300 text-sm">{membership.applicationMessage}</p>
                        )}
                      </div>
                      
                      {membership.status === 'PENDING' && (
                        <div className="flex gap-2 ml-4">
                          <button
                            onClick={() => handleMembershipAction(membership.id, 'APPROVED')}
                            disabled={actionLoading === membership.id}
                            className="bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleMembershipAction(membership.id, 'REJECTED')}
                            disabled={actionLoading === membership.id}
                            className="bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}