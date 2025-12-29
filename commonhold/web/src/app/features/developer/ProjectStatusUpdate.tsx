import React, { useState } from 'react';

const initialState = {
  planning: '',
  permits: '',
  construction: '',
};

export function ProjectStatusUpdate() {
  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);
    try {
      const res = await fetch('http://localhost:3000/projects/status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Failed to update status');
      setSuccess(true);
      setForm(initialState);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="space-y-4 p-4" onSubmit={handleSubmit}>
      <div className="space-y-2">
        <label className="text-sm font-medium text-[var(--placeholder-color)]" htmlFor="planning">Planning</label>
        <input className="form-input h-14" id="planning" name="planning" value={form.planning} onChange={handleChange} placeholder="Planning status..." type="text" />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-[var(--placeholder-color)]" htmlFor="permits">Permits</label>
        <input className="form-input h-14" id="permits" name="permits" value={form.permits} onChange={handleChange} placeholder="Permits status..." type="text" />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-[var(--placeholder-color)]" htmlFor="construction">Construction</label>
        <input className="form-input h-14" id="construction" name="construction" value={form.construction} onChange={handleChange} placeholder="Construction status..." type="text" />
      </div>
      <button type="submit" className="bg-[var(--primary-color)] text-[var(--text-dark-color)] rounded-xl px-6 py-3 font-bold w-full mt-4" disabled={loading}>{loading ? 'Updating...' : 'Update Status'}</button>
      {error && <div className="text-red-500 mt-2">{error}</div>}
      {success && <div className="text-green-500 mt-2">Project status updated!</div>}
    </form>
  );
}
