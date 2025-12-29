import React, { useState } from 'react';

const initialState = {
  plans: '',
  costs: '',
  timelines: '',
  regulatoryInfo: '',
};

export function NewProjectSubmission() {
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
      const res = await fetch('http://localhost:3000/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Failed to submit project');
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
        <label className="text-sm font-medium text-[var(--placeholder-color)]" htmlFor="plans">Plans</label>
        <input className="form-input h-14" id="plans" name="plans" value={form.plans} onChange={handleChange} placeholder="Upload plans..." type="text" />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-[var(--placeholder-color)]" htmlFor="costs">Costs</label>
        <input className="form-input h-14" id="costs" name="costs" value={form.costs} onChange={handleChange} placeholder="Enter costs..." type="text" />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-[var(--placeholder-color)]" htmlFor="timelines">Timelines</label>
        <input className="form-input h-14" id="timelines" name="timelines" value={form.timelines} onChange={handleChange} placeholder="Enter timelines..." type="text" />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-[var(--placeholder-color)]" htmlFor="regulatoryInfo">Regulatory Info</label>
        <textarea className="form-input min-h-36 resize-none" id="regulatoryInfo" name="regulatoryInfo" value={form.regulatoryInfo} onChange={handleChange} placeholder="Enter regulatory info..." />
      </div>
      <button type="submit" className="bg-[var(--primary-color)] text-[var(--text-dark-color)] rounded-xl px-6 py-3 font-bold w-full mt-4" disabled={loading}>{loading ? 'Submitting...' : 'Submit Project'}</button>
      {error && <div className="text-red-500 mt-2">{error}</div>}
      {success && <div className="text-green-500 mt-2">Project submitted for evaluation!</div>}
    </form>
  );
}
