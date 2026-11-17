import React from 'react';
import type { GameCategory } from '../types/game';
import { siteConfig } from '../config/site';
import { SlidersHorizontal } from 'lucide-react';

interface CategoryFilterProps {
  activeCategory: GameCategory;
  onSelectCategory: (category: GameCategory) => void;
  sortBy: 'latest' | 'alphabetical' | 'popular';
  onSelectSort: (sort: 'latest' | 'alphabetical' | 'popular') => void;
  totalCount: number;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  activeCategory,
  onSelectCategory,
  sortBy,
  onSelectSort,
  totalCount,
}) => {
  return (
    <div className="space-y-4 mb-6">
      {/* Category Pills & Sorting Bar */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        
        {/* Category Pills scrollable container */}
        <div className="flex items-center gap-2 overflow-x-auto w-full pb-2 scrollbar-none">
          {siteConfig.categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => onSelectCategory(category as GameCategory)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 shrink-0 ${
                  isActive
                    ? 'bg-[#191D29] text-[#FFB800] border-2 border-[#D900E8] shadow-md shadow-[#D900E8]/10'
                    : 'bg-white text-gray-600 hover:text-[#252A35] hover:bg-gray-50 border border-gray-200'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Sort & Count Controls */}
        <div className="flex items-center justify-between w-full lg:w-auto shrink-0 gap-3 text-xs">
          <span className="text-gray-500 font-medium">
            Showing <strong className="text-[#252A35] font-bold">{totalCount}</strong> games
          </span>

          <div className="flex items-center bg-white border border-gray-200 rounded-lg p-1 shadow-sm">
            <span className="text-gray-400 pl-2 pr-1 flex items-center gap-1">
              <SlidersHorizontal className="w-3.5 h-3.5" />
            </span>
            <select
              value={sortBy}
              aria-label="Sort games"
              onChange={(e) => onSelectSort(e.target.value as any)}
              className="bg-transparent text-gray-700 font-semibold py-1 pr-2 outline-none cursor-pointer text-xs"
            >
              <option value="latest">Sort: Latest</option>
              <option value="popular">Sort: Featured</option>
              <option value="alphabetical">Sort: Name (A-Z)</option>
            </select>
          </div>
        </div>

      </div>
    </div>
  );
};
