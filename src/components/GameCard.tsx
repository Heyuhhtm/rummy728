import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Download, ArrowRight } from 'lucide-react';
import type { Game } from '../types/game';

interface GameCardProps {
  game: Game;
}

export const GameCard: React.FC<GameCardProps> = ({ game }) => {
  return (
    <Link
      to={`/game/${game.slug}`}
      className="group relative flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 border-b-4 border-b-[#D900E8] hover:-translate-y-1.5 focus:outline-none focus:ring-2 focus:ring-[#8B35F5]"
    >
      {/* Badges container */}
      <div className="absolute top-2.5 left-2.5 right-2.5 z-10 flex items-center justify-between pointer-events-none">
        {game.isNew ? (
          <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-gradient-to-r from-[#D900E8] to-[#8B35F5] text-white shadow-sm">
            <Sparkles className="w-2.5 h-2.5 fill-current" />
            NEW
          </span>
        ) : <span />}

        {game.version && (
          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#191D29]/80 text-[#FFB800] backdrop-blur-sm">
            {game.version.split(' ')[0]}
          </span>
        )}
      </div>

      {/* Game Square Image Area */}
      <div className="relative w-full aspect-square overflow-hidden flex items-center justify-center p-2.5 sm:p-3">
        <img
          src={game.image}
          alt={`${game.name} Logo`}
          loading="lazy"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = '/images/logo/rummy728-logo.png';
          }}
          className="w-full h-full object-contain aspect-square rounded-2xl transition-transform duration-300 group-hover:scale-105"
        />
        
        {/* Subtle overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#D900E8] text-white shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            <Download className="w-3.5 h-3.5" />
            View Game
          </span>
        </div>
      </div>

      {/* Card Content Area */}
      <div className="p-4 flex flex-col flex-grow text-center">
        {/* Category Label */}
        <div className="mb-1.5">
          <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#8B35F5] bg-[#8B35F5]/10 px-2.5 py-0.5 rounded-full">
            {game.category}
          </span>
        </div>

        {/* Game Title */}
        <h3 className="text-base font-extrabold text-[#252A35] group-hover:text-[#8B35F5] transition-colors line-clamp-1">
          {game.name}
        </h3>

        {/* Short Description */}
        <p className="mt-1 text-xs text-gray-500 line-clamp-2 leading-relaxed flex-grow">
          {game.description}
        </p>

        {/* Bottom micro-bar */}
        <div className="mt-3 pt-2.5 border-t border-gray-100 flex items-center justify-between text-[11px] font-semibold text-gray-400">
          <span className="truncate">{game.appSize || 'Free APK'}</span>
          <span className="flex items-center gap-0.5 text-[#D900E8] font-bold group-hover:translate-x-1 transition-transform">
            <span>Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
};
