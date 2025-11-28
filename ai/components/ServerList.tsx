import React from 'react';
import { Server } from '../types';
import { Plus } from 'lucide-react';
import { Logo } from './Logo';

interface ServerListProps {
  servers: Server[];
  activeServerId: string;
  onSelectServer: (id: string) => void;
}

export const ServerList: React.FC<ServerListProps> = ({ servers, activeServerId, onSelectServer }) => {
  return (
    <div className="w-[72px] bg-gray-950 flex flex-col items-center py-3 space-y-2 h-full overflow-y-auto no-scrollbar border-r border-gray-900">
      {/* Home / DM Placeholder */}
      <button className="group relative flex items-center justify-center w-12 h-12 rounded-[24px] bg-gray-700 hover:bg-discord-blurple hover:rounded-[16px] transition-all duration-200 shadow-md">
        <Logo className="text-gray-100 transition-colors" size={28} />
        {/* Tooltip hint could go here */}
      </button>

      <div className="w-8 h-[2px] bg-gray-700 rounded-lg my-2 mx-auto" />

      {servers.map((server) => {
        const isActive = activeServerId === server.id;
        return (
          <div key={server.id} className="relative group w-full flex justify-center">
            {/* Active/Hover Pill Indicator */}
            <div
              className={`absolute left-0 top-1/2 -translate-y-1/2 bg-white rounded-r-lg transition-all duration-200 
              ${isActive ? 'h-8 w-1' : 'h-2 w-1 scale-0 group-hover:scale-100'}`}
            />
            
            <button
              onClick={() => onSelectServer(server.id)}
              className={`w-12 h-12 rounded-[24px] overflow-hidden transition-all duration-200 hover:rounded-[16px] shadow-sm
              ${isActive ? 'rounded-[16px] ring-2 ring-offset-2 ring-offset-gray-900 ring-discord-blurple' : ''}`}
            >
              <img src={server.icon} alt={server.name} className="w-full h-full object-cover" />
            </button>
          </div>
        );
      })}

      {/* Add Server Button */}
      <button className="group flex items-center justify-center w-12 h-12 rounded-[24px] bg-gray-700 hover:bg-discord-green hover:rounded-[16px] transition-all duration-200 text-discord-green hover:text-white mt-2">
        <Plus size={24} />
      </button>
    </div>
  );
};