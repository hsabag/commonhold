import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { usePublicProjects } from '../../hooks/useProjects';
import { apiService } from '../../services/apiService';

const initialState = {
  name: '',
  projectId: '',
  minParticipants: 1,
  maxParticipants: 10,
  terms: '',
  deadline: '',
};

export function CreatePurchaseGroupForm() {
  console.log('CreatePurchaseGroupForm component rendering');
  
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { projects, loading: projectsLoading } = usePublicProjects();
  
  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Pre-select project if projectId is in URL params
  useEffect(() => {
    const projectId = searchParams.get('projectId');
    if (projectId && projects.length > 0) {
      setForm(prev => ({ ...prev, projectId }));
    }
  }, [searchParams, projects]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setForm(prev => ({ 
      ...prev, 
      [name]: name === 'minParticipants' || name === 'maxParticipants' ? parseInt(value) || 1 : value 
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      // Convert deadline to proper format
      const submitData = {
        ...form,
        brokerId: '11111111-1111-1111-1111-111111111111', // TODO: Replace with actual logged-in broker ID
        deadline: form.deadline ? new Date(form.deadline).toISOString() : null,
      };

      await apiService.post('/purchase-groups', submitData);
      
      setSuccess(true);
      setForm(initialState);
      
      // Redirect to purchase groups list after successful creation
      setTimeout(() => {
        navigate('/broker/purchase-groups/list');
      }, 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create purchase group');
    } finally {
      setLoading(false);
    }
  }

  if (projectsLoading) {
    return (
      <div className="relative flex size-full min-h-screen flex-col bg-[var(--background-color)] items-center justify-center">
        <div className="text-white text-lg">Loading projects...</div>
        <div className="mt-4 animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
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
        <div className="max-w-2xl mx-auto">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Project Selection */}
            <div className="bg-[var(--input-background-color)] p-6 rounded-xl">
              <h3 className="text-white text-lg font-semibold mb-4">Project Details</h3>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-[var(--placeholder-color)]" htmlFor="project-id">
                  Select Project *
                </label>
                <select 
                  className="form-select h-14 w-full" 
                  id="project-id" 
                  name="projectId" 
                  value={form.projectId} 
                  onChange={handleChange}
                  required
                >
                  <option value="">Choose a project...</option>
                  {projects.map(project => (
                    <option key={project.id} value={project.id}>
                      {project.name} - {project.location}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Group Name */}
            <div className="bg-[var(--input-background-color)] p-6 rounded-xl">
              <h3 className="text-white text-lg font-semibold mb-4">Group Information</h3>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-[var(--placeholder-color)]" htmlFor="group-name">
                  Group Name *
                </label>
                <input 
                  className="form-input h-14" 
                  id="group-name" 
                  name="name" 
                  value={form.name} 
                  onChange={handleChange} 
                  type="text"
                  placeholder="Enter a name for this purchase group..."
                  required
                />
              </div>
            </div>

            {/* Group Settings */}
            <div className="bg-[var(--input-background-color)] p-6 rounded-xl">
              <h3 className="text-white text-lg font-semibold mb-4">Group Settings</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--placeholder-color)]" htmlFor="min-participants">
                    Minimum Participants *
                  </label>
                  <input 
                    className="form-input h-14" 
                    id="min-participants" 
                    name="minParticipants" 
                    value={form.minParticipants} 
                    onChange={handleChange} 
                    type="number" 
                    min={1}
                    max={form.maxParticipants}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--placeholder-color)]" htmlFor="max-participants">
                    Maximum Participants
                  </label>
                  <input 
                    className="form-input h-14" 
                    id="max-participants" 
                    name="maxParticipants" 
                    value={form.maxParticipants} 
                    onChange={handleChange} 
                    type="number" 
                    min={form.minParticipants}
                    max={100}
                  />
                </div>
              </div>

              <div className="space-y-2 mt-4">
                <label className="text-sm font-medium text-[var(--placeholder-color)]" htmlFor="deadline">
                  Application Deadline
                </label>
                <input 
                  className="form-input h-14" 
                  id="deadline" 
                  name="deadline" 
                  value={form.deadline} 
                  onChange={handleChange} 
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
            </div>

            {/* Terms and Conditions */}
            <div className="bg-[var(--input-background-color)] p-6 rounded-xl">
              <h3 className="text-white text-lg font-semibold mb-4">Terms & Conditions</h3>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-[var(--placeholder-color)]" htmlFor="terms">
                  Group Terms
                </label>
                <textarea 
                  className="form-input min-h-32 resize-none" 
                  id="terms" 
                  name="terms" 
                  value={form.terms} 
                  onChange={handleChange} 
                  placeholder="Enter terms and conditions for this purchase group..."
                  rows={4}
                />
              </div>
            </div>

            {/* Error/Success Messages */}
            {error && (
              <div className="bg-red-600/20 border border-red-600/50 text-red-400 p-4 rounded-xl">
                {error}
              </div>
            )}
            
            {success && (
              <div className="bg-green-600/20 border border-green-600/50 text-green-400 p-4 rounded-xl">
                Purchase group created successfully! Redirecting...
              </div>
            )}

            {/* Submit Button */}
            <div className="flex flex-col md:flex-row gap-4">
              <button 
                type="button"
                onClick={() => navigate('/broker/purchase-groups/list')}
                className="flex-1 bg-[var(--input-background-color)] text-white py-3 px-6 rounded-lg font-semibold hover:bg-gray-800/50 transition-colors"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="flex-1 bg-[var(--primary-color)] text-[var(--text-dark-color)] py-3 px-6 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50" 
                disabled={loading || !form.projectId}
              >
                {loading ? 'Creating...' : 'Create Purchase Group'}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}