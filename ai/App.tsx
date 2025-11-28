
import React, { useState, useEffect } from 'react';
import { ServerList } from './components/ServerList';
import { ChannelList } from './components/ChannelList';
import { ChatArea } from './components/ChatArea';
import { MemberList } from './components/MemberList';
import { StartupScreen } from './components/StartupScreen';
import { UserProfile } from './components/UserProfile';
import { Launcher } from './components/Launcher';
import { BottomNav } from './components/BottomNav';
import { Discover } from './components/Discover';
import { Shop } from './components/Shop';
import { Settings } from './components/Settings';
import { Documents } from './components/Documents';
import { MOCK_SERVERS, CURRENT_USER, MOCK_USERS } from './constants';
import { AppView } from './types';
import { Menu, X } from 'lucide-react';
import { initializeGemini } from './services/geminiService';

type AppState = 'closed' | 'booting' | 'running';

export default function App() {
  // Start in 'closed' state so the user sees the Launcher (Shortcut) interface first
  const [appState, setAppState] = useState<AppState>('closed');
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [activeServerId, setActiveServerId] = useState<string>(MOCK_SERVERS[0].id);
  const [activeChannelId, setActiveChannelId] = useState<string>(MOCK_SERVERS[0].categories[0].channels[0].id);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  useEffect(() => {
    initializeGemini();
  }, []);

  const activeServer = MOCK_SERVERS.find(s => s.id === activeServerId) || MOCK_SERVERS[0];
  const allChannels = activeServer.categories.flatMap(c => c.channels);
  const activeChannel = allChannels.find(c => c.id === activeChannelId) || allChannels[0];

  const handleServerSelect = (id: string) => {
    setActiveServerId(id);
    const server = MOCK_SERVERS.find(s => s.id === id);
    if (server && server.categories.length > 0 && server.categories[0].channels.length > 0) {
      setActiveChannelId(server.categories[0].channels[0].id);
    }
    // Switch back to home if selecting a server
    setCurrentView('home');
  };

  const handleLaunchApp = () => {
    setAppState('booting');
  };

  const handleCloseApp = () => {
    setAppState('closed');
  };

  const handleOpenProfile = () => {
      setCurrentView('me');
  };

  if (appState === 'closed') {
    return <Launcher onLaunch={handleLaunchApp} />;
  }

  if (appState === 'booting') {
      return <StartupScreen onComplete={() => setAppState('running')} />;
  }

  return (
    <div className="flex h-screen w-screen bg-gray-900 text-gray-100 overflow-hidden font-sans flex-col">
      
      {/* Main Layout Area (Takes available vertical space) */}
      <div className="flex-1 flex min-h-0 relative">
          
          {/* Mobile Overlay (Only for Home/Chat view usually, but we keep generic logic) */}
          {mobileMenuOpen && (
            <div className="fixed inset-0 z-[60] bg-black/50 md:hidden flex">
              <div className="h-full flex">
                <ServerList 
                  servers={MOCK_SERVERS} 
                  activeServerId={activeServerId} 
                  onSelectServer={(id) => { handleServerSelect(id); }} 
                />
                <ChannelList 
                  server={activeServer} 
                  activeChannelId={activeChannelId} 
                  currentUser={CURRENT_USER}
                  onSelectChannel={(ch) => { setActiveChannelId(ch.id); setMobileMenuOpen(false); }}
                  onOpenProfile={handleOpenProfile}
                  onAppClose={handleCloseApp}
                />
              </div>
              <div className="flex-1" onClick={() => setMobileMenuOpen(false)}>
                <button className="m-4 bg-gray-800 p-2 rounded-full text-white">
                  <X size={24} />
                </button>
              </div>
            </div>
          )}

          {/* VIEW CONTROLLER */}
          {currentView === 'home' && (
            <>
                {/* Desktop Sidebar Navigation */}
                <nav className="hidden md:flex flex-shrink-0 h-full">
                    <ServerList 
                    servers={MOCK_SERVERS} 
                    activeServerId={activeServerId} 
                    onSelectServer={handleServerSelect} 
                    />
                    <ChannelList 
                    server={activeServer} 
                    activeChannelId={activeChannelId} 
                    currentUser={CURRENT_USER}
                    onSelectChannel={(ch) => setActiveChannelId(ch.id)}
                    onOpenProfile={handleOpenProfile}
                    onAppClose={handleCloseApp}
                    />
                </nav>

                {/* Chat Content */}
                <main className="flex-1 flex flex-col min-w-0 bg-gray-700 relative">
                    {/* Mobile Header */}
                    <div className="md:hidden h-12 bg-gray-800 border-b border-gray-900 flex items-center px-4 justify-between shrink-0">
                    <button onClick={() => setMobileMenuOpen(true)}>
                        <Menu size={24} className="text-gray-300" />
                    </button>
                    <span className="font-bold">{activeServer.name}</span>
                    <div className="w-6" />
                    </div>

                    <div className="flex-1 flex overflow-hidden">
                        <ChatArea 
                            channel={activeChannel} 
                            currentUser={CURRENT_USER}
                            users={MOCK_USERS}
                        />
                        <MemberList users={MOCK_USERS} />
                    </div>
                </main>
            </>
          )}

          {currentView === 'discover' && <Discover />}
          {currentView === 'shop' && <Shop />}
          {currentView === 'docs' && <Documents />}
          {currentView === 'me' && <Settings user={CURRENT_USER} onReplayBoot={() => setAppState('booting')} />}

      </div>

      {/* Bottom Navigation (Fixed at bottom) */}
      <BottomNav currentView={currentView} onChangeView={setCurrentView} />

      {/* Legacy Modal (Optional, kept if needed for quick profile peek from other views) */}
      {showProfile && <UserProfile user={CURRENT_USER} onClose={() => setShowProfile(false)} />}
    </div>
  );
}