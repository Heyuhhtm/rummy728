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

  const downloadPath = game.localApkPath || `/downloads/${game.slug}.apk`;
  const isLarge = size === 'large';

  const handleDownload = () => {
    setDownloading(true);

    // Create a temporary link element to ensure the download starts reliably
    const link = document.createElement('a');
    link.href = downloadPath;
    link.setAttribute('download', `${game.slug}.apk`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => {
      setDownloading(false);
    }, 2500);
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      title={`Download ${game.name} APK`}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-bold uppercase tracking-wider text-white bg-[#00C853] hover:bg-[#00E676] shadow-md hover:shadow-emerald-500/30 transition-all duration-200 active:scale-95 cursor-pointer ${
        isLarge ? 'w-full py-3.5 px-6 text-sm sm:text-base' : 'py-2 px-3 text-xs'
      } ${className}`}
    >
      {downloading ? (
        <>
          <CheckCircle2 className={isLarge ? 'w-5 h-5 text-white animate-bounce' : 'w-4 h-4 text-white animate-bounce'} />
          <span>Starting Download...</span>
        </>
      ) : (
        <>
          <Download className={isLarge ? 'w-5 h-5' : 'w-4 h-4'} />
          <span>
            DOWNLOAD APK {showSize && game.appSize ? `(${game.appSize})` : ''}
          </span>
        </>
      )}
    </button>
  );
};
