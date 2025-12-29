import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const initialState = {
  name: '',
  address: '',
  description: '',
  type: 'Residential',
  status: 'Draft',
};

export function NewProjectForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent, isDraft = false) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);
    
    const submitData = { ...form, status: isDraft ? 'Draft' : 'Published' };
    
    try {
      const res = await fetch('http://localhost:3333/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submitData),
      });
      if (!res.ok) throw new Error('Failed to create project');
      setSuccess(true);
      setForm(initialState);
      
      // Redirect to project list after successful creation
      setTimeout(() => {
        navigate('/broker/projects/list');
      }, 1000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative flex size-full min-h-screen flex-col bg-[var(--background-color)] justify-between">
      <div className="sticky top-0 z-10 bg-[var(--background-color)]">
        <header className="flex items-center p-4 pb-2 justify-between">
          <button 
            onClick={() => navigate('/broker/projects/list')}
            className="text-white hover:bg-white/10 transition-colors rounded-full p-2"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">New Project</h1>
        </header>
      </div>
      
      <main className="flex-grow p-4 space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-[var(--placeholder-color)]" htmlFor="project-name">Project Name</label>
          <input 
            className="form-input h-14" 
            id="project-name" 
            name="name" 
            value={form.name} 
            onChange={handleChange} 
            placeholder="e.g. The Grand Heights" 
            type="text" 
          />
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium text-[var(--placeholder-color)]" htmlFor="project-address">Project Address</label>
          <input 
            className="form-input h-14" 
            id="project-address" 
            name="address" 
            value={form.address} 
            onChange={handleChange} 
            placeholder="e.g. 123 Main St, Anytown" 
            type="text" 
          />
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium text-[var(--placeholder-color)]" htmlFor="project-description">Project Description</label>
          <textarea 
            className="form-input min-h-36 resize-none" 
            id="project-description" 
            name="description" 
            value={form.description} 
            onChange={handleChange} 
            placeholder="Describe the project..." 
          />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-[var(--placeholder-color)]" htmlFor="project-type">Project Type</label>
            <select className="form-select h-14" id="project-type" name="type" value={form.type} onChange={handleChange}>
              <option>Residential</option>
              <option>Commercial</option>
              <option>Mixed-use</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-[var(--placeholder-color)]" htmlFor="project-status">Status</label>
            <select className="form-select h-14" id="project-status" name="status" value={form.status} onChange={handleChange}>
              <option>Draft</option>
              <option>Published</option>
            </select>
          </div>
        </div>
        
        <div className="space-y-2">
          <span className="text-sm font-medium text-[var(--placeholder-color)]">Media</span>
          <div className="flex items-center justify-center w-full">
            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-xl cursor-pointer bg-[var(--input-background-color)] border-[var(--placeholder-color)] hover:bg-[#2c523a]" htmlFor="dropzone-file">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <span className="material-symbols-outlined text-[var(--placeholder-color)] mb-2">cloud_upload</span>
                <p className="mb-2 text-sm text-[var(--placeholder-color)]"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                <p className="text-xs text-[var(--placeholder-color)]/70">SVG, PNG, JPG or GIF (MAX. 800x400px)</p>
              </div>
              <input className="hidden" id="dropzone-file" type="file" />
            </label>
          </div>
        </div>
        
        {error && <div className="text-red-400 p-3 bg-red-900/20 rounded-xl">{error}</div>}
        {success && <div className="text-green-400 p-3 bg-green-900/20 rounded-xl">Project created successfully!</div>}
      </main>
      
      <footer className="sticky bottom-0 bg-[var(--background-color)] p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <button 
            onClick={(e) => handleSubmit(e, true)} 
            disabled={loading}
            className="btn-secondary flex-1"
          >
            <span>{loading ? 'Saving...' : 'Save as Draft'}</span>
          </button>
          <button 
            onClick={(e) => handleSubmit(e, false)} 
            disabled={loading}
            className="btn-primary flex-1"
          >
            <span>{loading ? 'Publishing...' : 'Publish Project'}</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
