import React from 'react';

export function GroupManagement({ groups }: { groups: any[] }) {
  // TODO: Add actions for update, add/remove buyers, send messages, close/delete group
  return (
    <div className="p-4">
      <h2 className="text-lg font-bold mb-4">Manage Purchase Groups</h2>
      <ul className="space-y-4">
        {groups.map(group => (
          <li key={group.id} className="bg-[var(--input-background-color)] rounded-xl p-4">
            <div className="font-bold">{group.name}</div>
            <div>Status: {group.status}</div>
            <div>Participants: {group.participants.length}</div>
            {/* TODO: Add management actions */}
          </li>
        ))}
      </ul>
    </div>
  );
}
