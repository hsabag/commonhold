import React from 'react';

export function GroupStatusDashboard({ group }: { group: { id: string; name: string; participants: number; status: string; meetingDates: string[]; progress: string } }) {
  return (
    <div className="p-4">
      <h2 className="text-lg font-bold mb-4">Group Status</h2>
      <div className="bg-[var(--input-background-color)] rounded-xl p-4">
        <div className="font-bold">{group.name}</div>
        <div>Participants: {group.participants}%</div>
        <div>Status: {group.status}</div>
        <div>Meeting Dates: {group.meetingDates.join(', ')}</div>
        <div>Progress: {group.progress}</div>
      </div>
    </div>
  );
}
