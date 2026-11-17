import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, Search, Gamepad2, Send, ChevronRight } from 'lucide-react';
import { siteConfig } from '../config/site';

interface HeaderProps {
  onSearchOpen?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onSearchOpen }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickSearch, setQuickSearch] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickSearch.trim()) {
      navigate(`/all-games?search=${encodeURIComponent(quickSearch.trim())}`);
      setQuickSearch('');
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#191D29] text-white border-b-2 border-[#D900E8] shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#8B35F5] to-[#D900E8] p-[2px] shadow-md group-hover:scale-105 transition-transform duration-200">
              <div className="w-full h-full bg-[#191D29] rounded-[10px] flex items-center justify-center border border-[#FFB800]/50">
                <Gamepad2 className="w-7 h-7 text-[#FFB800] group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black tracking-wider text-white">RUMMY</span>
                <span className="text-2xl font-black text-[#FFB800]">728</span>
              </div>
              <span className="text-[10px] font-bold text-[#D900E8] tracking-widest uppercase -mt-1">
                PREMIUM GAMING
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {siteConfig.navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'text-[#FFB800] bg-white/10 shadow-sm border-b-2 border-[#FFB800]'
                      : 'text-gray-200 hover:text-white hover:bg-white/5'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Search & Actions */}
          <div className="hidden md:flex items-center gap-3">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                placeholder="Search games..."
                value={quickSearch}
                onChange={(e) => setQuickSearch(e.target.value)}
                className="w-48 xl:w-60 bg-[#12151E] text-white text-sm rounded-full pl-10 pr-4 py-2 border border-gray-700 focus:border-[#D900E8] focus:ring-1 focus:ring-[#D900E8] outline-none transition-all placeholder:text-gray-400"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </form>

            <a
              href={siteConfig.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-[#8B35F5] to-[#D900E8] text-white shadow-md hover:brightness-110 hover:shadow-[#D900E8]/30 transition-all duration-200 active:scale-95"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Telegram</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => onSearchOpen ? onSearchOpen() : setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Open search"
              className="p-2 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="p-2 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-[#FFB800]" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#12151E] border-b border-gray-800 px-4 pt-4 pb-6 space-y-3 animate-in fade-in slide-in-from-top duration-200">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search all 26 games..."
              value={quickSearch}
              onChange={(e) => setQuickSearch(e.target.value)}
              className="w-full bg-[#191D29] text-white text-sm rounded-xl pl-10 pr-4 py-2.5 border border-gray-700 focus:border-[#D900E8] outline-none"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          </form>

          <div className="space-y-1 pt-2">
            {siteConfig.navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#FFB800] bg-white/10 font-bold border-l-4 border-[#FFB800]'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`
                }
              >
                <span>{link.label}</span>
                <ChevronRight className="w-4 h-4 text-gray-500" />
              </NavLink>
            ))}

            <div className="pt-2 border-t border-gray-800/80 my-1">
              <NavLink
                to="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-gray-400 hover:text-white"
              >
                <span>About Us</span>
                <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
              </NavLink>
              <NavLink
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-gray-400 hover:text-white"
              >
                <span>Contact Us</span>
                <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
              </NavLink>
            </div>
          </div>

          <div className="pt-3 border-t border-gray-800">
            <a
              href={siteConfig.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-bold uppercase tracking-wider bg-gradient-to-r from-[#8B35F5] to-[#D900E8] text-white shadow-lg"
            >
              <Send className="w-4 h-4" />
              <span>Join Official Telegram</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
