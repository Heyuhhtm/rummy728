import React, { useState } from 'react';
import { Download, CheckCircle2, ExternalLink, AlertCircle } from 'lucide-react';
import type { Game } from '../types/game';

interface DownloadButtonProps {
  game: Game;
  size?: 'default' | 'large';
  className?: string;
  showSize?: boolean;
}

export const DownloadButton: React.FC<DownloadButtonProps> = ({
  game,
  size = 'default',
  className = '',
  showSize = true,
}) => {
  const [downloading, setDownloading] = useState(false);
  const isLarge = size === 'large';

  // Strict check: if unavailable or no verified external URL provided
  const isUnavailable = game.downloadType === 'unavailable' || !game.downloadUrl;
  const downloadTarget = game.downloadUrl;

  const getHostname = (url: string) => {
    try {
      return new URL(url).hostname;
    } catch {
      return 'Official Download Page';
    }
  };

  // If marked unavailable or missing verified destination
  if (isUnavailable || !downloadTarget) {
    return (
      <div className={isLarge ? 'w-full flex flex-col items-center' : 'inline-flex flex-col items-center'}>
        <button
          type="button"
          disabled
          aria-disabled="true"
          className={`inline-flex items-center justify-center gap-2 rounded-xl font-bold uppercase tracking-wider text-gray-400 bg-gray-100 border border-gray-200 cursor-not-allowed select-none shadow-none ${
            isLarge ? 'w-full py-4 px-6 text-base' : 'py-2.5 px-4 text-xs'
          } ${className}`}
        >
          <AlertCircle className={isLarge ? 'w-5 h-5 text-gray-400' : 'w-4 h-4 text-gray-400'} />
          <span>Download Unavailable</span>
        </button>
        {isLarge && (
          <span className="mt-1.5 text-[11px] font-medium text-gray-400 text-center">
            Official external destination currently unverified
          </span>
        )}
      </div>
    );
  }

  // Verified external download destination
  return (
    <div className={isLarge ? 'w-full flex flex-col items-center' : 'inline-flex flex-col items-center'}>
      <a
        href={downloadTarget}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => {
          e.stopPropagation();
          setDownloading(true);
          setTimeout(() => setDownloading(false), 2000);
        }}
        className={`inline-flex items-center justify-center gap-2 rounded-xl font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#D900E8] to-[#8B35F5] hover:opacity-95 shadow-lg shadow-[#D900E8]/20 transition-all duration-200 active:scale-95 cursor-pointer ${
          isLarge ? 'w-full py-4 px-6 text-base' : 'py-2.5 px-4 text-xs'
        } ${className}`}
      >
        {downloading ? (
          <>
            <CheckCircle2 className={isLarge ? 'w-5 h-5 animate-bounce' : 'w-4 h-4 animate-bounce'} />
            <span>Opening Destination...</span>
          </>
        ) : (
          <>
            <Download className={isLarge ? 'w-5 h-5' : 'w-4 h-4'} />
            <span>Download APK {showSize && game.appSize ? `(${game.appSize})` : ''}</span>
          </>
        )}
      </a>

      {/* Direct Destination Link Under the Download Button */}
      <a
        href={downloadTarget}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#8B35F5] hover:text-[#D900E8] transition-colors underline decoration-dotted underline-offset-2"
        title={`Download from ${downloadTarget}`}
      >
        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
        <span>Direct Link: {getHostname(downloadTarget)}</span>
      </a>
    </div>
  );
};
