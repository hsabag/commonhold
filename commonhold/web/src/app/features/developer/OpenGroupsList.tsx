import React from 'react';

export function OpenGroupsList({ groups }: { groups: { id: string; name: string }[] }) {
  return (
    <div className="p-4">
      <h2 className="text-lg font-bold mb-4">Open Groups</h2>
      <ul className="space-y-4">
        {groups.map(group => (
          <li key={group.id} className="bg-[var(--input-background-color)] rounded-xl p-4">
            <div className="font-bold">{group.name}</div>
            {/* TODO: Add engagement actions */}
          </li>
        ))}
      </ul>
    </div>
  );
}
