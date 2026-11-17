import React from 'react';
import { Send } from 'lucide-react';
import { siteConfig } from '../config/site';

interface TelegramButtonProps {
  className?: string;
}

export const TelegramButton: React.FC<TelegramButtonProps> = ({ className = '' }) => {
  return (
    <aside aria-label="Community Links" className={`fixed bottom-5 right-4 sm:right-6 z-40 ${className}`}>
      <a
        href={siteConfig.telegramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Join official Telegram community"
        className="group flex items-center gap-2.5 px-4 sm:px-5 py-3 sm:py-3.5 rounded-full bg-gradient-to-r from-[#8B35F5] via-[#BA1DE8] to-[#D900E8] text-white shadow-xl shadow-[#8B35F5]/30 hover:shadow-2xl hover:shadow-[#D900E8]/50 hover:scale-105 active:scale-95 transition-all duration-300 border-2 border-white/20"
      >
        <div className="relative">
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm group-hover:rotate-12 transition-transform">
            <Send className="w-4 h-4 text-white" />
          </div>
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFB800] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-[#FFB800]"></span>
          </span>
        </div>

        <div className="flex flex-col text-left">
          <span className="text-xs sm:text-sm font-black tracking-wider uppercase drop-shadow-sm">
            JOIN TELEGRAM NOW
          </span>
          <span className="text-[10px] text-white/80 font-medium -mt-0.5 hidden sm:inline">
            Official Game Updates & Codes
          </span>
        </div>
      </a>
    </aside>
  );
};
