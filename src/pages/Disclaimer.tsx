import React from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { ShieldAlert } from 'lucide-react';
import { siteConfig } from '../config/site';

export const Disclaimer: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb items={[{ label: 'Disclaimer' }]} />

      <div className="mt-4 bg-white rounded-2xl p-6 sm:p-10 border border-gray-200 border-b-4 border-b-[#FFB800] shadow-sm space-y-6 text-[#252A35]">
        <div>
          <span className="text-xs font-black uppercase tracking-widest text-[#FFB800]">
            Legal Notice
          </span>
          <h1 className="text-2xl sm:text-3xl font-black mt-1">
            Informational Disclaimer
          </h1>
          <p className="text-xs text-gray-400 mt-1">Important notices for all visitors</p>
        </div>

        {/* Highlight Alert Box */}
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3">
          <ShieldAlert className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs text-amber-900 leading-relaxed">
            <strong className="block text-sm font-bold mb-1">Financial Risk & 18+ Advisory:</strong>
            Online rummy and card games may involve elements of financial risk and may be habit-forming. Please play responsibly and within your financial limits. Access to real-money gaming formats is strictly forbidden for minors under 18 years of age.
          </div>
        </div>

        <div className="text-xs sm:text-sm text-gray-600 space-y-4 leading-relaxed">
          <h2 className="text-base font-bold text-[#252A35] pt-2">1. Non-Affiliation Statement</h2>
          <p>
            {siteConfig.disclaimerText}
          </p>
          <p>
            RUMMY728 is an independent discovery website and is not officially affiliated, associated, authorized, endorsed by, or in any way officially connected with the creators or publishers of Diwa Rich, Good Slots, JaiHo 91, or any other third-party gaming entity mentioned on this website.
          </p>

          <h2 className="text-base font-bold text-[#252A35] pt-2">2. Accuracy of Information</h2>
          <p>
            While we strive to ensure that all application specifications (including file sizes, minimum OS versions, and package details) are accurate at the time of publication, game developers update their software frequently. We do not guarantee the completeness or absolute timeliness of the data presented.
          </p>

          <h2 className="text-base font-bold text-[#252A35] pt-2">3. Sideloading Android APKs</h2>
          <p>
            Downloading APK files directly requires enabling "Install Unknown Apps" in your device's security preferences. Users perform sideloading at their own discretion. RUMMY728 makes every effort to ensure the integrity of files indexed on this site, but assumes no liability for operating system incompatibilities, device performance, or data usage.
          </p>

          <h2 className="text-base font-bold text-[#252A35] pt-2">4. Geographical & Jurisdictional Compliance</h2>
          <p>
            Skill gaming laws vary by country, state, and region. In certain jurisdictions, online rummy or card games with monetary stakes are prohibited by local legislation. It is your personal duty to verify the legality of playing such games in your jurisdiction before downloading or depositing funds into any third-party app.
          </p>
        </div>
      </div>
    </div>
  );
};
