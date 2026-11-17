import React from 'react';
import { Send } from 'lucide-react';
import { siteConfig } from '../config/site';

interface TelegramButtonProps {
  className?: string;
}

export const TelegramButton: React.FC<TelegramButtonProps> = ({ className = '' }) => {
  return (
    <aside aria-label="Community Links" className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-40 ${className}`}>
      <a
        href={siteConfig.telegramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Join official Telegram community"
        className="group flex items-center gap-2.5 px-6 py-3 rounded-full bg-gradient-to-r from-[#2A52BE] via-[#8B35F5] to-[#D900E8] text-white shadow-xl shadow-[#8B35F5]/40 hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 border border-white/30 whitespace-nowrap"
      >
        <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0">
          <Send className="w-3.5 h-3.5 text-[#2A52BE]" />
        </div>

        <span className="text-xs sm:text-sm font-black tracking-wider uppercase drop-shadow-sm">
          JOIN TELEGRAM NOW
        </span>
      </a>
    </aside>
  );
};
