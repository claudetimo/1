
import React, { useState } from 'react';
import { Search, FileText, Mic, Clock, Calendar, ChevronRight, Bot, Download, Share2, MoreHorizontal, PlayCircle, ArrowLeft } from 'lucide-react';

export const Documents: React.FC = () => {
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);

  // Mock Data: Recordings converted to documents
  const docs = [
    {
      id: '1',
      title: '计算机网络 - TCP/IP 详解 (上半场)',
      source: '计算机学院 / 语音频道: 课程大纲',
      date: '2023-10-24 14:00',
      duration: '45:20',
      summary: '本节课重点讲解了网络层协议。教授详细阐述了三次握手（Three-way Handshake）和四次挥手的过程，以及为什么需要 TIME_WAIT 状态。',
      tags: ['课程', '重点', '网络'],
      content: `
[00:05] 教授: 同学们好，今天我们深入讲一下 TCP 的连接管理。
[01:12] 教授: 即使是简单的“握手”，在网络延迟很高的情况下，也可能出现丢包。
[05:30] 重点: SYN, SYN-ACK, ACK 是建立连接的基石。记住这个顺序。
... (AI 自动省略 10 分钟闲聊) ...
[15:20] 提问: 为什么是三次而不是两次？
[16:45] 回答: 为了防止已失效的连接请求报文段突然又传送到了服务端，因而产生错误。
`
    },
    {
      id: '2',
      title: '摄影社团 - 秋季外拍策划会',
      source: '摄影社团 / 研讨会语音',
      date: '2023-10-23 19:30',
      duration: '01:10:00',
      summary: '会议确定了下周六去植物园外拍。需要准备反光板和备用电池。预算控制在每人 50 元以内。',
      tags: ['社团', '会议', '策划'],
      content: `
[00:00] 社长: 大家都到齐了吧，我们开始。
[05:00] 副社长: 我建议去植物园，最近枫叶红了，很适合拍人像。
[12:30] 财务: 但是植物园门票有点贵，我们需要通过团购解决。
[30:00] 结论: 全票通过植物园方案，周六早上 8 点校门口集合。
`
    },
    {
      id: '3',
      title: '英语口语角 - Travel Topics',
      source: '学习小组 / 休息大厅',
      date: '2023-10-22 20:00',
      duration: '25:15',
      summary: 'Discussion about favorite travel destinations. Vocabulary covered: "Itinerary", "Scenery", "Accommodation".',
      tags: ['英语', '口语', '练习'],
      content: `
[00:10] Alice: So, where is the best place you've ever been?
[00:45] Bob: I'd say Kyoto. The temples are amazing.
[02:00] Correction (AI): Bob said "The temple are amazing", should be "temples".
`
    }
  ];

  const selectedDoc = docs.find(d => d.id === selectedDocId);

  return (
    <div className="flex-1 bg-gray-850 flex overflow-hidden">
      {/* Sidebar List (Visible on mobile if no doc selected, visible on desktop always) */}
      <div className={`
        flex-col border-r border-gray-800 bg-gray-900/50 w-full md:w-80 lg:w-96
        ${selectedDocId ? 'hidden md:flex' : 'flex'}
      `}>
        {/* Header */}
        <div className="p-6 border-b border-gray-800">
          <h1 className="text-2xl font-bold text-white flex items-center mb-1">
            <FileText className="mr-2 text-discord-blurple" />
            智能文档
          </h1>
          <p className="text-xs text-gray-400">AI 自动转录的语音记录</p>
          
          <div className="mt-4 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
            <input 
              type="text" 
              placeholder="搜索关键词..." 
              className="w-full bg-gray-800 border border-gray-700 rounded-lg py-2 pl-9 pr-4 text-sm text-gray-200 focus:outline-none focus:border-discord-blurple transition-colors"
            />
          </div>
        </div>

        {/* Doc List */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-2">
          {docs.map(doc => (
            <div 
              key={doc.id}
              onClick={() => setSelectedDocId(doc.id)}
              className={`p-3 rounded-xl cursor-pointer transition-all border
                ${selectedDocId === doc.id 
                  ? 'bg-discord-blurple/10 border-discord-blurple' 
                  : 'bg-gray-800 border-transparent hover:bg-gray-750 hover:border-gray-700'}
              `}
            >
              <h3 className={`font-bold text-sm mb-1 ${selectedDocId === doc.id ? 'text-discord-blurple' : 'text-gray-200'}`}>
                {doc.title}
              </h3>
              <div className="flex items-center text-[10px] text-gray-500 mb-2 space-x-3">
                 <span className="flex items-center"><Calendar size={10} className="mr-1"/> {doc.date.split(' ')[0]}</span>
                 <span className="flex items-center"><Clock size={10} className="mr-1"/> {doc.duration}</span>
              </div>
              <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                 {doc.summary}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Detail View */}
      <div className={`
        flex-1 flex-col bg-gray-850 relative
        ${!selectedDocId ? 'hidden md:flex items-center justify-center' : 'flex'}
      `}>
        {selectedDoc ? (
          <>
            {/* Detail Header */}
            <div className="h-16 border-b border-gray-800 flex items-center px-6 justify-between bg-gray-900/30 sticky top-0 z-10 backdrop-blur-sm">
                <div className="flex items-center min-w-0">
                    <button 
                        onClick={() => setSelectedDocId(null)} 
                        className="md:hidden mr-4 p-1 hover:bg-gray-700 rounded-full text-gray-400"
                    >
                        <ArrowLeft size={20} />
                    </button>
                    <div className="min-w-0">
                        <h2 className="font-bold text-white truncate">{selectedDoc.title}</h2>
                        <div className="flex items-center text-xs text-gray-400 truncate">
                            <Mic size={12} className="mr-1 text-green-500" />
                            {selectedDoc.source}
                        </div>
                    </div>
                </div>
                <div className="flex items-center space-x-2 shrink-0">
                    <button className="p-2 hover:bg-gray-700 rounded text-gray-400 hover:text-white" title="下载"><Download size={20} /></button>
                    <button className="p-2 hover:bg-gray-700 rounded text-gray-400 hover:text-white" title="分享"><Share2 size={20} /></button>
                    <button className="p-2 hover:bg-gray-700 rounded text-gray-400 hover:text-white"><MoreHorizontal size={20} /></button>
                </div>
            </div>

            {/* Content Body */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-6 lg:p-10">
                {/* Audio Player Mock */}
                <div className="bg-gray-800 rounded-xl p-4 mb-8 border border-gray-700 shadow-lg">
                    <div className="flex items-center justify-between mb-2">
                         <span className="text-xs font-bold text-gray-400 tracking-wider">原始录音</span>
                         <span className="text-xs text-gray-500 font-mono">{selectedDoc.duration}</span>
                    </div>
                    <div className="flex items-center space-x-4">
                        <button className="w-10 h-10 bg-discord-blurple rounded-full flex items-center justify-center text-white hover:bg-discord-blurple/80 transition-colors shadow-lg shadow-discord-blurple/20">
                            <PlayCircle size={24} fill="currentColor" className="ml-0.5" />
                        </button>
                        <div className="flex-1 h-12 bg-gray-900 rounded-lg flex items-center px-2 space-x-1 overflow-hidden">
                            {/* Fake Waveform */}
                            {Array.from({ length: 40 }).map((_, i) => (
                                <div 
                                    key={i} 
                                    className="w-1.5 bg-gray-600 rounded-full"
                                    style={{ height: `${Math.random() * 80 + 20}%`, opacity: Math.random() * 0.5 + 0.5 }}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* AI Summary Card */}
                <div className="bg-gradient-to-br from-purple-900/20 to-discord-blurple/10 rounded-xl p-6 mb-8 border border-purple-500/20">
                    <div className="flex items-center mb-3">
                        <Bot className="text-purple-400 mr-2" size={20} />
                        <h3 className="font-bold text-purple-200">AI 智能摘要</h3>
                    </div>
                    <p className="text-gray-300 text-sm leading-relaxed">
                        {selectedDoc.summary}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-4">
                        {selectedDoc.tags.map(tag => (
                            <span key={tag} className="text-xs bg-purple-500/20 text-purple-300 px-2 py-1 rounded border border-purple-500/30">#{tag}</span>
                        ))}
                    </div>
                </div>

                {/* Transcription Text */}
                <div className="prose prose-invert max-w-none">
                    <h3 className="text-lg font-bold text-gray-200 mb-4 flex items-center">
                        <FileText size={18} className="mr-2 text-gray-400" />
                        详细转录内容
                    </h3>
                    <div className="bg-gray-900/50 rounded-xl p-6 border border-gray-800 font-mono text-sm leading-7 text-gray-300 whitespace-pre-line">
                        {selectedDoc.content}
                    </div>
                </div>
            </div>
          </>
        ) : (
          <div className="text-center p-10">
            <div className="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <FileText size={40} className="text-gray-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-300 mb-2">选择一个文档</h2>
            <p className="text-gray-500 max-w-xs mx-auto">
                从左侧列表选择一个语音转录记录以查看详细内容、摘要和播放录音。
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
