import React, { useEffect, useState } from 'react';
import { Logo } from './Logo';

interface StartupScreenProps {
  onComplete: () => void;
}

export const StartupScreen: React.FC<StartupScreenProps> = ({ onComplete }) => {
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    // Sequence: 
    // 0ms: Logo bounces
    // 500ms: Text fades in
    // 2500ms: Complete
    const textTimer = setTimeout(() => setShowText(true), 500);
    const completeTimer = setTimeout(() => onComplete(), 2500);

    return () => {
      clearTimeout(textTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center overflow-hidden font-sans">
      <div className="relative z-10 flex flex-col items-center">
        {/* Logo Container */}
        <div className="w-24 h-24 bg-transparent flex items-center justify-center animate-bounce mb-6">
          <Logo size={80} className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
        </div>

        {/* Gradient Text */}
        <div 
          className={`transition-all duration-1000 transform ${showText ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          <h1 className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">
            claudetimo
          </h1>
        </div>
      </div>
    </div>
  );
};