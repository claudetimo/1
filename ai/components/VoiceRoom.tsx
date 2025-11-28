
import React, { useState, useEffect, useRef } from 'react';
import { Channel, User } from '../types';
import { 
  Mic, MicOff, Video, VideoOff, Monitor, PhoneOff, 
  Users, PenTool, Eraser, Maximize2, Share2, 
  Layout, Settings, Signal, ChevronDown, RefreshCw, Trash2
} from 'lucide-react';

interface VoiceRoomProps {
  channel: Channel;
  currentUser: User;
  users: User[];
}

// Simple hook to simulate talking animation
const useSpeakingStatus = (isSelf: boolean, isMuted: boolean) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  
  useEffect(() => {
    if (isMuted) {
      setIsSpeaking(false);
      return;
    }
    
    // Randomly toggle speaking status for demo
    const interval = setInterval(() => {
       const shouldSpeak = Math.random() > (isSelf ? 0.8 : 0.6); // Self speaks less frequently in demo
       setIsSpeaking(shouldSpeak);
    }, 2000);
    return () => clearInterval(interval);
  }, [isMuted, isSelf]);

  return isSpeaking;
};

// Canvas Whiteboard Component
const Whiteboard: React.FC<{ active: boolean }> = ({ active }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState('#ef4444'); // Default red
  const [tool, setTool] = useState<'pen' | 'eraser'>('pen');
  const [brushSize, setBrushSize] = useState(3);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    // Set resolution
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    const ctx = canvas.getContext('2d');
    if (ctx) {
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.fillStyle = '#1e1f22'; // Match bg
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    // Handle resize
    const handleResize = () => {
        if(canvas && canvas.parentElement) {
            canvas.width = canvas.parentElement.clientWidth;
            canvas.height = canvas.parentElement.clientHeight;
            // Clear on resize for simplicity in this demo
            const ctx = canvas.getContext('2d');
            if (ctx) { 
                ctx.fillStyle = '#1e1f22'; 
                ctx.fillRect(0, 0, canvas.width, canvas.height);
            }
        }
    }
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [active]);

  const startDrawing = (e: React.MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    setIsDrawing(true);
    const rect = canvas.getBoundingClientRect();
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  };

  const draw = (e: React.MouseEvent) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    ctx.lineWidth = tool === 'eraser' ? 20 : brushSize;
    ctx.strokeStyle = tool === 'eraser' ? '#1e1f22' : color;
    
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearBoard = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.fillStyle = '#1e1f22';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  return (
    <div className="relative w-full h-full bg-gray-850 rounded-xl overflow-hidden border border-gray-700 shadow-2xl flex flex-col">
        {/* Toolbar */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-gray-800 p-2 rounded-lg shadow-xl border border-gray-700 flex items-center space-x-4 z-10">
            <div className="flex space-x-1 border-r border-gray-600 pr-4">
                <button onClick={() => setTool('pen')} className={`p-2 rounded ${tool === 'pen' ? 'bg-discord-blurple text-white' : 'text-gray-400 hover:text-white'}`} title="画笔"><PenTool size={18} /></button>
                <button onClick={() => setTool('eraser')} className={`p-2 rounded ${tool === 'eraser' ? 'bg-gray-600 text-white' : 'text-gray-400 hover:text-white'}`} title="橡皮擦"><Eraser size={18} /></button>
            </div>
            <div className="flex space-x-2 items-center border-r border-gray-600 pr-4">
                {['#ef4444', '#22c55e', '#3b82f6', '#eab308', '#ffffff'].map(c => (
                    <button 
                        key={c} 
                        onClick={() => { setColor(c); setTool('pen'); }}
                        className={`w-5 h-5 rounded-full border-2 ${color === c && tool === 'pen' ? 'border-white scale-110' : 'border-transparent hover:scale-110'}`} 
                        style={{ backgroundColor: c }}
                    />
                ))}
            </div>
            <button onClick={clearBoard} className="p-2 text-gray-400 hover:text-red-500 rounded hover:bg-red-500/10 transition-colors" title="清空"><Trash2 size={18} /></button>
        </div>
        
        <canvas 
            ref={canvasRef}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            className="w-full h-full cursor-crosshair touch-none"
        />
        <div className="absolute bottom-2 right-4 text-xs text-gray-500 pointer-events-none select-none">
            协作白板 Alpha
        </div>
    </div>
  );
};

// User Card Component
const ParticipantCard: React.FC<{ user: User, isSelf?: boolean, isMuted?: boolean }> = ({ user, isSelf, isMuted = false }) => {
    const isSpeaking = useSpeakingStatus(!!isSelf, isMuted);

    return (
        <div className="relative group w-full h-full aspect-video md:aspect-auto bg-gray-800 rounded-xl overflow-hidden flex flex-col items-center justify-center border-2 transition-all duration-200 shadow-md hover:bg-gray-750"
             style={{ borderColor: isSpeaking ? '#22c55e' : 'transparent' }}
        >
            <div className="relative">
                <img src={user.avatar} className={`w-20 h-20 rounded-full object-cover transition-transform duration-200 ${isSpeaking ? 'scale-110' : 'scale-100'}`} alt={user.username} />
                {isMuted && (
                    <div className="absolute -bottom-1 -right-1 bg-gray-900 rounded-full p-1.5 border border-gray-700">
                        <MicOff size={14} className="text-red-500" />
                    </div>
                )}
            </div>
            
            <div className="absolute bottom-3 left-3 flex items-center bg-black/40 backdrop-blur-md px-2 py-1 rounded-md">
                <span className="text-white text-sm font-medium shadow-sm">{user.username} {isSelf && '(我)'}</span>
            </div>
            
            {/* Audio Visualizer Overlay (Fake) */}
            {isSpeaking && (
                <div className="absolute bottom-3 right-3 flex items-end space-x-0.5 h-4">
                     <div className="w-1 bg-green-500 animate-[bounce_0.5s_infinite] h-[60%]"></div>
                     <div className="w-1 bg-green-500 animate-[bounce_0.6s_infinite] h-[100%]"></div>
                     <div className="w-1 bg-green-500 animate-[bounce_0.4s_infinite] h-[40%]"></div>
                </div>
            )}
        </div>
    )
}

export const VoiceRoom: React.FC<VoiceRoomProps> = ({ channel, currentUser, users }) => {
  const [micOn, setMicOn] = useState(true);
  const [videoOn, setVideoOn] = useState(false);
  const [screenShareOn, setScreenShareOn] = useState(false);
  const [whiteboardOpen, setWhiteboardOpen] = useState(false);
  const [status, setStatus] = useState<'connected' | 'ended'>('connected');

  // Participants logic (Mock)
  // Take first 5 users + current user
  const participants = [currentUser, ...users.filter(u => u.id !== currentUser.id).slice(0, 4)];

  const handleDisconnect = () => {
    setStatus('ended');
  };

  const handleRejoin = () => {
      setStatus('connected');
      setMicOn(true);
      setWhiteboardOpen(false);
      setScreenShareOn(false);
  }

  if (status === 'ended') {
      return (
          <div className="flex-1 bg-black flex flex-col items-center justify-center space-y-6">
              <div className="text-gray-500">已离开语音频道</div>
              <h2 className="text-3xl font-bold text-white mb-4">{channel.name}</h2>
              <button 
                onClick={handleRejoin}
                className="flex items-center space-x-2 bg-discord-green hover:bg-green-600 text-white px-8 py-3 rounded-full font-bold transition-all transform hover:scale-105"
              >
                  <RefreshCw size={20} />
                  <span>重新连接</span>
              </button>
          </div>
      )
  }

  return (
    <div className="flex-1 bg-gray-900 flex flex-col relative overflow-hidden">
      {/* Top Info Bar */}
      <div className="absolute top-0 left-0 right-0 h-16 p-4 flex justify-between items-start z-20 pointer-events-none">
          <div className="bg-gray-900/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-gray-700 pointer-events-auto">
             <div className="flex items-center space-x-2">
                 <Signal size={16} className="text-green-500" />
                 <span className="text-green-500 text-xs font-bold">已连接</span>
                 <span className="text-gray-500 text-xs">|</span>
                 <span className="text-gray-300 text-sm font-bold">{channel.name}</span>
                 <span className="text-gray-500 text-xs hidden sm:inline">24ms</span>
             </div>
          </div>
          <div className="flex space-x-2 pointer-events-auto">
             <button className="p-2 bg-gray-900/80 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white border border-gray-700">
                 <Layout size={20} />
             </button>
             <button className="p-2 bg-gray-900/80 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white border border-gray-700">
                 <Users size={20} />
             </button>
          </div>
      </div>

      {/* Main Stage */}
      <div className="flex-1 p-4 pt-16 pb-24 flex items-center justify-center min-h-0">
         
         {whiteboardOpen ? (
             <Whiteboard active={whiteboardOpen} />
         ) : screenShareOn ? (
             <div className="w-full h-full bg-gray-800 rounded-xl border border-gray-700 flex flex-col items-center justify-center relative overflow-hidden">
                 <div className="absolute top-4 left-4 bg-red-500 text-white text-xs px-2 py-1 rounded font-bold uppercase tracking-wider animate-pulse flex items-center">
                     <div className="w-2 h-2 bg-white rounded-full mr-2"></div>
                     直播中
                 </div>
                 <Monitor size={64} className="text-gray-600 mb-4" />
                 <h3 className="text-xl font-bold text-gray-300">正在共享屏幕</h3>
                 <p className="text-gray-500 text-sm mt-2">VS Code - Project: Claudetimo</p>
                 
                 {/* Mock Content */}
                 <div className="w-3/4 h-1/2 mt-8 bg-gray-900 rounded-lg border border-gray-800 p-4 font-mono text-xs text-blue-400 opacity-50 select-none">
                     <span className="text-purple-400">import</span> React <span className="text-purple-400">from</span> 'react';<br/>
                     <span className="text-purple-400">const</span> <span className="text-yellow-300">App</span> = () ={'>'} {'{'}<br/>
                     &nbsp;&nbsp;<span className="text-purple-400">return</span> (<br/>
                     &nbsp;&nbsp;&nbsp;&nbsp;{'<'}<span className="text-red-400">div</span>{'>'}Hello World{'</'}<span className="text-red-400">div</span>{'>'}<br/>
                     &nbsp;&nbsp;);<br/>
                     {'}'}
                 </div>
             </div>
         ) : (
             <div className={`grid gap-4 w-full h-full ${
                 participants.length <= 1 ? 'grid-cols-1 max-w-2xl max-h-[500px]' : 
                 participants.length <= 4 ? 'grid-cols-1 md:grid-cols-2' : 
                 'grid-cols-2 md:grid-cols-3'
             }`}>
                {participants.map(u => (
                    <ParticipantCard 
                        key={u.id} 
                        user={u} 
                        isSelf={u.id === currentUser.id} 
                        isMuted={u.id === currentUser.id ? !micOn : Math.random() > 0.7} 
                    />
                ))}
             </div>
         )}
      </div>

      {/* Bottom Controls (Dock) */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center space-x-3 bg-gray-900/90 backdrop-blur-lg px-6 py-3 rounded-2xl border border-gray-700/50 shadow-2xl z-30">
          
          <button 
            onClick={() => setMicOn(!micOn)}
            className={`p-4 rounded-full transition-all duration-200 ${micOn ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-red-500 hover:bg-red-600 text-white shadow-[0_0_15px_rgba(239,68,68,0.5)]'}`}
            title={micOn ? "静音" : "取消静音"}
          >
              {micOn ? <Mic size={24} /> : <MicOff size={24} />}
          </button>

          <button 
            onClick={() => setVideoOn(!videoOn)}
            className={`p-4 rounded-full transition-all duration-200 ${videoOn ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-800 text-red-400 hover:bg-gray-700'}`}
            title={videoOn ? "关闭摄像头" : "开启摄像头"}
          >
              {videoOn ? <Video size={24} /> : <VideoOff size={24} />}
          </button>

          <div className="w-px h-8 bg-gray-700 mx-2"></div>

          <button 
            onClick={() => { setScreenShareOn(!screenShareOn); setWhiteboardOpen(false); }}
            className={`p-4 rounded-full transition-all duration-200 ${screenShareOn ? 'bg-discord-green text-white shadow-[0_0_15px_rgba(34,197,94,0.4)]' : 'bg-gray-700 hover:bg-gray-600 text-gray-200'}`}
            title="屏幕共享"
          >
              <Monitor size={24} />
          </button>

          <button 
            onClick={() => { setWhiteboardOpen(!whiteboardOpen); setScreenShareOn(false); }}
            className={`p-4 rounded-full transition-all duration-200 ${whiteboardOpen ? 'bg-discord-blurple text-white shadow-[0_0_15px_rgba(88,101,242,0.4)]' : 'bg-gray-700 hover:bg-gray-600 text-gray-200'}`}
            title="协作白板"
          >
              <PenTool size={24} />
          </button>

          <div className="w-px h-8 bg-gray-700 mx-2"></div>

          <button 
            onClick={handleDisconnect}
            className="p-4 rounded-full bg-red-600 hover:bg-red-700 text-white transition-all duration-200 hover:scale-110 shadow-lg"
            title="挂断"
          >
              <PhoneOff size={24} />
          </button>
      </div>
    </div>
  );
};
