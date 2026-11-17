import React from 'react';
import { Link } from 'react-router-dom';
import { Gamepad2, Send, ShieldAlert, Mail, Heart } from 'lucide-react';
import { siteConfig } from '../config/site';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#12151E] text-gray-300 border-t-2 border-[#D900E8] mt-16">
      {/* Top branding bar */}
      <div className="bg-[#191D29] border-b border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#8B35F5] to-[#D900E8] p-[2px] shadow-md">
              <div className="w-full h-full bg-[#191D29] rounded-[10px] flex items-center justify-center border border-[#FFB800]/50">
                <Gamepad2 className="w-7 h-7 text-[#FFB800]" />
              </div>
            </div>
            <div>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black text-white tracking-wider">RUMMY</span>
                <span className="text-2xl font-black text-[#FFB800]">728</span>
              </div>
              <p className="text-xs text-gray-400">Discover & Download Premium Gaming Applications</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider hidden sm:inline">
              Join Community:
            </span>
            <a
              href={siteConfig.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-[#8B35F5] to-[#D900E8] text-white shadow-md hover:scale-105 transition-all"
            >
              <Send className="w-4 h-4" />
              <span>Join Telegram Now</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main footer navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Column 1: About */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-[#FFB800] uppercase tracking-wider border-l-2 border-[#D900E8] pl-2">
              About RUMMY728
            </h3>
            <p className="text-xs leading-relaxed text-gray-400">
              {siteConfig.description}
            </p>
            <div className="pt-2 text-xs text-gray-400 space-y-1">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#D900E8]" />
                <a href={`mailto:${siteConfig.contactEmail}`} className="hover:text-white transition-colors">
                  {siteConfig.contactEmail}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Portal Status: Active 24/7</span>
              </div>
            </div>
          </div>

          {/* Column 2: Game Categories */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-[#FFB800] uppercase tracking-wider border-l-2 border-[#D900E8] pl-2">
              Game Categories
            </h3>
            <ul className="space-y-2 text-xs">
              {siteConfig.footerLinks.explore.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="hover:text-[#FFB800] hover:translate-x-1 inline-flex items-center gap-1 transition-all"
                  >
                    <span className="text-[#D900E8]">›</span> {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-[#FFB800] uppercase tracking-wider border-l-2 border-[#D900E8] pl-2">
              Company & Support
            </h3>
            <ul className="space-y-2 text-xs">
              {siteConfig.footerLinks.company.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="hover:text-[#FFB800] hover:translate-x-1 inline-flex items-center gap-1 transition-all"
                  >
                    <span className="text-[#D900E8]">›</span> {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Legal & Compliance */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-[#FFB800] uppercase tracking-wider border-l-2 border-[#D900E8] pl-2">
              Legal & Policy
            </h3>
            <ul className="space-y-2 text-xs">
              {siteConfig.footerLinks.legal.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="hover:text-[#FFB800] hover:translate-x-1 inline-flex items-center gap-1 transition-all"
                  >
                    <span className="text-[#D900E8]">›</span> {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="p-3 rounded-lg bg-[#191D29] border border-amber-500/30 flex items-start gap-2.5">
              <ShieldAlert className="w-5 h-5 text-[#FFB800] shrink-0 mt-0.5" />
              <p className="text-[11px] text-gray-300 leading-tight">
                <strong>Age 18+ Only:</strong> Online skill-based card gaming involves financial risk. Play responsibly.
              </p>
            </div>
          </div>

        </div>

        {/* Disclaimer box */}
        <div className="mt-12 pt-8 border-t border-gray-800 text-center">
          <p className="text-[11px] text-gray-500 max-w-4xl mx-auto leading-relaxed">
            <strong className="text-gray-400">Disclaimer: </strong>
            {siteConfig.disclaimerText}
          </p>
        </div>

        {/* Bottom copyright line */}
        <div className="mt-8 pt-6 border-t border-gray-800/60 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <div>
            © {new Date().getFullYear()} RUMMY728. All Rights Reserved.
          </div>
          <div className="flex items-center gap-1 text-[11px]">
            <span>Designed with</span>
            <Heart className="w-3 h-3 text-[#D900E8] fill-current" />
            <span>for gaming enthusiasts</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
