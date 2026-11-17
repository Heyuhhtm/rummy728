import React, { useState } from 'react';
import type { Game } from '../types/game';
import { GameCard } from './GameCard';
import { Gamepad2, RotateCcw } from 'lucide-react';

interface GameGridProps {
  games: Game[];
  initialCount?: number;
  showLoadMore?: boolean;
  onResetFilters?: () => void;
}

export const GameGrid: React.FC<GameGridProps> = ({
  games,
  initialCount = 12,
  showLoadMore = true,
  onResetFilters,
}) => {
  const [visibleCount, setVisibleCount] = useState(initialCount);

  const displayedGames = showLoadMore ? games.slice(0, visibleCount) : games;
  const hasMore = showLoadMore && visibleCount < games.length;

  const handleLoadMore = () => {
    setVisibleCount((prev) => Math.min(prev + 8, games.length));
  };

  if (games.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-12 text-center border border-gray-200 border-b-4 border-b-[#D900E8] shadow-sm my-8">
        <div className="w-16 h-16 rounded-full bg-[#E8EAF0] mx-auto flex items-center justify-center text-gray-400 mb-4">
          <Gamepad2 className="w-8 h-8 text-[#8B35F5]" />
        </div>
        <h3 className="text-xl font-bold text-[#252A35]">No Games Found</h3>
        <p className="text-sm text-gray-500 mt-2 max-w-md mx-auto">
          We could not find any gaming applications matching your current search or category filter.
        </p>
        {onResetFilters && (
          <button
            onClick={onResetFilters}
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#191D29] text-white hover:bg-[#8B35F5] transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset All Filters</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* 4 columns on desktop, 3 on laptop, 2 on tablet/mobile */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
        {displayedGames.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>

      {/* Load More Button */}
      {hasMore && (
        <div className="text-center pt-4">
          <button
            onClick={handleLoadMore}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-bold uppercase tracking-wider bg-[#191D29] hover:bg-gradient-to-r hover:from-[#8B35F5] hover:to-[#D900E8] text-white shadow-md hover:shadow-lg transition-all duration-300 active:scale-95 border border-[#8B35F5]/30"
          >
            <span>Load More Games</span>
            <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">
              {games.length - visibleCount} remaining
            </span>
          </button>
        </div>
      )}
    </div>
  );
};
