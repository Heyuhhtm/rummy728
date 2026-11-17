import React, { useState, useMemo } from 'react';
import { Search, Send, MessageCircle } from 'lucide-react';
import { gamesData } from '../data/games';
import { GameGrid } from '../components/GameGrid';
import { siteConfig } from '../config/site';

export const Home: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredGames = useMemo(() => {
    return gamesData.filter((game) => {
      if (!game.published) return false;
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = game.name.toLowerCase().includes(query);
        const matchesDesc = game.description.toLowerCase().includes(query);
        const matchesCategory = game.category.toLowerCase().includes(query);
        return matchesName || matchesDesc || matchesCategory;
      }
      return true;
    });
  }, [searchQuery]);

  const latestGames = useMemo(() => {
    return gamesData.filter((g) => g.published && (g.isNew || g.isFeatured)).slice(0, 4);
  }, []);

  return (
    <div>
      {/* Homepage Hero Section - Exactly matches reference screenshot 8 */}
      <section className="relative bg-[#0F1420] text-white overflow-hidden border-b-2 border-[#D900E8]">
        {/* Ambient Dark Casino Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/80 z-10 pointer-events-none"></div>
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, #201335 0%, #0A0D14 100%)`
          }}
        ></div>

        <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 text-center">
          
          {/* Main Title - matches screenshot 8 */}
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-white tracking-wide uppercase">
            ALL DIWA GAMES
          </h1>

          {/* Subtitle - matches screenshot 8 */}
          <p className="mt-2 text-xs sm:text-sm text-gray-300 max-w-2xl mx-auto font-medium">
            Download Diwa All Games, New Diwa Games & All Diwa Rummy App, All Diwa Game
          </p>

          {/* Search Bar - Exactly matches screenshot 8 */}
          <div className="mt-6 max-w-xl mx-auto">
            <div className="relative flex items-center bg-white rounded-full p-1 shadow-2xl">
              <input
                type="text"
                placeholder="Search Games & Apps"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs sm:text-sm text-gray-800 px-4 py-2.5 outline-none placeholder:text-gray-400 font-medium"
              />
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('all-diwa-games');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                aria-label="Search"
                className="w-10 h-10 rounded-full bg-[#D900E8] text-white flex items-center justify-center shrink-0 hover:brightness-110 shadow-md active:scale-95 transition-all"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Social Icons row - matches screenshot 8 */}
          <div className="mt-5 flex items-center justify-center gap-2">
            <a
              href="https://whatsapp.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-8 h-8 rounded-full bg-cyan-700/60 hover:bg-cyan-600 text-white flex items-center justify-center transition-colors text-xs"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <a
              href={siteConfig.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              className="w-8 h-8 rounded-full bg-cyan-700/60 hover:bg-cyan-600 text-white flex items-center justify-center transition-colors text-xs"
            >
              <Send className="w-4 h-4" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="w-8 h-8 rounded-full bg-cyan-700/60 hover:bg-cyan-600 text-white flex items-center justify-center transition-colors text-xs font-bold"
            >
              ▶
            </a>
          </div>

        </div>
      </section>

      {/* LATEST GAMING APPS SECTION - Exactly matches screenshot 8 */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="mb-4">
          <h2 className="text-sm sm:text-base font-black text-[#252A35] uppercase tracking-wider">
            LATEST GAMING APPS
          </h2>
        </div>

        <GameGrid games={latestGames} initialCount={4} showLoadMore={false} />
      </section>

      {/* ALL DIWA GAMES SECTION - Exactly matches screenshot 5 */}
      <section id="all-diwa-games" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-4">
          <h2 className="text-sm sm:text-base font-black text-[#252A35] uppercase tracking-wider">
            ALL DIWA GAMES
          </h2>
        </div>

        <GameGrid games={filteredGames} initialCount={26} showLoadMore={false} />
      </section>
    </div>
  );
};
