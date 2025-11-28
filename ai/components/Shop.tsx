
import React, { useState } from 'react';
import { ShoppingBag, Palette, Frame, Smile, Music, Gem } from 'lucide-react';

export const Shop: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'frames' | 'themes' | 'emojis' | 'sounds'>('frames');

  const categories = [
    { id: 'frames', label: '头像框', icon: <Frame size={18} /> },
    { id: 'themes', label: '应用主题', icon: <Palette size={18} /> },
    { id: 'emojis', label: '互动表情', icon: <Smile size={18} /> },
    { id: 'sounds', label: '特殊音效', icon: <Music size={18} /> },
  ];

  const items = {
    frames: [
      { id: 1, name: '赛博朋克霓虹', price: 500, color: 'border-cyan-400 shadow-[0_0_10px_cyan]', bg: 'bg-gray-900' },
      { id: 2, name: '皇家金边', price: 1000, color: 'border-yellow-500 shadow-[0_0_10px_gold]', bg: 'bg-yellow-950' },
      { id: 3, name: '樱花纷飞', price: 300, color: 'border-pink-400', bg: 'bg-pink-950' },
      { id: 4, name: '虚空行者', price: 750, color: 'border-purple-600', bg: 'bg-purple-950' },
    ],
    themes: [
      { id: 5, name: '暗物质', price: 0, preview: 'bg-gray-900' },
      { id: 6, name: '清风', price: 500, preview: 'bg-gray-200' },
      { id: 7, name: '午夜蓝', price: 800, preview: 'bg-blue-950' },
    ],
    emojis: [
      { id: 8, name: '动态 Pepe', price: 200, icon: '🐸' },
      { id: 9, name: '派对鹦鹉', price: 200, icon: '🦜' },
      { id: 10, name: '火箭发射', price: 300, icon: '🚀' },
    ],
    sounds: [
      { id: 11, name: '动漫 Wow', price: 100, type: 'MP3' },
      { id: 12, name: '空气喇叭', price: 100, type: 'MP3' },
    ]
  };

  return (
    <div className="flex-1 bg-gray-850 overflow-y-auto custom-scrollbar">
        {/* Shop Header */}
        <div className="bg-gradient-to-b from-purple-900/50 to-gray-850 p-8 text-center">
            <h1 className="text-4xl font-extrabold text-white mb-2 flex items-center justify-center">
                <ShoppingBag className="mr-3 text-pink-500" size={40} />
                道具商店
            </h1>
            <p className="text-purple-200 mb-6">自定义你的 claudetimo 体验。</p>
            
            <div className="inline-flex items-center bg-gray-900/80 px-4 py-2 rounded-full border border-purple-500/30">
                <Gem className="text-blue-400 mr-2" size={20} />
                <span className="font-bold text-white text-lg">1,250</span>
                <span className="ml-2 text-xs text-gray-400 uppercase font-bold">积分</span>
            </div>
        </div>

        <div className="flex max-w-6xl mx-auto min-h-[500px]">
            {/* Sidebar Categories */}
            <div className="w-64 p-6 hidden md:block">
                <h3 className="text-xs font-bold text-gray-500 uppercase mb-4 tracking-wider">分类</h3>
                <div className="space-y-2">
                    {categories.map(cat => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id as any)}
                            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all
                                ${activeCategory === cat.id ? 'bg-purple-600 text-white shadow-lg' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}
                            `}
                        >
                            {cat.icon}
                            <span className="font-medium">{cat.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Main Grid */}
            <div className="flex-1 p-6">
                <h2 className="text-2xl font-bold text-white mb-6 capitalize">{activeCategory === 'frames' ? '头像框' : activeCategory === 'themes' ? '应用主题' : activeCategory === 'emojis' ? '互动表情' : '特殊音效'}</h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-in slide-in-from-right-4 duration-300">
                    {/* Render logic for Frames */}
                    {activeCategory === 'frames' && items.frames.map(item => (
                        <div key={item.id} className="bg-gray-800 rounded-xl overflow-hidden group hover:ring-2 ring-purple-500 transition-all">
                            <div className={`h-32 ${item.bg} flex items-center justify-center relative`}>
                                <div className={`w-20 h-20 rounded-full border-4 ${item.color} bg-gray-700 z-10`} />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                            </div>
                            <div className="p-4 flex justify-between items-center">
                                <div>
                                    <h4 className="font-bold text-white">{item.name}</h4>
                                    <p className="text-xs text-gray-400">头像框</p>
                                </div>
                                <button className="bg-gray-700 hover:bg-green-600 text-white px-3 py-1.5 rounded-lg text-sm font-bold flex items-center transition-colors">
                                    <Gem size={14} className="mr-1 text-blue-300" />
                                    {item.price}
                                </button>
                            </div>
                        </div>
                    ))}

                    {/* Render logic for Themes */}
                    {activeCategory === 'themes' && items.themes.map(item => (
                         <div key={item.id} className="bg-gray-800 rounded-xl overflow-hidden group hover:ring-2 ring-purple-500 transition-all">
                            <div className={`h-32 ${item.preview} flex items-center justify-center relative border-b border-gray-700`}>
                                <div className="w-2/3 h-1/2 bg-white/10 rounded-lg backdrop-blur-sm border border-white/20"></div>
                            </div>
                            <div className="p-4 flex justify-between items-center">
                                <div>
                                    <h4 className="font-bold text-white">{item.name}</h4>
                                    <p className="text-xs text-gray-400">主题</p>
                                </div>
                                <button className="bg-gray-700 hover:bg-green-600 text-white px-3 py-1.5 rounded-lg text-sm font-bold flex items-center transition-colors">
                                    <Gem size={14} className="mr-1 text-blue-300" />
                                    {item.price === 0 ? '免费' : item.price}
                                </button>
                            </div>
                         </div>
                    ))}
                    
                    {/* Render other categories similarly... keeping brief for demo */}
                    {(activeCategory === 'emojis' || activeCategory === 'sounds') && (
                        <div className="col-span-full text-center py-20 text-gray-500 bg-gray-800/50 rounded-xl border border-dashed border-gray-700">
                            <p>更多商品即将上架 {activeCategory === 'emojis' ? '互动表情' : '特殊音效'} 区域！</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    </div>
  );
};