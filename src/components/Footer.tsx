import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0B0D14] text-gray-300 pt-12 pb-24 mt-16 border-t-2 border-[#D900E8]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Yellow glowing bordered main box - matching reference screenshot 1 */}
        <div className="rounded-2xl bg-[#12151E] border-2 border-[#FFB800] p-6 sm:p-10 text-center shadow-lg shadow-[#FFB800]/5">
          <h2 className="text-2xl sm:text-3xl font-black text-[#FFB800] tracking-wider uppercase">
            RUMMY728
          </h2>

          <p className="mt-3 text-xs sm:text-sm text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Download the latest Rummy & Diwa Game APK and enjoy exciting bonus offers, fast withdrawal, secure gameplay and smooth mobile gaming experience anytime.
          </p>

          {/* Golden outline pill buttons - matches screenshot 1 */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/privacy-policy"
              className="px-5 py-2 rounded-full text-xs font-bold text-[#FFB800] border border-[#FFB800] hover:bg-[#FFB800] hover:text-[#191D29] transition-all"
            >
              🔒 Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="px-5 py-2 rounded-full text-xs font-bold text-[#FFB800] border border-[#FFB800] hover:bg-[#FFB800] hover:text-[#191D29] transition-all"
            >
              📄 Terms & Conditions
            </Link>
            <Link
              to="/contact"
              className="px-5 py-2 rounded-full text-xs font-bold text-[#FFB800] border border-[#FFB800] hover:bg-[#FFB800] hover:text-[#191D29] transition-all"
            >
              📞 Contact Us
            </Link>
          </div>

          <p className="mt-6 text-[11px] text-gray-500 max-w-xl mx-auto leading-relaxed">
            Disclaimer: This website is created for informational and promotional purposes only. Users must be 18+ before using any gaming application. Please play responsibly.
          </p>

          <div className="mt-4 pt-4 border-t border-gray-800 text-xs text-gray-400">
            © {new Date().getFullYear()} RUMMY728 • All Rights Reserved
          </div>
        </div>

        {/* Disclaimer box below main box - matching screenshot 1 */}
        <div className="mt-6 rounded-xl bg-[#161A24] border border-gray-800 p-4 sm:p-5 text-xs text-gray-400 space-y-2 leading-relaxed">
          <div className="flex items-start gap-2 text-amber-400">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span className="font-bold text-gray-300">
              Disclaimer: <span className="text-gray-400 font-normal">RUMMY728.COM ek independent informational website hai jo gaming apps aur online gaming information share karti hai. Yeh website kisi bhi official gaming company, developer, ya Diwa Group se affiliated, endorsed, ya operated nahi hai.</span>
            </span>
          </div>
          <p className="pl-6 text-[11px] text-gray-400">
            Sabhi trademarks, logos aur brand names unke respective owners ki property hain aur sirf informational purpose ke liye mention kiye gaye hain.
          </p>
          <p className="pl-6 text-[11px] text-amber-500/90 font-semibold">
            18+ Users Only: Online gaming mein financial risk ho sakta hai. Kripya responsible gaming karein. RUMMY728.COM zimmedar nahi hoga.
          </p>
        </div>

      </div>
    </footer>
  );
};
