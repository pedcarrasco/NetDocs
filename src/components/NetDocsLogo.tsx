import React from 'react';
import logoImage from '../assets/images/netdocs_logo_1785465037699.jpg';

interface NetDocsLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
}

export const NetDocsLogo: React.FC<NetDocsLogoProps> = ({
  className = '',
  size = 'md',
  showText = true,
}) => {
  const imageSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
    xl: 'w-24 h-24',
  };

  const textSizes = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-2xl',
    xl: 'text-4xl',
  };

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* High Quality Logo Icon */}
      <div className={`relative flex items-center justify-center shrink-0 rounded-xl overflow-hidden border border-cyan-500/30 bg-[#070b12] shadow-md shadow-cyan-950/50 ${imageSizes[size]}`}>
        <img
          src={logoImage}
          alt="NetDocs Logo"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover rounded-xl transform transition-transform hover:scale-105"
        />
      </div>

      {/* Styled Logo Text matching the image */}
      {showText && (
        <div className="flex flex-col leading-none select-none">
          <div className={`font-mono font-black tracking-wider ${textSizes[size]}`}>
            <span className="text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.2)]">Net</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 drop-shadow-[0_0_15px_rgba(56,189,248,0.5)]">
              Docs
            </span>
          </div>
          {size !== 'sm' && (
            <span className="text-[9px] font-mono tracking-widest text-cyan-400/80 uppercase font-semibold mt-0.5">
              Telecom &amp; CCNA
            </span>
          )}
        </div>
      )}
    </div>
  );
};
