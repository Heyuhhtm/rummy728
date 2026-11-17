import React from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { ShieldCheck, Target, Users, Zap, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../config/site';

export const About: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb items={[{ label: 'About Us' }]} />

      <div className="mt-4 bg-white rounded-2xl p-6 sm:p-10 border border-gray-200 border-b-4 border-b-[#D900E8] shadow-sm space-y-8">
        <div>
          <span className="text-xs font-black uppercase tracking-widest text-[#D900E8]">
            About RUMMY728
          </span>
          <h1 className="text-3xl font-black text-[#252A35] mt-1">
            Premium Gaming Applications Discovery Portal
          </h1>
          <p className="text-sm text-gray-600 mt-3 leading-relaxed">
            Welcome to <strong>RUMMY728</strong>, an independent online catalog and discovery platform dedicated to providing gaming enthusiasts with transparent information, verified updates, and direct APK download channels for popular Android card and rummy titles.
          </p>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-gray-100">
          <div className="p-5 rounded-xl bg-[#E8EAF0]/50 border border-gray-200">
            <div className="w-10 h-10 rounded-lg bg-[#8B35F5] text-white flex items-center justify-center mb-3">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#252A35]">Verified Security</h3>
            <p className="text-xs text-gray-500 mt-2 leading-relaxed">
              We verify file integrity and never disguise intrusive third-party ads as download links. Safety and authenticity are our top priorities.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[#E8EAF0]/50 border border-gray-200">
            <div className="w-10 h-10 rounded-lg bg-[#D900E8] text-white flex items-center justify-center mb-3">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#252A35]">Fast Direct Access</h3>
            <p className="text-xs text-gray-500 mt-2 leading-relaxed">
              Skip cumbersome survey gates and endless redirects. Our platform provides high-speed direct downloads and verified developer mirrors.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[#E8EAF0]/50 border border-gray-200">
            <div className="w-10 h-10 rounded-lg bg-[#FFB800] text-[#191D29] flex items-center justify-center mb-3">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#252A35]">Player Community</h3>
            <p className="text-xs text-gray-500 mt-2 leading-relaxed">
              Connect with fellow card game fans through our active Telegram channel to receive early patch notes, bonuses, and community tips.
            </p>
          </div>
        </div>

        {/* Our Mission */}
        <div className="pt-4 border-t border-gray-100 space-y-4">
          <h2 className="text-xl font-bold text-[#252A35] flex items-center gap-2">
            <Target className="w-5 h-5 text-[#8B35F5]" />
            <span>Our Mission & Standards</span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            The Android gaming ecosystem has grown exponentially, but players frequently encounter misleading download portals, broken links, or modified packages. RUMMY728 was founded to build a clean, curated, and visually refined directory where gamers can find clear specifications, reliable versions, and honest information.
          </p>

          <div className="space-y-2 pt-2">
            {[
              'Honest reporting: We never fabricate download counts or fake ratings.',
              'No deceptive ads: Download buttons only initiate verified files or point to official channels.',
              'Rapid responsiveness: Broken links and user reports are audited and fixed promptly.',
              'Support for responsible gaming: We emphasize local legal compliance and 18+ age restrictions.',
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs text-gray-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Legal notice */}
        <div className="p-4 rounded-xl bg-[#191D29] text-gray-300 text-xs leading-relaxed">
          <strong className="text-[#FFB800]">Important Notice: </strong>
          {siteConfig.disclaimerText}
        </div>
      </div>
    </div>
  );
};

