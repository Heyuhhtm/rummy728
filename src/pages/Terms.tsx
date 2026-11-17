import React from 'react';
import { Breadcrumb } from '../components/Breadcrumb';

export const Terms: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb items={[{ label: 'Terms and Conditions' }]} />

      <div className="mt-4 bg-white rounded-2xl p-6 sm:p-10 border border-gray-200 border-b-4 border-b-[#8B35F5] shadow-sm space-y-6 text-[#252A35]">
        <div>
          <span className="text-xs font-black uppercase tracking-widest text-[#8B35F5]">
            Legal Agreement
          </span>
          <h1 className="text-2xl sm:text-3xl font-black mt-1">
            Terms and Conditions
          </h1>
          <p className="text-xs text-gray-400 mt-1">Effective Date: November 2026</p>
        </div>

        <div className="text-xs sm:text-sm text-gray-600 space-y-4 leading-relaxed">
          <p>
            Welcome to <strong>RUMMY728</strong>. By accessing or using this website, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please discontinue use of this site immediately.
          </p>

          <h2 className="text-base font-bold text-[#252A35] pt-2">1. Use of the Discovery Directory</h2>
          <p>
            RUMMY728 operates strictly as an informational and discovery directory for Android gaming applications. We do not provide financial gambling services, do not process real-money deposits or withdrawals, and do not act as an online casino operator.
          </p>

          <h2 className="text-base font-bold text-[#252A35] pt-2">2. Age and Legal Eligibility (18+)</h2>
          <p>
            You must be at least 18 years of age (or the legal age of majority in your jurisdiction) to access this website. It is your sole responsibility to ensure that downloading and playing skill-based card or rummy applications complies with the applicable laws of your state, province, or country.
          </p>

          <h2 className="text-base font-bold text-[#252A35] pt-2">3. Intellectual Property Rights</h2>
          <p>
            All game titles, trademarks, logos, and registered trade names displayed on this website belong to their respective creators and publishers. RUMMY728 does not claim ownership of third-party assets and presents them solely for indexing, review, and informational purposes under fair reference principles.
          </p>

          <h2 className="text-base font-bold text-[#252A35] pt-2">4. Disclaimers of Warranties</h2>
          <p>
            The content, download packages, and links provided on RUMMY728 are provided on an "as is" and "as available" basis without warranties of any kind. While we make every reasonable effort to audit files for integrity, we do not warrant that external downloads will be uninterrupted, error-free, or compatible with all Android devices.
          </p>

          <h2 className="text-base font-bold text-[#252A35] pt-2">5. Limitation of Liability</h2>
          <p>
            In no event shall RUMMY728, its creators, or administrators be liable for any direct, indirect, incidental, or consequential damages resulting from your use of this site or any third-party gaming applications downloaded through links published on this portal.
          </p>

          <h2 className="text-base font-bold text-[#252A35] pt-2">6. Modifications to Terms</h2>
          <p>
            We reserve the right to revise these Terms and Conditions at any time. Continued use of the website following changes constitutes your acceptance of the updated terms.
          </p>
        </div>
      </div>
    </div>
  );
};

