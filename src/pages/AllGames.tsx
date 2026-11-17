import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { gamesData } from '../data/games';
import type { GameCategory } from '../types/game';
import { GameGrid } from '../components/GameGrid';
import { CategoryFilter } from '../components/CategoryFilter';
import { SearchBar } from '../components/SearchBar';
import { Breadcrumb } from '../components/Breadcrumb';

export const AllGames: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchParamQuery = searchParams.get('search') || '';
  const searchParamCat = searchParams.get('category') || 'All Games';

  const [searchQuery, setSearchQuery] = useState(searchParamQuery);
  const [selectedCategory, setSelectedCategory] = useState<GameCategory>(searchParamCat as GameCategory);
  const [sortBy, setSortBy] = useState<'latest' | 'alphabetical' | 'popular'>('latest');

  // Synchronize with URL search params
  useEffect(() => {
    if (searchParamQuery !== searchQuery) {
      setSearchQuery(searchParamQuery);
    }
  }, [searchParamQuery]);

  useEffect(() => {
    if (searchParamCat && searchParamCat !== selectedCategory) {
      setSelectedCategory(searchParamCat as GameCategory);
    }
  }, [searchParamCat]);

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    const newParams = new URLSearchParams(searchParams);
    if (query) {
      newParams.set('search', query);
    } else {
      newParams.delete('search');
    }
    setSearchParams(newParams, { replace: true });
  };

  const handleCategoryChange = (category: GameCategory) => {
    setSelectedCategory(category);
    const newParams = new URLSearchParams(searchParams);
    if (category !== 'All Games') {
      newParams.set('category', category);
    } else {
      newParams.delete('category');
    }
    setSearchParams(newParams, { replace: true });
  };

  const filteredGames = useMemo(() => {
    return gamesData.filter((game) => {
      if (!game.published) return false;

      // Category filter
      if (selectedCategory === 'Latest Games') {
        if (!game.isNew && game.category !== 'Latest Games') return false;
      } else if (selectedCategory !== 'All Games' && game.category !== selectedCategory) {
        return false;
      }

      // Search query filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = game.name.toLowerCase().includes(query);
        const matchesDesc = game.description.toLowerCase().includes(query);
        const matchesCategory = game.category.toLowerCase().includes(query);
        const matchesTag = game.tags?.some((t) => t.toLowerCase().includes(query));
        return matchesName || matchesDesc || matchesCategory || matchesTag;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'alphabetical') {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === 'popular') {
        return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
      }
      return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
    });
  }, [searchQuery, selectedCategory, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <Breadcrumb items={[{ label: 'All Games' }]} />

      <div className="mt-4 mb-6">
        <h1 className="text-2xl sm:text-3xl font-black text-[#252A35] uppercase tracking-tight">
          All Gaming Applications
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 mt-1">
          Explore our complete discovery database of {gamesData.length} verified Android gaming applications.
        </p>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <SearchBar
          value={searchQuery}
          onChange={handleSearchChange}
          placeholder="Search by game name, keywords, or features..."
        />
      </div>

      {/* Category and Sort Bar */}
      <CategoryFilter
        activeCategory={selectedCategory}
        onSelectCategory={handleCategoryChange}
        sortBy={sortBy}
        onSelectSort={setSortBy}
        totalCount={filteredGames.length}
      />

      {/* Grid */}
      <GameGrid
        games={filteredGames}
        initialCount={24}
        showLoadMore={true}
        onResetFilters={() => {
          setSearchQuery('');
          setSelectedCategory('All Games');
          setSearchParams({});
        }}
      />
    </div>
  );
};
