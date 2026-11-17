import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, Search, Gamepad2 } from 'lucide-react';
import { siteConfig } from '../config/site';

export const Header: React.FC = () => {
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

  const navItems = [
    { label: 'ALL DIWA GAMES', path: '/' },
    { label: 'RUMMY GAMES', path: '/category/rummy-games' },
    { label: 'COLOUR PREDICTION', path: '/category/other-games' },
    { label: 'Contact Us', path: '/contact' },
    { label: 'Terms And Conditions', path: '/terms' },
    { label: 'Privacy Policy', path: '/privacy-policy' },
    { label: 'Disclaimer', path: '/disclaimer' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#161A24] text-white border-b-2 border-[#D900E8] shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8B35F5] to-[#D900E8] p-[2px] shadow-sm">
              <div className="w-full h-full bg-[#161A24] rounded-[9px] flex items-center justify-center border border-[#FFB800]/50">
                <Gamepad2 className="w-6 h-6 text-[#FFB800]" />
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-baseline gap-1">
                <span className="text-xl sm:text-2xl font-black tracking-wider text-white">RUMMY</span>
                <span className="text-xl sm:text-2xl font-black text-[#FFB800]">728</span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation Links - matches screenshot 8 */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-xs font-bold uppercase tracking-wider">
            {navItems.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded-full transition-all duration-200 ${
                    isActive
                      ? 'bg-[#D900E8] text-white shadow-md'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Mobile menu trigger */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="p-2 text-gray-300 hover:text-white rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-[#FFB800]" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#12151E] border-b border-gray-800 px-4 pt-3 pb-6 space-y-3">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search Games & Apps..."
              value={quickSearch}
              onChange={(e) => setQuickSearch(e.target.value)}
              className="w-full bg-[#191D29] text-white text-xs rounded-xl pl-9 pr-4 py-2.5 border border-gray-700 outline-none"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </form>

          <div className="space-y-1 pt-1">
            {navItems.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider ${
                    isActive ? 'bg-[#D900E8] text-white' : 'text-gray-300 hover:bg-white/5'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="pt-2">
            <a
              href={siteConfig.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-[#8B35F5] to-[#D900E8] text-white"
            >
              Join Official Telegram
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
