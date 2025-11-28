
import React from 'react';
import { User } from '../types';
import { X, Shield, Award, Calendar, Mail } from 'lucide-react';

interface UserProfileProps {
  user: User;
  onClose: () => void;
}

export const UserProfile: React.FC<UserProfileProps> = ({ user, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm" onClick={onClose}>
      <div className="w-[600px] bg-gray-900 rounded-xl overflow-hidden shadow-2xl border border-gray-800 relative animate-in fade-in zoom-in duration-200" onClick={e => e.stopPropagation()}>
        {/* Banner */}
        <div className="h-32 bg-gradient-to-r from-discord-blurple to-purple-600 relative">
             {/* Close Button */}
             <button onClick={onClose} className="absolute top-4 right-4 bg-black/20 hover:bg-black/40 p-2 rounded-full text-white transition-colors">
                <X size={20} />
             </button>
        </div>

        {/* Avatar */}
        <div className="px-6 relative">
          <div className="absolute -top-16 rounded-full p-2 bg-gray-900">
            <img src={user.avatar} className="w-32 h-32 rounded-full object-cover border-4 border-gray-900" alt="Avatar" />
            <div className={`absolute bottom-4 right-4 w-6 h-6 rounded-full border-4 border-gray-900 
                ${user.status === 'online' ? 'bg-green-500' : 
                  user.status === 'idle' ? 'bg-yellow-500' : 
                  user.status === 'dnd' ? 'bg-red-500' : 'bg-gray-500'}`} 
            />
          </div>
        </div>

        {/* Content */}
        <div className="pt-20 px-6 pb-8">
          <div className="flex justify-between items-start mb-4">
            <div>
                <h2 className="text-2xl font-bold text-white flex items-center">
                    {user.username}
                    {user.role && <span className="ml-2 text-xs bg-discord-blurple text-white px-2 py-0.5 rounded uppercase font-bold tracking-wide">{user.role}</span>}
                </h2>
                <p className="text-gray-400 font-mono text-sm">#{user.id}</p>
            </div>
            <button className="bg-discord-green text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-opacity-90 transition">
                发送消息
            </button>
          </div>

          <hr className="border-gray-800 my-4" />

          <div className="space-y-4">
            <div>
                <h3 className="text-xs font-bold text-gray-300 uppercase mb-2">关于我</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                    {user.bio || "热衷于UI/UX和生成式AI的设计系学生。总是在图书馆找咖啡搭子！🎨 ☕"}
                </p>
            </div>

            <div>
                <h3 className="text-xs font-bold text-gray-300 uppercase mb-2">加入时间</h3>
                <div className="flex items-center text-gray-400 text-sm">
                    <Calendar size={16} className="mr-2" />
                    <span>2023年9月20日</span>
                </div>
            </div>

            <div>
                <h3 className="text-xs font-bold text-gray-300 uppercase mb-2">身份组</h3>
                <div className="flex flex-wrap gap-2">
                    <div className="flex items-center space-x-1 bg-gray-800 border border-gray-700 px-2 py-1 rounded text-xs text-gray-300">
                        <Shield size={12} className="text-discord-yellow" />
                        <span>学生</span>
                    </div>
                    <div className="flex items-center space-x-1 bg-gray-800 border border-gray-700 px-2 py-1 rounded text-xs text-gray-300">
                        <Award size={12} className="text-pink-400" />
                        <span>设计师</span>
                    </div>
                </div>
            </div>
            
            {/* Mocking "Note" section */}
            <div>
                <h3 className="text-xs font-bold text-gray-300 uppercase mb-2">备注</h3>
                <input type="text" placeholder="点击添加备注" className="w-full bg-transparent text-sm text-gray-300 placeholder-gray-600 focus:outline-none border-b border-transparent focus:border-gray-600 pb-1 transition-colors" />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};