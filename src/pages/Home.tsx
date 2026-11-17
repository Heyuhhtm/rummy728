import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Sparkles, ShieldCheck, Zap, DownloadCloud, Trophy, ArrowRight, Flame } from 'lucide-react';
import { gamesData } from '../data/games';
import type { GameCategory } from '../types/game';
import { GameGrid } from '../components/GameGrid';
import { CategoryFilter } from '../components/CategoryFilter';

export const Home: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<GameCategory>('All Games');
  const [sortBy, setSortBy] = useState<'latest' | 'alphabetical' | 'popular'>('latest');

  // Filter and sort games
  const filteredGames = useMemo(() => {
    return gamesData.filter((game) => {
      if (!game.published) return false;

      // Category matching
      if (selectedCategory === 'Latest Games') {
        if (!game.isNew && game.category !== 'Latest Games') return false;
      } else if (selectedCategory !== 'All Games' && game.category !== selectedCategory) {
        return false;
      }

      // Search matching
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
      // default: latest
      return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
    });
  }, [searchQuery, selectedCategory, sortBy]);

  const featuredGames = useMemo(() => {
    return gamesData.filter((g) => g.published && g.isFeatured).slice(0, 4);
  }, []);

  return (
    <div>
      {/* Homepage Hero Section */}
      <section className="relative bg-[#191D29] text-white overflow-hidden border-b-2 border-[#D900E8]">
        {/* Ambient Gradient Glows */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#8B35F5]/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#D900E8]/15 rounded-full blur-3xl pointer-events-none"></div>
        
        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#FFB800 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
          }}
        ></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 text-center">
          
          {/* Top pill badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#FFB800] text-xs font-bold tracking-widest uppercase mb-6 shadow-sm backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-[#D900E8]" />
            <span>DISCOVER {gamesData.length} VERIFIED GAMING APPS</span>
          </div>

          {/* Main Hero Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white max-w-4xl mx-auto leading-tight">
            RUMMY<span className="text-[#FFB800]">728</span>
          </h1>

          {/* Hero Subtitle */}
          <p className="mt-4 text-base sm:text-xl text-gray-300 max-w-2xl mx-auto font-medium">
            Explore the Latest Gaming Applications, verified APK releases, and active player communities.
          </p>

          {/* Hero Search Box */}
          <div className="mt-8 max-w-2xl mx-auto">
            <div className="relative flex items-center shadow-2xl rounded-full bg-white p-1.5 border-2 border-[#D900E8]/80">
              <div className="pl-4 text-gray-400">
                <Search className="w-5 h-5 text-[#8B35F5]" />
              </div>
              <input
                type="text"
                placeholder="Search by game name (e.g. Diwa Rich, Good Slots, JaiHo 91)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-sm sm:text-base text-[#252A35] px-3 py-2.5 outline-none placeholder:text-gray-400 font-medium"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="px-3 text-xs text-gray-400 hover:text-gray-600 font-bold"
                >
                  CLEAR
                </button>
              )}
              <button
                onClick={() => {
                  const el = document.getElementById('all-games');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider bg-gradient-to-r from-[#8B35F5] to-[#D900E8] text-white hover:brightness-110 shrink-0 transition-all shadow-md active:scale-95"
              >
                Search
              </button>
            </div>

            {/* Quick search hints */}
            <div className="mt-3 flex items-center justify-center gap-2 flex-wrap text-xs text-gray-400">
              <span className="font-semibold text-gray-300">Popular:</span>
              {['Diwa Rich', 'JaiHo 91', 'Good Slots', 'Diwa Rummy'].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSearchQuery(tag)}
                  className="text-gray-300 hover:text-[#FFB800] underline underline-offset-2 transition-colors cursor-pointer"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Value Badges */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-6 border-t border-gray-800 text-left">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
              <ShieldCheck className="w-7 h-7 text-[#00E676] shrink-0" />
              <div>
                <div className="text-xs font-bold text-white uppercase">Verified Files</div>
                <div className="text-[11px] text-gray-400">Zero Malware Guarantee</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
              <Zap className="w-7 h-7 text-[#FFB800] shrink-0" />
              <div>
                <div className="text-xs font-bold text-white uppercase">Fast Downloads</div>
                <div className="text-[11px] text-gray-400">High-speed Mirrors</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
              <DownloadCloud className="w-7 h-7 text-[#D900E8] shrink-0" />
              <div>
                <div className="text-xs font-bold text-white uppercase">26+ Apps</div>
                <div className="text-[11px] text-gray-400">Complete Diwa Catalog</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
              <Trophy className="w-7 h-7 text-[#8B35F5] shrink-0" />
              <div>
                <div className="text-xs font-bold text-white uppercase">Community</div>
                <div className="text-[11px] text-gray-400">Active Telegram Support</div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Featured Games Carousel / Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-[#D900E8] text-white">
              <Flame className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-lg font-black text-[#252A35] uppercase tracking-wide">
                Trending Highlights
              </h2>
              <p className="text-xs text-gray-500">Most sought-after applications this week</p>
            </div>
          </div>
          <Link
            to="/category/latest-games"
            className="text-xs font-bold text-[#8B35F5] hover:text-[#D900E8] flex items-center gap-1 group"
          >
            <span>View All Latest</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {featuredGames.map((game) => (
            <Link
              key={game.id}
              to={`/game/${game.slug}`}
              className="bg-white rounded-xl p-3 border border-gray-200 border-b-2 border-b-[#D900E8] hover:shadow-md transition-all flex items-center gap-3 group"
            >
              <img
                src={game.image}
                alt={game.name}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = '/images/logo/rummy728-logo.png';
                }}
                className="w-12 h-12 rounded-lg aspect-square object-contain group-hover:scale-105 transition-transform"
              />
              <div className="min-w-0 flex-1">
                <span className="text-[10px] font-bold text-[#8B35F5] uppercase block truncate">
                  {game.category}
                </span>
                <h3 className="text-xs font-extrabold text-[#252A35] truncate group-hover:text-[#D900E8]">
                  {game.name}
                </h3>
                <span className="text-[10px] text-gray-400 block truncate">
                  {game.appSize}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ALL GAMES SECTION — MOST IMPORTANT */}
      <section id="all-games" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-gray-200 pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-black tracking-widest uppercase text-[#D900E8]">
              <span>RUMMY728 CATALOG</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#252A35] tracking-tight uppercase">
              ALL GAMES
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Select any game card below to view detailed specifications, features, and verified download links.
            </p>
          </div>

          {searchQuery && (
            <div className="text-xs bg-white px-3 py-1.5 rounded-full border border-gray-200 text-gray-600 flex items-center gap-2">
              <span>Filtering for: <strong>"{searchQuery}"</strong></span>
              <button
                onClick={() => setSearchQuery('')}
                className="text-[#D900E8] font-bold hover:underline"
              >
                Clear
              </button>
            </div>
          )}
        </div>

        {/* Category Filters & Sort Controls */}
        <CategoryFilter
          activeCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          sortBy={sortBy}
          onSelectSort={setSortBy}
          totalCount={filteredGames.length}
        />

        {/* Game Grid with 4 cards per row desktop */}
        <GameGrid
          games={filteredGames}
          initialCount={16}
          showLoadMore={true}
          onResetFilters={() => {
            setSearchQuery('');
            setSelectedCategory('All Games');
          }}
        />
      </section>

      {/* Informative Gaming Guide Section */}
      <section className="bg-white border-t border-b border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-xl sm:text-2xl font-black text-[#252A35]">
              How to Install Gaming Applications on Android
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-2 leading-relaxed">
              Android APK files allow you to enjoy games directly on your device. Follow these three standard steps to get started safely.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-[#E8EAF0]/60 border border-gray-200 border-l-4 border-l-[#8B35F5]">
              <div className="w-8 h-8 rounded-full bg-[#8B35F5] text-white flex items-center justify-center font-bold text-sm mb-3">
                1
              </div>
              <h3 className="text-sm font-bold text-[#252A35]">Find & Download</h3>
              <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
                Choose your desired game card from the catalog above and click <strong>Download APK</strong> to start the download.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#E8EAF0]/60 border border-gray-200 border-l-4 border-l-[#D900E8]">
              <div className="w-8 h-8 rounded-full bg-[#D900E8] text-white flex items-center justify-center font-bold text-sm mb-3">
                2
              </div>
              <h3 className="text-sm font-bold text-[#252A35]">Allow Unknown Sources</h3>
              <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
                When prompted by your browser or Android settings, toggle <strong>Allow installation from this source</strong> to proceed.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#E8EAF0]/60 border border-gray-200 border-l-4 border-l-[#FFB800]">
              <div className="w-8 h-8 rounded-full bg-[#FFB800] text-[#191D29] flex items-center justify-center font-bold text-sm mb-3">
                3
              </div>
              <h3 className="text-sm font-bold text-[#252A35]">Install & Enjoy</h3>
              <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
                Open the downloaded APK from your notifications or file manager, tap <strong>Install</strong>, and launch the application.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
