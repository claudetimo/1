
import React, { useState } from 'react';
import { Server, Channel, User } from '../types';
import { Hash, Volume2, ChevronDown, Settings, Mic, Headphones, Sparkles, MicOff, VolumeX, Power } from 'lucide-react';

interface ChannelListProps {
  server: Server;
  activeChannelId: string;
  currentUser: User;
  onSelectChannel: (channel: Channel) => void;
  onOpenProfile: () => void;
  onAppClose: () => void;
}

export const ChannelList: React.FC<ChannelListProps> = ({ server, activeChannelId, currentUser, onSelectChannel, onOpenProfile, onAppClose }) => {
  const [micMuted, setMicMuted] = useState(false);
  const [deafened, setDeafened] = useState(false);
  const [volume, setVolume] = useState(75);
  const [showVolumeControl, setShowVolumeControl] = useState(false);

  return (
    <div className="w-60 bg-gray-850 flex flex-col h-full border-r border-gray-900 relative">
      {/* Server Header */}
      <div className="h-12 px-4 flex items-center justify-between shadow-sm hover:bg-gray-750 transition-colors cursor-pointer border-b border-gray-900">
        <h2 className="font-bold text-gray-100 truncate">{server.name}</h2>
        <ChevronDown size={16} className="text-gray-400" />
      </div>

      {/* Channels Scroll Area */}
      <div className="flex-1 overflow-y-auto p-2 space-y-4 custom-scrollbar">
        {server.categories.map((category) => (
          <div key={category.id}>
            <div className="flex items-center justify-between px-2 mb-1 text-xs font-bold text-gray-400 uppercase tracking-wide hover:text-gray-300 cursor-pointer">
              <div className="flex items-center">
                <ChevronDown size={10} className="mr-1" />
                {category.name}
              </div>
            </div>
            
            <div className="space-y-[2px]">
              {category.channels.map((channel) => {
                const isActive = activeChannelId === channel.id;
                const isAi = channel.type === 'ai';
                return (
                  <button
                    key={channel.id}
                    onClick={() => onSelectChannel(channel)}
                    className={`group w-full flex items-center px-2 py-[6px] rounded mx-0 transition-colors
                      ${isActive ? 'bg-gray-600/60 text-white' : 'text-gray-400 hover:bg-gray-750 hover:text-gray-200'}
                    `}
                  >
                    {isAi ? (
                         <Sparkles size={18} className="mr-1.5 text-pink-400" />
                    ) : channel.type === 'voice' ? (
                      <Volume2 size={18} className="mr-1.5 text-gray-500 group-hover:text-gray-300" />
                    ) : (
                      <Hash size={18} className="mr-1.5 text-gray-500 group-hover:text-gray-300" />
                    )}
                    
                    <span className={`truncate font-medium ${isAi ? 'text-pink-300' : ''}`}>{channel.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* User Controls (Bottom Sticky) */}
      <div className="bg-gray-900/90 p-2 flex items-center justify-between relative z-20">
        {/* Volume Popup */}
        {showVolumeControl && (
           <div className="absolute bottom-14 right-2 w-32 bg-gray-800 p-4 rounded-lg shadow-xl border border-gray-700 flex flex-col items-center space-y-2 animate-in slide-in-from-bottom-2 duration-200">
               <span className="text-xs text-gray-300 font-bold mb-1">输出音量</span>
               <input 
                type="range" 
                min="0" 
                max="100" 
                value={volume} 
                onChange={(e) => setVolume(Number(e.target.value))}
                className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-discord-blurple"
               />
               <span className="text-xs text-gray-400">{volume}%</span>
           </div>
        )}

        <div 
          className="flex items-center space-x-2 hover:bg-gray-800 p-1 rounded cursor-pointer min-w-0 transition-colors"
          onClick={onOpenProfile}
          title="用户设置"
        >
          <div className="relative">
            <img src={currentUser.avatar} alt="User" className="w-8 h-8 rounded-full hover:opacity-80 transition-opacity" />
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-900"></div>
          </div>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-white truncate max-w-[80px]">{currentUser.username}</div>
            <div className="text-xs text-gray-400 truncate max-w-[80px]">#{currentUser.id}</div>
          </div>
        </div>

        <div className="flex items-center space-x-1">
          <button 
            onClick={() => setMicMuted(!micMuted)}
            className={`p-1.5 hover:bg-gray-750 rounded relative ${micMuted ? 'text-red-500' : 'text-gray-400 hover:text-gray-100'}`}
            title={micMuted ? "取消静音" : "静音"}
          >
            {micMuted ? <MicOff size={18} /> : <Mic size={18} />}
          </button>
          
          <button 
            onClick={() => {
                setDeafened(!deafened);
                setShowVolumeControl(!showVolumeControl);
            }}
            className={`p-1.5 hover:bg-gray-750 rounded relative ${deafened ? 'text-red-500' : 'text-gray-400 hover:text-gray-100'}`}
            title="耳机/音量"
          >
            {deafened ? <VolumeX size={18} /> : <Headphones size={18} />}
          </button>
          
          <button className="p-1.5 hover:bg-gray-750 rounded text-gray-400 hover:text-gray-100" title="设置">
            <Settings size={18} />
          </button>

          <button 
            onClick={onAppClose}
            className="p-1.5 hover:bg-gray-750 rounded text-gray-400 hover:text-red-500 transition-colors"
            title="关闭应用"
          >
            <Power size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};