
import React, { useState } from 'react';
import { User } from '../types';
import { 
  User as UserIcon, Bell, Shield, HelpCircle, Volume2, Monitor, LogOut, Camera, 
  Settings as SettingsIcon, Play, Mic, Activity, Keyboard, Layers, Sparkles, 
  CloudRain, Coffee, Music, Zap, Check, ChevronDown, MessageSquare, MapPin, Image
} from 'lucide-react';

interface SettingsProps {
  user: User;
  onReplayBoot?: () => void;
}

type SettingSection = 'account' | 'appearance' | 'voice' | 'privacy' | 'notifications' | 'help';

export const Settings: React.FC<SettingsProps> = ({ user, onReplayBoot }) => {
  const [activeSection, setActiveSection] = useState<SettingSection>('account');
  const [avatarFrame, setAvatarFrame] = useState(user?.avatarFrame || 'default');

  // Appearance Settings State
  const [theme, setTheme] = useState<'dark' | 'light' | 'oled'>('dark');
  const [accentColor, setAccentColor] = useState('discord-blurple');

  // Voice Settings State
  const [inputMode, setInputMode] = useState<'activity' | 'ptt'>('activity');
  const [overlayEnabled, setOverlayEnabled] = useState(false);
  const [noiseSuppression, setNoiseSuppression] = useState(true);
  const [ambience, setAmbience] = useState('none');
  const [ambienceVolume, setAmbienceVolume] = useState(40);

  // Privacy Settings State
  const [allowDMs, setAllowDMs] = useState(true);
  const [friendEveryone, setFriendEveryone] = useState(true);
  const [friendFriendsOfFriends, setFriendFriendsOfFriends] = useState(true);
  const [friendServerMembers, setFriendServerMembers] = useState(true);
  
  const [permMic, setPermMic] = useState(true);
  const [permPhotos, setPermPhotos] = useState(true);
  const [permLocation, setPermLocation] = useState(false);

  // Notification Settings State
  const [notifyMessage, setNotifyMessage] = useState(true);
  const [notifyUserJoin, setNotifyUserJoin] = useState(true);
  const [notifyUserLeave, setNotifyUserLeave] = useState(true);
  const [notifyDeafen, setNotifyDeafen] = useState(false);
  const [notifyUndeafen, setNotifyUndeafen] = useState(false);
  const [notifyMute, setNotifyMute] = useState(false);
  const [notifyUnmute, setNotifyUnmute] = useState(false);
  const [notifyCallIncoming, setNotifyCallIncoming] = useState(true);

  // Feedback State
  const [feedbackType, setFeedbackType] = useState('bug');
  const [feedbackText, setFeedbackText] = useState('');

  if (!user) return null;

  const menuItems = [
    { id: 'account', label: '账号设置', icon: <UserIcon size={20} /> },
    { id: 'appearance', label: '外观设置', icon: <Monitor size={20} /> },
    { id: 'voice', label: '语音和视频', icon: <Volume2 size={20} /> },
    { id: 'privacy', label: '隐私设置', icon: <Shield size={20} /> },
    { id: 'notifications', label: '通知设置', icon: <Bell size={20} /> },
    { id: 'help', label: '帮助中心', icon: <HelpCircle size={20} /> },
  ];

  // Helper Toggle Component
  const ToggleSwitch = ({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) => (
    <button 
      onClick={() => onChange(!checked)}
      className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 ease-in-out ${checked ? 'bg-green-500' : 'bg-gray-600'}`}
    >
      <div className={`bg-white w-4 h-4 rounded-full shadow-md transform duration-200 ease-in-out ${checked ? 'translate-x-6' : 'translate-x-0'}`} />
    </button>
  );

  return (
    <div className="flex-1 bg-gray-800 flex overflow-hidden">
      {/* Sidebar */}
      <div className="w-64 bg-gray-900/50 flex flex-col border-r border-gray-900 pt-8 px-2">
         <h2 className="text-xs font-bold text-gray-500 uppercase px-4 mb-4">用户设置</h2>
         <div className="space-y-1">
            {menuItems.map(item => (
                <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id as SettingSection)}
                    className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors
                        ${activeSection === item.id ? 'bg-gray-700 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'}
                    `}
                >
                    {item.icon}
                    <span>{item.label}</span>
                </button>
            ))}
         </div>
         <div className="mt-auto mb-8 px-2">
            <hr className="border-gray-800 mb-4" />
            <button className="w-full flex items-center space-x-3 px-4 py-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                <LogOut size={20} />
                <span className="font-bold">退出登录</span>
            </button>
         </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-10 bg-gray-850">
          <div className="max-w-3xl">
              {activeSection === 'account' && (
                  <div className="space-y-8 animate-in fade-in duration-300">
                      <h1 className="text-2xl font-bold text-white mb-6">我的账号</h1>
                      
                      {/* Profile Card */}
                      <div className="bg-gray-800 rounded-xl p-6 relative overflow-hidden">
                          <div className="h-24 bg-gradient-to-r from-discord-blurple to-purple-600 absolute top-0 left-0 right-0"></div>
                          <div className="relative pt-12 flex justify-between items-end">
                              <div className="flex items-end">
                                  <div className="relative group cursor-pointer">
                                      <div className={`w-24 h-24 rounded-full border-4 border-gray-800 relative z-10 overflow-hidden ${avatarFrame !== 'default' ? 'ring-2 ring-yellow-500' : ''}`}>
                                          <img src={user.avatar} className="w-full h-full object-cover" alt="Avatar" />
                                          <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                              <Camera size={24} className="text-white" />
                                          </div>
                                      </div>
                                      <div className={`absolute bottom-1 right-1 w-6 h-6 rounded-full border-4 border-gray-800 z-20 bg-green-500`}></div>
                                  </div>
                                  <div className="ml-4 mb-2">
                                      <h2 className="text-2xl font-bold text-white">{user.username}</h2>
                                      <p className="text-gray-400 text-sm">#{user.id}</p>
                                  </div>
                              </div>
                              <button className="bg-discord-blurple text-white px-4 py-2 rounded font-medium text-sm hover:bg-opacity-90 transition-colors">
                                  编辑资料
                              </button>
                          </div>
                      </div>

                      {/* Avatar Frames Selection */}
                      <div className="bg-gray-800 rounded-xl p-6">
                           <h3 className="text-lg font-bold text-white mb-4">头像装饰</h3>
                           <div className="flex gap-4">
                                <button 
                                    onClick={() => setAvatarFrame('default')}
                                    className={`w-20 h-24 bg-gray-900 rounded-lg flex flex-col items-center justify-center border-2 transition-all ${avatarFrame === 'default' ? 'border-green-500' : 'border-transparent hover:border-gray-600'}`}
                                >
                                    <div className="w-12 h-12 rounded-full bg-gray-700 mb-2"></div>
                                    <span className="text-[10px] text-gray-400">无</span>
                                </button>
                                <button 
                                    onClick={() => setAvatarFrame('neon')}
                                    className={`w-20 h-24 bg-gray-900 rounded-lg flex flex-col items-center justify-center border-2 transition-all ${avatarFrame === 'neon' ? 'border-green-500' : 'border-transparent hover:border-gray-600'}`}
                                >
                                    <div className="w-12 h-12 rounded-full border-2 border-cyan-400 shadow-[0_0_5px_cyan] mb-2"></div>
                                    <span className="text-[10px] text-gray-400">霓虹</span>
                                </button>
                           </div>
                      </div>

                      {/* Info Fields */}
                      <div className="space-y-4">
                          <div className="bg-gray-800 p-4 rounded-lg flex justify-between items-center">
                              <div>
                                  <label className="text-xs font-bold text-gray-400 uppercase">显示名称</label>
                                  <div className="text-white">{user.username}</div>
                              </div>
                              <button className="bg-gray-700 px-3 py-1 text-sm text-white rounded hover:bg-gray-600">编辑</button>
                          </div>
                          <div className="bg-gray-800 p-4 rounded-lg flex justify-between items-center">
                              <div>
                                  <label className="text-xs font-bold text-gray-400 uppercase">电子邮箱</label>
                                  <div className="text-white">student@university.edu</div>
                              </div>
                              <button className="bg-gray-700 px-3 py-1 text-sm text-white rounded hover:bg-gray-600">编辑</button>
                          </div>
                      </div>
                  </div>
              )}

              {activeSection === 'appearance' && (
                  <div className="space-y-8 animate-in fade-in duration-300">
                      <h1 className="text-2xl font-bold text-white mb-2">外观设置</h1>
                      <p className="text-gray-400 text-sm mb-6">自定义应用的外观和感觉。</p>
                      
                      {/* Theme Mode */}
                      <div className="bg-gray-800 rounded-xl p-6">
                          <h3 className="text-lg font-bold text-white mb-4">主题模式</h3>
                          <div className="grid grid-cols-3 gap-4">
                              {/* Dark Mode */}
                              <button 
                                onClick={() => setTheme('dark')}
                                className={`group relative h-24 rounded-lg border-2 overflow-hidden flex flex-col transition-all duration-200
                                  ${theme === 'dark' ? 'border-green-500 ring-2 ring-green-500/20' : 'border-gray-700 hover:border-gray-500'}
                                `}
                              >
                                 <div className="flex-1 bg-gray-800 flex items-center justify-center relative">
                                    <div className="w-3/4 h-2 bg-gray-600 rounded-full mb-2"></div>
                                    <div className="w-1/2 h-2 bg-gray-600 rounded-full"></div>
                                 </div>
                                 <div className="h-7 bg-gray-900 flex items-center justify-center border-t border-gray-700">
                                     <span className="text-xs text-gray-300 font-bold">深色 (默认)</span>
                                 </div>
                                 {theme === 'dark' && <div className="absolute top-2 right-2 bg-green-500 rounded-full p-0.5"><Check size={12} className="text-white" /></div>}
                              </button>

                              {/* Light Mode */}
                              <button 
                                onClick={() => setTheme('light')}
                                className={`group relative h-24 rounded-lg border-2 overflow-hidden flex flex-col transition-all duration-200
                                  ${theme === 'light' ? 'border-green-500 ring-2 ring-green-500/20' : 'border-gray-700 hover:border-gray-500'}
                                `}
                              >
                                 <div className="flex-1 bg-gray-100 flex items-center justify-center relative">
                                    <div className="w-3/4 h-2 bg-gray-300 rounded-full mb-2"></div>
                                    <div className="w-1/2 h-2 bg-gray-300 rounded-full"></div>
                                 </div>
                                 <div className="h-7 bg-white flex items-center justify-center border-t border-gray-200">
                                     <span className="text-xs text-gray-800 font-bold">亮色</span>
                                 </div>
                                 {theme === 'light' && <div className="absolute top-2 right-2 bg-green-500 rounded-full p-0.5"><Check size={12} className="text-white" /></div>}
                              </button>

                               {/* OLED Mode */}
                              <button 
                                onClick={() => setTheme('oled')}
                                className={`group relative h-24 rounded-lg border-2 overflow-hidden flex flex-col transition-all duration-200
                                  ${theme === 'oled' ? 'border-green-500 ring-2 ring-green-500/20' : 'border-gray-700 hover:border-gray-500'}
                                `}
                              >
                                 <div className="flex-1 bg-black flex items-center justify-center relative">
                                    <div className="w-3/4 h-2 bg-gray-800 rounded-full mb-2"></div>
                                    <div className="w-1/2 h-2 bg-gray-800 rounded-full"></div>
                                 </div>
                                 <div className="h-7 bg-black flex items-center justify-center border-t border-gray-800">
                                     <span className="text-xs text-gray-400 font-bold">极夜黑</span>
                                 </div>
                                 {theme === 'oled' && <div className="absolute top-2 right-2 bg-green-500 rounded-full p-0.5"><Check size={12} className="text-white" /></div>}
                              </button>
                          </div>
                      </div>

                      {/* Accent Colors */}
                      <div className="bg-gray-800 rounded-xl p-6">
                          <div className="flex items-center justify-between mb-4">
                              <h3 className="text-lg font-bold text-white">强调色</h3>
                              <span className="text-xs text-gray-500 bg-gray-900 px-2 py-1 rounded">当前: {accentColor}</span>
                          </div>
                          
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                              {[
                                  { id: 'discord-blurple', color: '#5865F2', name: '经典蓝' },
                                  { id: 'green', color: '#23a559', name: '森意绿' },
                                  { id: 'yellow', color: '#f0b232', name: '活力黄' },
                                  { id: 'red', color: '#da373c', name: '热情红' },
                                  { id: 'pink', color: '#ec4899', name: '猛男粉' },
                                  { id: 'cyan', color: '#06b6d4', name: '赛博青' },
                              ].map(item => (
                                  <button 
                                      key={item.id}
                                      onClick={() => setAccentColor(item.id)}
                                      className={`flex items-center space-x-3 px-4 py-3 rounded-xl border-2 transition-all duration-200
                                          ${accentColor === item.id 
                                            ? 'bg-gray-750 border-white shadow-lg' 
                                            : 'bg-gray-900 border-transparent hover:bg-gray-750 hover:border-gray-600'}
                                      `}
                                  >
                                      <div 
                                        className={`w-6 h-6 rounded-full shadow-inner ${accentColor === item.id ? 'ring-2 ring-white ring-offset-2 ring-offset-gray-800' : ''}`} 
                                        style={{ backgroundColor: item.color }}
                                      ></div>
                                      <span className={`text-sm font-medium ${accentColor === item.id ? 'text-white' : 'text-gray-400'}`}>
                                          {item.name}
                                      </span>
                                  </button>
                              ))}
                          </div>
                      </div>

                      {/* Accessibility / Font Size Mock */}
                      <div className="bg-gray-800 rounded-xl p-6 opacity-80">
                         <h3 className="text-lg font-bold text-white mb-4">字体大小缩放</h3>
                         <div className="flex items-center space-x-4">
                            <span className="text-xs text-gray-400">Aa</span>
                            <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden relative">
                                <div className="absolute left-0 top-0 bottom-0 w-1/2 bg-discord-blurple rounded-full"></div>
                            </div>
                            <span className="text-xl text-gray-200 font-bold">Aa</span>
                         </div>
                      </div>
                  </div>
              )}

              {activeSection === 'voice' && (
                 <div className="space-y-6 animate-in fade-in duration-300">
                    <h1 className="text-2xl font-bold text-white mb-6">语音和视频</h1>

                    {/* 1. Voice Input Mode */}
                    <div className="bg-gray-800 rounded-xl p-6">
                       <h3 className="text-lg font-bold text-white mb-4">输入模式</h3>
                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <button 
                            onClick={() => setInputMode('activity')}
                            className={`flex flex-col items-center p-4 rounded-xl border-2 transition-all ${inputMode === 'activity' ? 'bg-gray-700 border-green-500' : 'bg-gray-900 border-gray-700 hover:bg-gray-750'}`}
                          >
                             <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${inputMode === 'activity' ? 'bg-green-500/20 text-green-500' : 'bg-gray-800 text-gray-400'}`}>
                                <Activity size={20} />
                             </div>
                             <span className="text-white font-medium">语音感应</span>
                             <span className="text-xs text-gray-400 mt-1">自动检测您的声音</span>
                          </button>

                          <button 
                            onClick={() => setInputMode('ptt')}
                            className={`flex flex-col items-center p-4 rounded-xl border-2 transition-all ${inputMode === 'ptt' ? 'bg-gray-700 border-green-500' : 'bg-gray-900 border-gray-700 hover:bg-gray-750'}`}
                          >
                             <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${inputMode === 'ptt' ? 'bg-green-500/20 text-green-500' : 'bg-gray-800 text-gray-400'}`}>
                                <Keyboard size={20} />
                             </div>
                             <span className="text-white font-medium">按键说话</span>
                             <span className="text-xs text-gray-400 mt-1">按住快捷键进行发言</span>
                          </button>
                       </div>
                       
                       {inputMode === 'ptt' && (
                           <div className="mt-4 bg-gray-900 p-3 rounded-lg flex items-center justify-between border border-gray-700">
                               <span className="text-sm text-gray-400">快捷键设置</span>
                               <span className="bg-gray-800 text-gray-200 px-3 py-1 rounded text-xs font-mono border border-gray-600 shadow-sm">SPACE</span>
                           </div>
                       )}
                    </div>

                    {/* Advanced Features Container */}
                    <div className="bg-gray-800 rounded-xl p-6 space-y-6">
                        <h3 className="text-lg font-bold text-white mb-2">高级功能</h3>

                        {/* 2. Floating Ball (Overlay) */}
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-discord-blurple/20 rounded-lg flex items-center justify-center text-discord-blurple">
                                    <Layers size={20} />
                                </div>
                                <div>
                                    <div className="text-white font-medium">游戏内悬浮球</div>
                                    <div className="text-gray-400 text-xs">在使用其他应用时显示说话者</div>
                                </div>
                            </div>
                            <ToggleSwitch checked={overlayEnabled} onChange={setOverlayEnabled} />
                        </div>

                        <hr className="border-gray-700/50" />

                        {/* 3. AI Noise Suppression */}
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-pink-500/20 rounded-lg flex items-center justify-center text-pink-500">
                                    <Sparkles size={20} />
                                </div>
                                <div>
                                    <div className="flex items-center text-white font-medium">
                                        AI 智能降噪 
                                        <span className="ml-2 bg-gradient-to-r from-discord-blurple to-purple-500 text-[10px] px-1.5 py-0.5 rounded text-white font-bold tracking-wider">BETA</span>
                                    </div>
                                    <div className="text-gray-400 text-xs">消除背景杂音（如键盘声、风扇声）</div>
                                </div>
                            </div>
                            <ToggleSwitch checked={noiseSuppression} onChange={setNoiseSuppression} />
                        </div>
                    </div>

                    {/* 4. Ambience Sound */}
                    <div className="bg-gray-800 rounded-xl p-6">
                       <h3 className="text-lg font-bold text-white mb-4">专注氛围音</h3>
                       <p className="text-gray-400 text-sm mb-4">在语音频道中为您混入背景白噪音，帮助集中注意力。</p>
                       
                       <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                           {[
                               { id: 'none', label: '无', icon: <Zap size={16} /> },
                               { id: 'rain', label: '雨声', icon: <CloudRain size={16} /> },
                               { id: 'cafe', label: '咖啡馆', icon: <Coffee size={16} /> },
                               { id: 'lofi', label: 'Lo-Fi', icon: <Music size={16} /> },
                           ].map(opt => (
                               <button
                                  key={opt.id}
                                  onClick={() => setAmbience(opt.id)}
                                  className={`flex flex-col items-center justify-center p-3 rounded-lg border transition-all
                                    ${ambience === opt.id 
                                        ? 'bg-discord-blurple/20 border-discord-blurple text-discord-blurple' 
                                        : 'bg-gray-900 border-gray-700 text-gray-400 hover:border-gray-500 hover:text-gray-200'}
                                  `}
                               >
                                   <div className="mb-2">{opt.icon}</div>
                                   <span className="text-xs font-bold">{opt.label}</span>
                               </button>
                           ))}
                       </div>

                       {ambience !== 'none' && (
                           <div className="bg-gray-900 p-4 rounded-lg animate-in fade-in slide-in-from-top-2">
                               <div className="flex justify-between text-xs text-gray-400 mb-2">
                                   <span>氛围音量</span>
                                   <span>{ambienceVolume}%</span>
                               </div>
                               <input 
                                    type="range" 
                                    min="0" 
                                    max="100" 
                                    value={ambienceVolume} 
                                    onChange={(e) => setAmbienceVolume(Number(e.target.value))}
                                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-discord-blurple"
                               />
                           </div>
                       )}
                    </div>
                 </div>
              )}
              
              {activeSection === 'privacy' && (
                  <div className="space-y-8 animate-in fade-in duration-300">
                      <h1 className="text-2xl font-bold text-white mb-6">隐私设置</h1>
                      
                      {/* 1. Server Privacy Defaults */}
                      <div className="bg-gray-800 rounded-xl p-6">
                           <h3 className="text-lg font-bold text-white mb-4">服务器隐私默认设置</h3>
                           <div className="flex items-center justify-between">
                               <div className="pr-4">
                                   <div className="text-white font-medium mb-1">允许服务器成员向你发送私信</div>
                                   <div className="text-gray-400 text-xs">当您加入新服务器时应用此设置。这不会追溯应用于现有的服务器。</div>
                               </div>
                               <ToggleSwitch checked={allowDMs} onChange={setAllowDMs} />
                           </div>
                      </div>

                      {/* 2. Who can add you as friend */}
                      <div className="bg-gray-800 rounded-xl p-6">
                           <h3 className="text-lg font-bold text-white mb-4">谁可以添加你为好友</h3>
                           <div className="space-y-5">
                               <div className="flex items-center justify-between border-b border-gray-700/50 pb-4">
                                   <span className="text-gray-200">所有人</span>
                                   <ToggleSwitch checked={friendEveryone} onChange={setFriendEveryone} />
                               </div>
                               <div className="flex items-center justify-between border-b border-gray-700/50 pb-4">
                                   <span className="text-gray-200">好友的好友</span>
                                   <ToggleSwitch checked={friendFriendsOfFriends} onChange={setFriendFriendsOfFriends} />
                               </div>
                               <div className="flex items-center justify-between">
                                   <span className="text-gray-200">服务器成员</span>
                                   <ToggleSwitch checked={friendServerMembers} onChange={setFriendServerMembers} />
                               </div>
                           </div>
                      </div>

                      {/* 3. Personal Permissions */}
                      <div className="bg-gray-800 rounded-xl p-6">
                           <h3 className="text-lg font-bold text-white mb-4">个人权限管理</h3>
                           <p className="text-gray-400 text-sm mb-6">管理应用对您设备功能的访问权限。</p>
                           
                           <div className="space-y-6">
                               <div className="flex items-center justify-between">
                                   <div className="flex items-center">
                                       <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center mr-3 text-gray-400">
                                            <Mic size={20} />
                                       </div>
                                       <div>
                                           <div className="text-gray-200 font-medium">麦克风权限</div>
                                           <div className="text-gray-500 text-xs">允许应用使用麦克风进行语音通话。</div>
                                       </div>
                                   </div>
                                   <ToggleSwitch checked={permMic} onChange={setPermMic} />
                               </div>

                               <div className="flex items-center justify-between">
                                   <div className="flex items-center">
                                       <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center mr-3 text-gray-400">
                                            <Image size={20} />
                                       </div>
                                       <div>
                                           <div className="text-gray-200 font-medium">相册权限</div>
                                           <div className="text-gray-500 text-xs">允许应用访问相册以发送图片。</div>
                                       </div>
                                   </div>
                                   <ToggleSwitch checked={permPhotos} onChange={setPermPhotos} />
                               </div>

                               <div className="flex items-center justify-between">
                                   <div className="flex items-center">
                                       <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center mr-3 text-gray-400">
                                            <MapPin size={20} />
                                       </div>
                                       <div>
                                           <div className="text-gray-200 font-medium">位置权限</div>
                                           <div className="text-gray-500 text-xs">允许应用访问位置以发现附近活动。</div>
                                       </div>
                                   </div>
                                   <ToggleSwitch checked={permLocation} onChange={setPermLocation} />
                               </div>
                           </div>
                      </div>
                  </div>
              )}

              {activeSection === 'notifications' && (
                  <div className="space-y-8 animate-in fade-in duration-300">
                      <h1 className="text-2xl font-bold text-white mb-6">通知设置</h1>
                      
                      <div className="bg-gray-800 rounded-xl p-6">
                           <h3 className="text-lg font-bold text-white mb-4">事件音效</h3>
                           <p className="text-gray-400 text-sm mb-6">控制应用在发生以下交互时是否播放提示音。</p>
                           
                           <div className="space-y-1">
                               {[
                                   { label: '消息通知', state: notifyMessage, setState: setNotifyMessage, desc: '收到新消息时' },
                                   { label: '用户连接', state: notifyUserJoin, setState: setNotifyUserJoin, desc: '有人加入当前语音频道' },
                                   { label: '用户离开', state: notifyUserLeave, setState: setNotifyUserLeave, desc: '有人离开当前语音频道' },
                                   { label: '耳机静音', state: notifyDeafen, setState: setNotifyDeafen, desc: '切换耳机静音状态时' },
                                   { label: '取消耳机静音', state: notifyUndeafen, setState: setNotifyUndeafen, desc: '取消耳机静音状态时' },
                                   { label: '麦克风静音', state: notifyMute, setState: setNotifyMute, desc: '切换麦克风静音状态时' },
                                   { label: '取消麦克风静音', state: notifyUnmute, setState: setNotifyUnmute, desc: '取消麦克风静音状态时' },
                                   { label: '语音通话邀请', state: notifyCallIncoming, setState: setNotifyCallIncoming, desc: '收到来电邀请时' },
                               ].map((item, idx) => (
                                   <div key={idx} className="flex items-center justify-between py-4 border-b border-gray-700/50 last:border-0 hover:bg-gray-750/50 px-2 rounded transition-colors">
                                       <div>
                                           <div className="text-gray-200 font-medium">{item.label}</div>
                                           {item.desc && <div className="text-gray-500 text-xs mt-0.5">{item.desc}</div>}
                                       </div>
                                       <ToggleSwitch checked={item.state} onChange={item.setState} />
                                   </div>
                               ))}
                           </div>
                      </div>
                  </div>
              )}

              {activeSection === 'help' && (
                  <div className="space-y-8 animate-in fade-in duration-300">
                      <h1 className="text-2xl font-bold text-white mb-6">帮助中心</h1>
                      
                      {/* FAQ Section */}
                      <div className="bg-gray-800 rounded-xl p-6">
                          <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                              <HelpCircle className="mr-2" size={20}/> 常见问题
                          </h3>
                          <div className="space-y-3">
                              {/* FAQ Item 1 */}
                              <details className="group bg-gray-900 rounded-lg open:ring-1 open:ring-discord-blurple transition-all">
                                  <summary className="flex items-center justify-between p-4 cursor-pointer font-medium text-gray-200 list-none">
                                      <span>如何更改我的用户名？</span>
                                      <span className="transform group-open:rotate-180 transition-transform text-gray-500">
                                          <ChevronDown size={16} />
                                      </span>
                                  </summary>
                                  <div className="px-4 pb-4 text-sm text-gray-400 leading-relaxed border-t border-gray-800 pt-2">
                                      前往 <span className="text-discord-blurple cursor-pointer" onClick={() => setActiveSection('account')}>账号设置</span> 页面，点击用户名旁边的“编辑”按钮即可修改您的显示名称。
                                  </div>
                              </details>
                              {/* FAQ Item 2 */}
                              <details className="group bg-gray-900 rounded-lg open:ring-1 open:ring-discord-blurple transition-all">
                                  <summary className="flex items-center justify-between p-4 cursor-pointer font-medium text-gray-200 list-none">
                                      <span>语音连接质量不佳怎么办？</span>
                                      <span className="transform group-open:rotate-180 transition-transform text-gray-500">
                                          <ChevronDown size={16} />
                                      </span>
                                  </summary>
                                  <div className="px-4 pb-4 text-sm text-gray-400 leading-relaxed border-t border-gray-800 pt-2">
                                      您可以尝试在 <span className="text-discord-blurple cursor-pointer" onClick={() => setActiveSection('voice')}>语音和视频</span> 设置中开启“AI 智能降噪”，或者检查您的网络连接是否稳定。
                                  </div>
                              </details>
                              {/* FAQ Item 3 */}
                              <details className="group bg-gray-900 rounded-lg open:ring-1 open:ring-discord-blurple transition-all">
                                  <summary className="flex items-center justify-between p-4 cursor-pointer font-medium text-gray-200 list-none">
                                      <span>如何创建自己的服务器？</span>
                                      <span className="transform group-open:rotate-180 transition-transform text-gray-500">
                                          <ChevronDown size={16} />
                                      </span>
                                  </summary>
                                  <div className="px-4 pb-4 text-sm text-gray-400 leading-relaxed border-t border-gray-800 pt-2">
                                      点击左侧服务器列表底部的绿色 <span className="text-green-500">+</span> 号按钮，选择“创建服务器”，按照指引即可完成创建。
                                  </div>
                              </details>
                          </div>
                      </div>

                      {/* Feedback Section */}
                      <div className="bg-gray-800 rounded-xl p-6">
                           <h3 className="text-lg font-bold text-white mb-2 flex items-center">
                              <MessageSquare className="mr-2" size={20}/> 问题反馈
                          </h3>
                          <p className="text-gray-400 text-sm mb-4">遇到了 Bug 或者有新功能建议？告诉我们！</p>
                          
                          <div className="space-y-4">
                              <div>
                                  <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">问题类型</label>
                                  <select 
                                    value={feedbackType}
                                    onChange={(e) => setFeedbackType(e.target.value)}
                                    className="w-full bg-gray-900 text-white rounded p-2 border border-gray-700 focus:border-discord-blurple focus:outline-none"
                                  >
                                      <option value="bug">功能故障 (Bug)</option>
                                      <option value="feature">功能建议</option>
                                      <option value="account">账号问题</option>
                                      <option value="other">其他</option>
                                  </select>
                              </div>
                              <div>
                                  <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">描述</label>
                                  <textarea 
                                    value={feedbackText}
                                    onChange={(e) => setFeedbackText(e.target.value)}
                                    className="w-full bg-gray-900 text-white rounded p-3 border border-gray-700 focus:border-discord-blurple focus:outline-none h-32 resize-none"
                                    placeholder="请详细描述您遇到的情况，以便我们更好地帮助您..."
                                  ></textarea>
                              </div>
                              <div className="flex justify-end">
                                  <button className="bg-discord-blurple hover:bg-discord-blurple/80 text-white px-6 py-2 rounded font-medium transition-colors">
                                      提交反馈
                                  </button>
                              </div>
                          </div>
                      </div>
                  </div>
              )}
          </div>
      </div>
    </div>
  );
};
