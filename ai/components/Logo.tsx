import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
}

export const Logo: React.FC<LogoProps> = ({ className = "", size = 24 }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Top Semi-Circle */}
      <path d="M0 50C0 22.3858 22.3858 0 50 0C77.6142 0 100 22.3858 100 50H0Z" fill="currentColor"/>
      
      {/* Bottom Inner Semi-Circle */}
      <path d="M25 50C25 63.8071 36.1929 75 50 75C63.8071 75 75 63.8071 75 50H25Z" fill="currentColor"/>
    </svg>
  );
};