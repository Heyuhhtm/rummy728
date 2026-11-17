import React from 'react';
import { Link } from 'react-router-dom';
import { Download, Star } from 'lucide-react';
import type { Game } from '../types/game';

interface GameCardProps {
  game: Game;
}

export const GameCard: React.FC<GameCardProps> = ({ game }) => {
  const handleQuickDownload = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const link = document.createElement('a');
    link.href = game.localApkPath || `/downloads/${game.slug}.apk`;
    link.setAttribute('download', `${game.slug}.apk`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Link
      to={`/game/${game.slug}`}
      className="group relative flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 border-b-4 border-b-[#D900E8] hover:-translate-y-1.5 focus:outline-none"
    >
      {/* Top badges */}
      {game.isNew && (
        <div className="absolute top-0 left-0 z-10">
          <div className="bg-red-600 text-white text-[9px] font-extrabold uppercase px-3 py-0.5 rounded-br-lg shadow-sm tracking-wider">
            NEW
          </div>
        </div>
      )}

      {/* Game Image Area */}
      <div className="relative w-full aspect-square bg-[#0B0D14] overflow-hidden flex items-center justify-center p-2.5">
        <img
          src={game.image}
          alt={`${game.name} Icon`}
          loading="lazy"
          className="w-full h-full object-contain rounded-xl transition-transform duration-300 group-hover:scale-105"
        />

        {/* Hover Quick Download overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
          <button
            onClick={handleQuickDownload}
            title={`Download ${game.name} APK`}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-[#00C853] text-white shadow-lg hover:bg-[#00E676] active:scale-95 transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download APK</span>
          </button>
        </div>
      </div>

      {/* Card Content Area - Exactly matches reference screenshots */}
      <div className="p-3.5 flex flex-col flex-grow text-center">
        {/* Game Title */}
        <h3 className="text-xs sm:text-sm font-bold text-[#252A35] group-hover:text-[#8B35F5] transition-colors truncate">
          {game.name} APK {game.isNew ? 'Latest' : 'Download'}
        </h3>

        {/* Subtitle Category Line */}
        <p className="text-[11px] text-gray-400 truncate mt-0.5">
          {game.category}
        </p>

        {/* Subtitle Name Line */}
        <p className="text-[11px] text-gray-500 font-medium truncate">
          {game.name}
        </p>

        {/* 5 Golden Stars */}
        <div className="mt-1 flex items-center justify-center gap-0.5 text-[#FFB800]">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-3 h-3 fill-current" />
          ))}
        </div>
      </div>
    </Link>
  );
};
