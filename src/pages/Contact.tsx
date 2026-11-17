import React, { useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { Mail, Send, CheckCircle2, MessageSquare, AlertCircle } from 'lucide-react';
import { siteConfig } from '../config/site';

export const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb items={[{ label: 'Contact Us' }]} />

      <div className="mt-4 grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Contact Info (Col 5) */}
        <div className="md:col-span-5 space-y-6">
          <div className="bg-[#191D29] text-white rounded-2xl p-6 sm:p-8 border-b-4 border-b-[#D900E8] shadow-sm">
            <span className="text-xs font-black uppercase tracking-widest text-[#FFB800]">
              Get in Touch
            </span>
            <h1 className="text-2xl font-black mt-1">
              Contact RUMMY728
            </h1>
            <p className="text-xs text-gray-300 mt-2 leading-relaxed">
              Have questions about game listings, developer submissions, or need to report an outdated APK? Reach out to our team.
            </p>

            <div className="mt-6 space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#D900E8] shrink-0 mt-0.5" />
                <div>
                  <span className="text-gray-400 block">Support Email:</span>
                  <a href={`mailto:${siteConfig.contactEmail}`} className="font-semibold text-white hover:text-[#FFB800]">
                    {siteConfig.contactEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Send className="w-4 h-4 text-[#8B35F5] shrink-0 mt-0.5" />
                <div>
                  <span className="text-gray-400 block">Telegram Channel:</span>
                  <a href={siteConfig.telegramUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-white hover:text-[#FFB800]">
                    Join Telegram Community
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-800">
              <a
                href={siteConfig.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-[#8B35F5] to-[#D900E8] text-white shadow-md hover:brightness-110"
              >
                <Send className="w-4 h-4" />
                <span>Join Official Telegram</span>
              </a>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white border border-gray-200 text-xs text-gray-600 space-y-2">
            <div className="flex items-center gap-2 font-bold text-[#252A35]">
              <AlertCircle className="w-4 h-4 text-[#8B35F5]" />
              <span>For Game Developers & Publishers</span>
            </div>
            <p>
              If you own the rights to any game featured on RUMMY728 and would like to update promotional banners, provide verified direct download mirrors, or submit takedown requests, please email our support desk with verified credentials.
            </p>
          </div>
        </div>

        {/* Contact Form (Col 7) */}
        <div className="md:col-span-7">
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 border-b-4 border-b-[#8B35F5] shadow-sm">
            <h2 className="text-xl font-bold text-[#252A35] flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-[#8B35F5]" />
              <span>Send Us a Message</span>
            </h2>

            {submitted ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-[#252A35]">Message Sent Successfully</h3>
                <p className="text-xs text-gray-500 max-w-sm mx-auto">
                  Thank you for contacting RUMMY728. Our support team will review your inquiry and reply via email within 24-48 business hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
                  }}
                  className="mt-4 px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#191D29] text-white hover:bg-[#8B35F5]"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full text-sm border border-gray-200 rounded-xl p-3 outline-none focus:border-[#D900E8] focus:ring-1 focus:ring-[#D900E8]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full text-sm border border-gray-200 rounded-xl p-3 outline-none focus:border-[#D900E8] focus:ring-1 focus:ring-[#D900E8]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Subject</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-xl p-3 outline-none focus:border-[#D900E8]"
                  >
                    <option>General Inquiry</option>
                    <option>Report Broken Download Link</option>
                    <option>Submit Game / Update Version</option>
                    <option>Copyright & Takedown Request</option>
                    <option>Advertising & Sponsorship</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Message</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Provide details about your query..."
                    className="w-full text-sm border border-gray-200 rounded-xl p-3 outline-none focus:border-[#D900E8] focus:ring-1 focus:ring-[#D900E8]"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#191D29] hover:bg-gradient-to-r hover:from-[#8B35F5] hover:to-[#D900E8] text-white transition-all shadow-md active:scale-98"
                >
                  Send Inquiry Now
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

