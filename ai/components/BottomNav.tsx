
import React from 'react';
import { Home, Compass, ShoppingBag, User, FileText } from 'lucide-react';
import { AppView } from '../types';

interface BottomNavProps {
  currentView: AppView;
  onChangeView: (view: AppView) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentView, onChangeView }) => {
  const navItems: { id: AppView; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: '主页', icon: <Home size={24} /> },
    { id: 'discover', label: '发现', icon: <Compass size={24} /> },
    { id: 'docs', label: '文档', icon: <FileText size={24} /> },
    { id: 'shop', label: '商店', icon: <ShoppingBag size={24} /> },
    { id: 'me', label: '我的', icon: <User size={24} /> },
  ];

  return (
    <div className="h-16 bg-gray-950 border-t border-gray-900 flex items-center justify-around shrink-0 relative z-50 shadow-2xl">
      {navItems.map((item) => {
        const isActive = currentView === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onChangeView(item.id)}
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-all duration-200 group
              ${isActive ? 'text-discord-blurple' : 'text-gray-500 hover:text-gray-300 hover:bg-gray-900/50'}
            `}
          >
            <div className={`p-1.5 rounded-full transition-all ${isActive ? 'bg-discord-blurple/10 translate-y-[-2px]' : 'group-hover:-translate-y-1'}`}>
                {item.icon}
            </div>
            <span className={`text-[10px] font-bold tracking-wide ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-70'} transition-opacity`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};