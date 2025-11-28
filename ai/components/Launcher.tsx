
import React from 'react';
import { Logo } from './Logo';

interface LauncherProps {
  onLaunch: () => void;
}

export const Launcher: React.FC<LauncherProps> = ({ onLaunch }) => {
  return (
    <div 
      className="fixed inset-0 flex flex-col items-center justify-center bg-cover bg-center transition-all duration-500"
      style={{ backgroundImage: 'url("https://picsum.photos/1920/1080?blur=4&random=wallpaper")' }}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
      
      <div className="relative z-10 flex flex-col items-center group cursor-pointer" onClick={onLaunch}>
        <div 
          className="relative flex items-center justify-center w-28 h-28 bg-gray-900/90 rounded-[28px] hover:bg-gray-800 shadow-[0_10px_40px_rgba(0,0,0,0.5)] transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 ring-1 ring-white/10 hover:ring-discord-blurple/50"
          title="启动 claudetimo"
        >
          {/* Inner Glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-[28px]" />
          
          {/* Icon */}
          <Logo size={56} className="text-gray-200 group-hover:text-white transition-colors duration-300 drop-shadow-lg" />
          
          {/* Notification Badge (Simulation) */}
          <div className="absolute -top-1 -right-1 w-7 h-7 bg-red-500 rounded-full border-4 border-gray-900/90 flex items-center justify-center shadow-lg">
             <span className="text-white text-[10px] font-bold">1</span>
          </div>
        </div>

        <div className="mt-4 text-center">
          <h2 className="text-white font-semibold text-lg tracking-wide drop-shadow-md group-hover:text-discord-blurple transition-colors">claudetimo</h2>
          <p className="text-gray-300/80 text-xs mt-1 font-medium bg-black/30 px-3 py-1 rounded-full backdrop-blur-md">点击启动应用程序</p>
        </div>
      </div>
      
      <div className="absolute bottom-8 text-white/30 text-xs font-mono">
        v1.0.0 • 已授权校园网访问
      </div>
    </div>
  );
};