import React, { useState } from 'react';
import defaultLogoImg from '@/logo.png';

interface LogoProps {
  variant?: 'light' | 'dark' | 'auto';
  className?: string;
  customLogoUrl?: string;
}

export const Logo: React.FC<LogoProps> = ({ variant = 'auto', className = '', customLogoUrl }) => {
  const [imageError, setImageError] = useState(false);
  const logoSrc = customLogoUrl || defaultLogoImg;

  return (
    <div className={`flex items-center gap-3 select-none group cursor-pointer ${className}`}>
      {!imageError ? (
        <img
          src={logoSrc}
          alt="Nobres Entregas Flex Logo"
          className="h-10 md:h-12 w-auto object-contain max-w-[220px]"
          onError={() => setImageError(true)}
        />
      ) : (
        <>
          {/* Icon Graphic */}
          <div className="relative flex items-center justify-center w-10 h-10 md:w-11 md:h-11 rounded-xl bg-gradient-to-br from-[#0A8FF2] via-[#006EDB] to-[#11D8F5] p-0.5 shadow-md shadow-[#0A8FF2]/20 group-hover:scale-105 transition-transform duration-300">
            <div className="w-full h-full bg-[#006EDB] rounded-[10px] flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(#11D8F5_1px,transparent_1px)] [background-size:6px_6px] opacity-30" />
              <svg className="w-6 h-6 text-white relative z-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 17h4" />
                <path d="M5 17H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v3" />
                <path d="M16 8h4.28a1 1 0 0 1 .8.4l1.92 2.56a1 1 0 0 1 .2.6V16a1 1 0 0 1-1 1h-2" />
                <circle cx="7" cy="17" r="2" fill="#11D8F5" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="17" cy="17" r="2" fill="#11D8F5" stroke="currentColor" strokeWidth="1.5" />
                <path d="M13 2l-3 5h4l-2 5" className="text-[#11D8F5] stroke-[#11D8F5]" strokeWidth="2" />
              </svg>
            </div>
          </div>

          {/* Typography */}
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className={`font-extrabold text-lg md:text-xl tracking-tight leading-none ${variant === 'dark' ? 'text-white' : 'text-[#1F2937]'}`}>
                NOBRES
              </span>
              <span className="text-xs font-bold px-1.5 py-0.5 rounded-md bg-gradient-to-r from-[#0A8FF2] to-[#11D8F5] text-white uppercase tracking-wider shadow-sm">
                FLEX
              </span>
            </div>
            <span className={`text-[10px] font-semibold tracking-wider uppercase leading-tight mt-0.5 ${variant === 'dark' ? 'text-slate-300' : 'text-slate-500'}`}>
              Entregas & Logística
            </span>
          </div>
        </>
      )}
    </div>
  );
};

