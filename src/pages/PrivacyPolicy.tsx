import React from 'react';
import { Breadcrumb } from '../components/Breadcrumb';

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb items={[{ label: 'Privacy Policy' }]} />

      <div className="mt-4 bg-white rounded-2xl p-6 sm:p-10 border border-gray-200 border-b-4 border-b-[#D900E8] shadow-sm space-y-6 text-[#252A35]">
        <div>
          <span className="text-xs font-black uppercase tracking-widest text-[#D900E8]">
            Legal Information
          </span>
          <h1 className="text-2xl sm:text-3xl font-black mt-1">
            Privacy Policy
          </h1>
          <p className="text-xs text-gray-400 mt-1">Last Updated: November 2026</p>
        </div>

        <div className="text-xs sm:text-sm text-gray-600 space-y-4 leading-relaxed">
          <p>
            At <strong>RUMMY728</strong>, accessible from rummy728.com, one of our top priorities is the privacy of our visitors. This Privacy Policy document outlines the types of information collected and recorded by RUMMY728 and how we use it.
          </p>

          <h2 className="text-base font-bold text-[#252A35] pt-2">1. Information We Collect</h2>
          <p>
            RUMMY728 is a static discovery portal. We do not require visitors to register an account, enter personal financial credentials, or link payment methods to browse our game listings or read game specifications.
          </p>
          <p>
            When you contact us directly via email or our contact form, we may receive information such as your name, email address, the contents of the message, and any attachments you choose to send.
          </p>

          <h2 className="text-base font-bold text-[#252A35] pt-2">2. Log Files and Web Analytics</h2>
          <p>
            Like most websites, RUMMY728 uses standard server log files. The information inside log files includes internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date/time stamp, referring/exit pages, and number of clicks. These are not linked to any personally identifiable information and are strictly used to analyze trends, administer the site, and maintain server security.
          </p>

          <h2 className="text-base font-bold text-[#252A35] pt-2">3. Cookies and Local Storage</h2>
          <p>
            RUMMY728 may utilize minimal client-side cookies or browser local storage solely to retain user interface preferences, such as search history filters or dark mode theme settings. We do not use intrusive tracking cookies.
          </p>

          <h2 className="text-base font-bold text-[#252A35] pt-2">4. Third-Party Websites and Links</h2>
          <p>
            Our website contains links to third-party game download channels, developer websites, and Telegram communities. Once you leave RUMMY728, we strongly advise consulting the respective privacy policies of these third-party services. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party websites.
          </p>

          <h2 className="text-base font-bold text-[#252A35] pt-2">5. Children's Information (Age 18+ Protection)</h2>
          <p>
            RUMMY728 does not knowingly collect any Personal Identifiable Information from individuals under 18 years of age. All featured card and table games are intended strictly for adult audiences in jurisdictions where skill-based gaming is legally permissible.
          </p>

          <h2 className="text-base font-bold text-[#252A35] pt-2">6. Contact Us</h2>
          <p>
            If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us at <strong>support@rummy728.com</strong>.
          </p>
        </div>
      </div>
    </div>
  );
};

