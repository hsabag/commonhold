import React, { useState } from 'react';

const initialState = {
  name: '',
  projectId: '',
  minParticipants: 1,
  terms: '',
  deadline: '',
};

export function PurchaseGroupForm({ projects }: { projects: { id: string; name: string }[] }) {
  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);
    try {
      const res = await fetch('http://localhost:3000/groups', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Failed to create group');
      setSuccess(true);
      setForm(initialState);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create group');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="space-y-4 p-4" onSubmit={handleSubmit}>
      <div className="space-y-2">
        <label className="text-sm font-medium text-[var(--placeholder-color)]" htmlFor="project-id">Project</label>
        <select className="form-input h-14" id="project-id" name="projectId" value={form.projectId} onChange={handleChange}>
          <option value="">Select a project</option>
          {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-[var(--placeholder-color)]" htmlFor="group-name">Group Name</label>
        <input className="form-input h-14" id="group-name" name="name" value={form.name} onChange={handleChange} type="text" placeholder="Enter group name..." required />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-[var(--placeholder-color)]" htmlFor="min-participants">Minimum Participants</label>
        <input className="form-input h-14" id="min-participants" name="minParticipants" value={form.minParticipants} onChange={handleChange} type="number" min={1} />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-[var(--placeholder-color)]" htmlFor="terms">Terms</label>
        <textarea className="form-input min-h-36 resize-none" id="terms" name="terms" value={form.terms} onChange={handleChange} placeholder="Group terms..." />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-[var(--placeholder-color)]" htmlFor="deadline">Deadline</label>
        <input className="form-input h-14" id="deadline" name="deadline" value={form.deadline} onChange={handleChange} type="date" />
      </div>
      <button type="submit" className="bg-[var(--primary-color)] text-[var(--text-dark-color)] rounded-xl px-6 py-3 font-bold w-full mt-4" disabled={loading}>{loading ? 'Creating...' : 'Create Group'}</button>
      {error && <div className="text-red-500 mt-2">{error}</div>}
      {success && <div className="text-green-500 mt-2">Group created successfully!</div>}
    </form>
  );
}
