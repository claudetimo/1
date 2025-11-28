
import React, { useState } from 'react';
import { Search, UserPlus, Server, Hash, Star, Flame, Zap } from 'lucide-react';

export const Discover: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'hot' | 'official' | 'add'>('hot');

  const hotServers = [
    { id: 1, name: 'Genshin Impact 官方', members: '1.2M', icon: 'https://picsum.photos/100/100?random=101', tags: ['游戏', '二次元'] },
    { id: 2, name: 'Midjourney AI 交流', members: '800k', icon: 'https://picsum.photos/100/100?random=102', tags: ['AI', '艺术'] },
    { id: 3, name: '代码巢穴', members: '450k', icon: 'https://picsum.photos/100/100?random=103', tags: ['开发', '技术'] },
    { id: 4, name: 'Minecraft 联机', members: '600k', icon: 'https://picsum.photos/100/100?random=104', tags: ['游戏'] },
  ];

  const officialServers = [
    { id: 5, name: 'claudetimo 公告', members: 'All', icon: 'https://picsum.photos/100/100?random=105', desc: '官方更新与新闻' },
    { id: 6, name: '大学联盟中心', members: '50k', icon: 'https://picsum.photos/100/100?random=106', desc: '连接全世界的大学生' },
  ];

  return (
    <div className="flex-1 bg-gray-850 overflow-y-auto custom-scrollbar p-8">
      {/* Header / Search */}
      <div className="max-w-4xl mx-auto mb-10">
        <h1 className="text-3xl font-bold text-white mb-2">发现</h1>
        <p className="text-gray-400 mb-6">寻找社区、好友以及最棒的服务器。</p>
        
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
          <input 
            type="text" 
            placeholder="搜索服务器、社区或兴趣..." 
            className="w-full bg-gray-900 border border-gray-700 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-discord-blurple focus:ring-1 focus:ring-discord-blurple transition-all"
          />
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="max-w-4xl mx-auto flex space-x-6 border-b border-gray-700 mb-8">
        <button 
          onClick={() => setActiveTab('hot')}
          className={`pb-3 px-2 flex items-center space-x-2 border-b-2 transition-colors ${activeTab === 'hot' ? 'border-discord-blurple text-white' : 'border-transparent text-gray-400 hover:text-gray-200'}`}
        >
          <Flame size={18} />
          <span>热门服务器</span>
        </button>
        <button 
          onClick={() => setActiveTab('official')}
          className={`pb-3 px-2 flex items-center space-x-2 border-b-2 transition-colors ${activeTab === 'official' ? 'border-discord-blurple text-white' : 'border-transparent text-gray-400 hover:text-gray-200'}`}
        >
          <Zap size={18} />
          <span>官方推荐</span>
        </button>
        <button 
          onClick={() => setActiveTab('add')}
          className={`pb-3 px-2 flex items-center space-x-2 border-b-2 transition-colors ${activeTab === 'add' ? 'border-discord-blurple text-white' : 'border-transparent text-gray-400 hover:text-gray-200'}`}
        >
          <UserPlus size={18} />
          <span>添加好友/服务器</span>
        </button>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto">
        
        {activeTab === 'hot' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in duration-300">
            {hotServers.map(server => (
              <div key={server.id} className="bg-gray-800 rounded-xl p-4 flex items-center space-x-4 hover:bg-gray-750 transition-colors group cursor-pointer border border-transparent hover:border-gray-700">
                <img src={server.icon} alt={server.name} className="w-16 h-16 rounded-2xl object-cover shadow-lg" />
                <div className="flex-1">
                  <h3 className="text-white font-bold text-lg group-hover:text-discord-blurple transition-colors">{server.name}</h3>
                  <div className="flex items-center text-gray-400 text-sm mt-1">
                    <UserPlus size={14} className="mr-1" />
                    <span>{server.members} 成员</span>
                  </div>
                  <div className="flex mt-2 space-x-2">
                    {server.tags.map(tag => (
                      <span key={tag} className="bg-gray-900 text-gray-500 text-xs px-2 py-0.5 rounded-full">{tag}</span>
                    ))}
                  </div>
                </div>
                <button className="bg-gray-700 hover:bg-discord-blurple text-white p-2 rounded-full transition-colors">
                  <Star size={20} />
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'official' && (
           <div className="grid grid-cols-1 gap-4 animate-in fade-in duration-300">
             {officialServers.map(server => (
               <div key={server.id} className="bg-gradient-to-r from-gray-800 to-gray-800 hover:to-gray-750 rounded-xl p-6 flex items-center border border-gray-700 hover:border-discord-blurple/50 transition-all cursor-pointer">
                  <div className="relative">
                     <img src={server.icon} className="w-20 h-20 rounded-2xl" alt="" />
                     <div className="absolute -bottom-2 -right-2 bg-discord-blurple text-white text-[10px] px-2 py-0.5 rounded-full border-2 border-gray-800">官方</div>
                  </div>
                  <div className="ml-6">
                     <h3 className="text-xl font-bold text-white mb-1">{server.name}</h3>
                     <p className="text-gray-400">{server.desc}</p>
                  </div>
               </div>
             ))}
           </div>
        )}

        {activeTab === 'add' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in duration-300">
             {/* Add Friend */}
             <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mb-4">
                   <UserPlus className="text-green-500" size={24} />
                </div>
                <h3 className="text-white font-bold text-xl mb-2">添加好友</h3>
                <p className="text-gray-400 text-sm mb-4">输入用户名或 ID 发送好友请求。</p>
                <div className="flex space-x-2">
                   <input type="text" placeholder="Username#1234" className="flex-1 bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-green-500" />
                   <button className="bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-lg font-medium">添加</button>
                </div>
             </div>

             {/* Add Server */}
             <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <div className="w-12 h-12 bg-discord-blurple/20 rounded-full flex items-center justify-center mb-4">
                   <Server className="text-discord-blurple" size={24} />
                </div>
                <h3 className="text-white font-bold text-xl mb-2">加入服务器</h3>
                <p className="text-gray-400 text-sm mb-4">输入即时邀请码加入服务器。</p>
                <div className="flex space-x-2">
                   <input type="text" placeholder="https://claudetimo.gg/..." className="flex-1 bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-discord-blurple" />
                   <button className="bg-discord-blurple hover:bg-discord-blurple/80 text-white px-4 py-2 rounded-lg font-medium">加入</button>
                </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};