import React, { useState } from 'react';
import { Download, CheckCircle2 } from 'lucide-react';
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
  const downloadPath = game.localApkPath || `/downloads/${game.slug}.apk`;

  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDownloading(true);

    const link = document.createElement('a');
    link.href = downloadPath;
    link.setAttribute('download', `${game.slug}.apk`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => {
      setDownloading(false);
    }, 2000);
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#D900E8] to-[#8B35F5] hover:opacity-95 shadow-lg shadow-[#D900E8]/20 transition-all duration-200 active:scale-95 cursor-pointer ${
        isLarge ? 'w-full py-4 px-6 text-base' : 'py-2.5 px-4 text-xs'
      } ${className}`}
    >
      {downloading ? (
        <>
          <CheckCircle2 className={isLarge ? 'w-5 h-5 animate-bounce' : 'w-4 h-4 animate-bounce'} />
          <span>Starting Download...</span>
        </>
      ) : (
        <>
          <Download className={isLarge ? 'w-5 h-5' : 'w-4 h-4'} />
          <span>Download APK {showSize && game.appSize ? `(${game.appSize})` : ''}</span>
        </>
      )}
    </button>
  );
};
