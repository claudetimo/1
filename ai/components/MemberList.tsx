
import React from 'react';
import { User } from '../types';

interface MemberListProps {
  users: User[];
}

export const MemberList: React.FC<MemberListProps> = ({ users }) => {
  // Sort users: Online first, then Idle, etc.
  const onlineUsers = users.filter(u => u.status !== 'offline');
  const offlineUsers = users.filter(u => u.status === 'offline');

  const renderUser = (user: User) => (
    <div key={user.id} className="flex items-center px-2 py-2 hover:bg-gray-700 rounded cursor-pointer opacity-90 hover:opacity-100 group">
      <div className="relative mr-3">
        <img src={user.avatar} alt={user.username} className={`w-8 h-8 rounded-full object-cover ${user.status === 'offline' ? 'grayscale opacity-70' : ''}`} />
        <div className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 border-[3px] border-gray-800 rounded-full 
          ${user.status === 'online' ? 'bg-green-500' : 
            user.status === 'idle' ? 'bg-yellow-500' : 
            user.status === 'dnd' ? 'bg-red-500' : 'hidden'
          }`} 
        />
      </div>
      <div className="flex flex-col">
        <div className="flex items-center">
            <span className={`font-medium text-sm ${user.status === 'offline' ? 'text-gray-500' : 'text-gray-300 group-hover:text-gray-100'}`}>
            {user.username}
            </span>
            {user.role && (
                <span className="ml-2 text-[10px] bg-gray-700 text-gray-400 px-1 rounded border border-gray-600">
                    {user.role}
                </span>
            )}
        </div>
        {/* Status Message Mock */}
        {user.status !== 'offline' && <span className="text-[10px] text-gray-500 truncate max-w-[120px]">学习中...</span>}
      </div>
    </div>
  );

  return (
    <div className="w-60 bg-gray-800 hidden lg:flex flex-col h-full border-l border-gray-900 p-3 overflow-y-auto">
      <div className="mb-6">
        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-2">在线 — {onlineUsers.length}</h3>
        {onlineUsers.map(renderUser)}
      </div>

      <div>
        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 px-2">离线 — {offlineUsers.length}</h3>
        {offlineUsers.map(renderUser)}
      </div>
    </div>
  );
};