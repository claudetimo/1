
import React, { useState, useEffect, useRef } from 'react';
import { Channel, Message, User, Reaction } from '../types';
import { Hash, Sparkles, PlusCircle, Gift, Sticker, Smile, SendHorizontal, Volume2, X, Loader2, Reply, Trash2, Edit2, MoreHorizontal } from 'lucide-react';
import { getGeminiResponse, generateAIImage } from '../services/geminiService';
import { VoiceRoom } from './VoiceRoom';

interface ChatAreaProps {
  channel: Channel;
  currentUser: User;
  users: User[]; // To lookup user details
}

export const ChatArea: React.FC<ChatAreaProps> = ({ channel, currentUser, users }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  // Sticker/Emoji state
  const [showStickerMenu, setShowStickerMenu] = useState(false);
  const [stickerPrompt, setStickerPrompt] = useState('');
  const [isGeneratingSticker, setIsGeneratingSticker] = useState(false);

  // Reply State
  const [replyingTo, setReplyingTo] = useState<Message | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Initialize mock messages on channel change
  useEffect(() => {
    const initialMessages: Message[] = [
      {
        id: 'm1',
        content: `欢迎来到 #${channel.name}! 这是频道的开始。`,
        senderId: 'system',
        timestamp: new Date(Date.now() - 86400000),
      },
    ];
    setMessages(initialMessages);
    setReplyingTo(null);
  }, [channel.id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim()) return;

    const newUserMsg: Message = {
      id: Date.now().toString(),
      content: inputValue,
      senderId: currentUser.id,
      timestamp: new Date(),
      replyToId: replyingTo?.id,
      reactions: []
    };

    setMessages((prev) => [...prev, newUserMsg]);
    setInputValue('');
    setReplyingTo(null);

    // AI Logic
    if (channel.type === 'ai') {
      setIsTyping(true);
      const aiResponseText = await getGeminiResponse(newUserMsg.content);
      setIsTyping(false);

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        content: aiResponseText,
        senderId: 'ai',
        timestamp: new Date(),
        isAi: true,
        reactions: []
      };
      setMessages((prev) => [...prev, aiMsg]);
    }
  };

  const handleGenerateSticker = async () => {
    if (!stickerPrompt.trim()) return;
    setIsGeneratingSticker(true);
    
    // Add context to make it sticker-like
    const prompt = `A die-cut sticker design of ${stickerPrompt}. White border, high quality vector art style.`;
    
    const imageUrl = await generateAIImage(prompt);
    setIsGeneratingSticker(false);
    setShowStickerMenu(false);
    setStickerPrompt('');

    if (imageUrl) {
        const stickerMsg: Message = {
            id: Date.now().toString(),
            content: '', // Image only
            senderId: currentUser.id,
            timestamp: new Date(),
            imageUrl: imageUrl,
            reactions: []
        };
        setMessages((prev) => [...prev, stickerMsg]);
    }
  };

  const handleDeleteMessage = (msgId: string) => {
    setMessages(prev => prev.filter(m => m.id !== msgId));
  };

  const handleAddReaction = (msgId: string, emoji: string) => {
    setMessages(prev => prev.map(msg => {
      if (msg.id !== msgId) return msg;
      
      const existingReaction = msg.reactions?.find(r => r.emoji === emoji);
      let newReactions = msg.reactions || [];

      if (existingReaction) {
        if (existingReaction.me) {
          // Remove reaction
          newReactions = newReactions.map(r => r.emoji === emoji ? { ...r, count: r.count - 1, me: false } : r).filter(r => r.count > 0);
        } else {
          // Add to existing
          newReactions = newReactions.map(r => r.emoji === emoji ? { ...r, count: r.count + 1, me: true } : r);
        }
      } else {
        // Create new
        newReactions = [...newReactions, { emoji, count: 1, me: true }];
      }
      return { ...msg, reactions: newReactions };
    }));
  };

  const getUser = (id: string) => {
    if (id === 'system') return { username: '系统', avatar: '', color: 'text-gray-400' };
    if (id === 'ai') return users.find(u => u.id === 'ai') || { username: 'AI', avatar: '' };
    if (id === currentUser.id) return currentUser;
    return users.find(u => u.id === id) || { username: '未知用户', avatar: '' };
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
  };

  // Simple Markdown Parser (Bold, Italic, Code)
  const renderMessageContent = (content: string) => {
    // 1. Code Block (```)
    if (content.startsWith('```') && content.endsWith('```')) {
        const code = content.slice(3, -3);
        return <pre className="bg-gray-850 p-2 rounded text-xs font-mono text-gray-300 overflow-x-auto mt-1">{code}</pre>
    }
    
    // 2. Inline Code (`)
    let parts = content.split(/(`[^`]+`)/);
    return (
        <span>
            {parts.map((part, i) => {
                if (part.startsWith('`') && part.endsWith('`')) {
                    return <code key={i} className="bg-gray-850 px-1 py-0.5 rounded text-xs font-mono text-gray-200">{part.slice(1, -1)}</code>
                }
                // 3. Bold (**)
                let subParts = part.split(/(\*\*[^*]+\*\*)/);
                return subParts.map((sub, j) => {
                    if (sub.startsWith('**') && sub.endsWith('**')) {
                        return <strong key={`${i}-${j}`} className="font-bold text-gray-200">{sub.slice(2, -2)}</strong>
                    }
                     return <span key={`${i}-${j}`}>{sub}</span>
                })
            })}
        </span>
    )
  };

  if (channel.type === 'voice') {
      return <VoiceRoom channel={channel} currentUser={currentUser} users={users} />;
  }

  return (
    <div className="flex-1 flex flex-col bg-gray-700 min-w-[300px] relative">
      {/* Header */}
      <div className="h-12 px-4 flex items-center border-b border-gray-900 shadow-sm bg-gray-700 relative z-10">
        {channel.type === 'ai' ? (
          <Sparkles className="text-pink-400 mr-2" size={24} />
        ) : (
          <Hash className="text-gray-400 mr-2" size={24} />
        )}
        <h3 className="font-bold text-gray-100">{channel.name}</h3>
        {channel.type === 'ai' && <span className="ml-3 text-xs bg-pink-500/20 text-pink-300 px-2 py-0.5 rounded border border-pink-500/30">AI 驱动</span>}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-1">
        {messages.map((msg, idx) => {
          const user = getUser(msg.senderId);
          const isSystem = msg.senderId === 'system';
          // Check for consecutive messages (same user, less than 5 mins apart)
          const isConsecutive = idx > 0 && messages[idx - 1].senderId === msg.senderId && (msg.timestamp.getTime() - messages[idx - 1].timestamp.getTime() < 300000) && !msg.replyToId;
          
          // Resolve Reply
          const replyToMsg = msg.replyToId ? messages.find(m => m.id === msg.replyToId) : null;
          const replyUser = replyToMsg ? getUser(replyToMsg.senderId) : null;

          if (isSystem) {
            return (
              <div key={msg.id} className="flex items-center justify-center my-4 opacity-60">
                <span className="h-[1px] w-12 bg-gray-500 mr-2"></span>
                <span className="text-xs text-gray-400 font-medium">{msg.content}</span>
                <span className="h-[1px] w-12 bg-gray-500 ml-2"></span>
              </div>
            );
          }

          return (
            <div key={msg.id} className={`group relative flex pr-4 hover:bg-gray-900/10 -mx-4 px-4 py-0.5 ${isConsecutive ? 'mt-0' : 'mt-4'}`}>
              
              {/* Message Hover Actions Toolbar */}
              <div className="absolute -top-3 right-4 bg-gray-800 border border-gray-900 shadow-sm rounded flex items-center space-x-1 p-0.5 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                  <button onClick={() => handleAddReaction(msg.id, '👍')} className="p-1 hover:bg-gray-700 rounded text-gray-400 hover:text-yellow-400" title="点赞">
                      <Smile size={16} />
                  </button>
                  <button onClick={() => { setReplyingTo(msg); inputRef.current?.focus(); }} className="p-1 hover:bg-gray-700 rounded text-gray-400 hover:text-white" title="回复">
                      <Reply size={16} />
                  </button>
                  {currentUser.id === msg.senderId && (
                     <button onClick={() => handleDeleteMessage(msg.id)} className="p-1 hover:bg-gray-700 rounded text-gray-400 hover:text-red-500" title="删除">
                        <Trash2 size={16} />
                     </button>
                  )}
              </div>

              {/* Avatar Column */}
              <div className="w-12 flex-shrink-0 cursor-pointer pt-0.5">
                  {(!isConsecutive || msg.replyToId) ? (
                    <img src={user.avatar || 'https://via.placeholder.com/40'} alt={user.username} className="w-10 h-10 rounded-full object-cover hover:opacity-90 active:translate-y-0.5 transition-transform" />
                  ) : (
                    <div className="text-[10px] text-gray-500 opacity-0 group-hover:opacity-100 text-right w-10 pr-1 select-none">
                      {formatTime(msg.timestamp)}
                    </div>
                  )}
              </div>
              
              <div className="flex-1 min-w-0">
                {/* Reply Context */}
                {replyToMsg && replyUser && (
                   <div className="flex items-center space-x-2 mb-1 opacity-70">
                       <div className="w-8 border-t-2 border-l-2 border-gray-600 h-2 rounded-tl ml-2 mt-2"></div>
                       <img src={replyUser.avatar} className="w-4 h-4 rounded-full" />
                       <span className="text-xs text-gray-400 font-semibold">@{replyUser.username}</span>
                       <span className="text-xs text-gray-500 truncate max-w-[200px]">{replyToMsg.content || '[图片]'}</span>
                   </div>
                )}

                {/* Header (Username + Time) */}
                {(!isConsecutive || msg.replyToId) && (
                  <div className="flex items-center space-x-2">
                    <span className={`font-medium cursor-pointer hover:underline ${msg.isAi ? 'text-pink-400' : 'text-gray-100'}`}>
                      {user.username}
                    </span>
                    {msg.isAi && <span className="bg-discord-blurple text-[10px] text-white px-1 rounded">BOT</span>}
                    <span className="text-xs text-gray-400">{formatTime(msg.timestamp)}</span>
                  </div>
                )}
                
                {/* Text Content */}
                {msg.content && (
                    <div className={`text-gray-300 whitespace-pre-wrap break-words leading-relaxed ${msg.isAi ? 'text-gray-200' : ''}`}>
                    {renderMessageContent(msg.content)}
                    </div>
                )}

                {/* Sticker/Image Content */}
                {msg.imageUrl && (
                    <div className="mt-2">
                        <img src={msg.imageUrl} alt="Sticker" className="w-32 h-32 object-contain hover:scale-105 transition-transform cursor-pointer rounded-md" />
                    </div>
                )}

                {/* Reactions */}
                {msg.reactions && msg.reactions.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1">
                        {msg.reactions.map((r, i) => (
                            <button 
                                key={i}
                                onClick={() => handleAddReaction(msg.id, r.emoji)}
                                className={`flex items-center space-x-1 px-1.5 py-0.5 rounded border text-xs transition-colors
                                ${r.me ? 'bg-discord-blurple/20 border-discord-blurple/50 text-discord-blurple' : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-500'}
                                `}
                            >
                                <span>{r.emoji}</span>
                                <span className="font-bold">{r.count}</span>
                            </button>
                        ))}
                    </div>
                )}
              </div>
            </div>
          );
        })}
        
        {isTyping && (
           <div className="flex mt-4 items-center px-4">
             <div className="w-10 h-10 mr-4 flex-shrink-0">
                <img src={getUser('ai').avatar} className="w-full h-full rounded-full" />
             </div>
             <div className="flex space-x-1">
               <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0ms'}}></div>
               <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '150ms'}}></div>
               <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms'}}></div>
             </div>
           </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Sticker Popup */}
      {showStickerMenu && (
        <div className="absolute bottom-20 right-4 w-72 bg-gray-800 rounded-lg shadow-2xl border border-gray-900 p-3 z-50 animate-in fade-in slide-in-from-bottom-2">
            <div className="flex justify-between items-center mb-2">
                <h4 className="text-xs font-bold text-gray-400 uppercase">生成 AI 贴纸</h4>
                <button onClick={() => setShowStickerMenu(false)} className="text-gray-400 hover:text-white"><X size={16}/></button>
            </div>
            <div className="flex space-x-2">
                <input 
                    type="text" 
                    placeholder="例如：酷炫机器人"
                    className="flex-1 bg-gray-900 rounded px-2 py-1 text-sm text-white focus:outline-none focus:ring-1 ring-discord-blurple"
                    value={stickerPrompt}
                    onChange={(e) => setStickerPrompt(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleGenerateSticker()}
                />
                <button 
                    onClick={handleGenerateSticker}
                    disabled={isGeneratingSticker}
                    className="bg-discord-blurple hover:bg-discord-blurple/80 text-white rounded p-1.5 disabled:opacity-50"
                >
                    {isGeneratingSticker ? <Loader2 size={16} className="animate-spin"/> : <Sparkles size={16}/>}
                </button>
            </div>
            <p className="text-[10px] text-gray-500 mt-2">技术支持：gemini-2.5-flash-image (Nano Banana)</p>
        </div>
      )}

      {/* Input Area */}
      <div className="px-4 pb-4 bg-gray-700">
        
        {/* Reply Indicator Bar */}
        {replyingTo && (
            <div className="flex items-center justify-between bg-gray-800 rounded-t-lg px-3 py-1 text-sm text-gray-300 border-b border-gray-700">
                <div className="flex items-center space-x-2 truncate">
                    <Reply size={14} className="text-gray-500" />
                    <span className="text-gray-400">正在回复 <span className="font-bold text-white">@{getUser(replyingTo.senderId).username}</span></span>
                </div>
                <button onClick={() => setReplyingTo(null)} className="text-gray-500 hover:text-white"><X size={14}/></button>
            </div>
        )}

        <form 
          onSubmit={handleSendMessage}
          className={`bg-gray-600/50 p-2 flex items-center shadow-inner ${replyingTo ? 'rounded-b-lg' : 'rounded-lg'}`}
        >
          <button type="button" className="p-2 text-gray-400 hover:text-gray-200 transition-colors">
            <PlusCircle size={24} />
          </button>
          
          <input
            ref={inputRef}
            type="text"
            className="flex-1 bg-transparent border-none outline-none text-gray-200 placeholder-gray-400 px-2 py-2"
            placeholder={`发送消息到 #${channel.name}`}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          
          <div className="flex items-center space-x-2 mx-2 text-gray-400">
             <Gift size={24} className="hover:text-gray-200 cursor-pointer hidden sm:block" />
             <button 
                type="button"
                onClick={() => setShowStickerMenu(!showStickerMenu)}
                className={`hover:text-gray-200 cursor-pointer transition-colors ${showStickerMenu ? 'text-discord-blurple' : ''}`}
            >
                 <Sticker size={24} />
             </button>
             <Smile size={24} className="hover:text-gray-200 cursor-pointer hidden sm:block" />
          </div>

          {(inputValue.length > 0) && (
              <button type="submit" className="p-2 text-discord-blurple hover:text-white transition-colors">
                 <SendHorizontal size={24} />
              </button>
          )}
        </form>
      </div>
    </div>
  );
};
