import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Gamepad2, Search } from 'lucide-react';
import { gamesData } from '../data/games';

export const NotFound: React.FC = () => {
  const popularGames = gamesData.slice(0, 4);

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 text-center">
      <div className="bg-white rounded-3xl p-8 sm:p-14 border border-gray-200 border-b-8 border-b-[#D900E8] shadow-sm">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#8B35F5] to-[#D900E8] text-white mx-auto flex items-center justify-center shadow-lg shadow-[#D900E8]/20 mb-6">
          <Gamepad2 className="w-10 h-10" />
        </div>

        <span className="text-xs font-black uppercase tracking-widest text-[#D900E8]">
          Error 404
        </span>

        <h1 className="text-3xl sm:text-4xl font-black text-[#252A35] mt-1">
          Page or Game Not Found
        </h1>

        <p className="text-sm text-gray-500 mt-3 max-w-md mx-auto leading-relaxed">
          The page or game application you are looking for has moved, expired, or does not exist on RUMMY728.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider bg-[#191D29] text-white hover:bg-[#8B35F5] transition-all shadow-md active:scale-95"
          >
            <Home className="w-4 h-4" />
            <span>Go to Homepage</span>
          </Link>

          <Link
            to="/all-games"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider bg-white border border-gray-200 text-[#252A35] hover:bg-gray-50 transition-all shadow-sm active:scale-95"
          >
            <Search className="w-4 h-4 text-[#8B35F5]" />
            <span>Search All Games</span>
          </Link>
        </div>

        {/* Quick popular games jump */}
        <div className="mt-12 pt-8 border-t border-gray-100 text-left">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-3 text-center sm:text-left">
            Popular Games You Might Like:
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {popularGames.map((game) => (
              <Link
                key={game.id}
                to={`/game/${game.slug}`}
                className="p-2.5 rounded-xl bg-[#E8EAF0]/50 border border-gray-200 hover:border-[#D900E8] transition-all flex items-center gap-2"
              >
                <img
                  src={game.image}
                  alt={game.name}
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = '/images/logo/rummy728-logo.png';
                  }}
                  className="w-8 h-8 rounded-lg aspect-square object-contain"
                />
                <span className="text-xs font-bold text-[#252A35] truncate">{game.name}</span>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
