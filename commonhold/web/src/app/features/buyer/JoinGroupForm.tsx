import React, { useState } from 'react';

export function JoinGroupForm({ groups }: { groups: { id: string; name: string }[] }) {
  const [groupId, setGroupId] = useState('');
  const [intent, setIntent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);
    try {
      const res = await fetch('http://localhost:3000/groups/' + groupId + '/join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ intent }),
      });
      if (!res.ok) throw new Error('Failed to join group');
      setSuccess(true);
      setGroupId('');
      setIntent('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to join group');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="space-y-4 p-4" onSubmit={handleSubmit}>
      <div className="space-y-2">
        <label className="text-sm font-medium text-[var(--placeholder-color)]" htmlFor="group-id">Purchase Group</label>
        <select className="form-input h-14" id="group-id" value={groupId} onChange={e => setGroupId(e.target.value)}>
          <option value="">Select a group</option>
          {groups.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
        </select>
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-[var(--placeholder-color)]" htmlFor="intent">Intent Declaration</label>
        <textarea className="form-input min-h-36 resize-none" id="intent" value={intent} onChange={e => setIntent(e.target.value)} placeholder="I want to join because..." />
      </div>
      <button type="submit" className="bg-[var(--primary-color)] text-[var(--text-dark-color)] rounded-xl px-6 py-3 font-bold w-full mt-4" disabled={loading}>{loading ? 'Joining...' : 'Join Group'}</button>
      {error && <div className="text-red-500 mt-2">{error}</div>}
      {success && <div className="text-green-500 mt-2">Joined group successfully!</div>}
    </form>
  );
}
