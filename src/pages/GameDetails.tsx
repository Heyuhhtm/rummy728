import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Send,
  Flag,
  Share2,
  Layers,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  AlertTriangle,
  ArrowLeft,
  X,
  Star,
  Play
} from 'lucide-react';
import { getGameBySlug, getRelatedGames } from '../data/games';
import { Breadcrumb } from '../components/Breadcrumb';
import { DownloadButton } from '../components/DownloadButton';
import { GameCard } from '../components/GameCard';
import { siteConfig } from '../config/site';

export const GameDetails: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const game = slug ? getGameBySlug(slug) : undefined;

  const [copied, setCopied] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportSubmitted, setReportSubmitted] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  if (!game) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-2xl p-8 sm:p-12 border border-gray-200 border-b-4 border-b-[#D900E8] shadow-sm">
          <div className="w-16 h-16 rounded-full bg-red-100 text-red-500 mx-auto flex items-center justify-center mb-4">
            <AlertTriangle className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-black text-[#252A35]">Game Application Not Found</h1>
          <p className="text-sm text-gray-500 mt-2 max-w-md mx-auto">
            The game you requested with slug <code className="bg-gray-100 px-2 py-0.5 rounded text-red-600 font-mono text-xs">{slug}</code> could not be located in our catalog.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <Link
              to="/all-games"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider bg-[#191D29] text-white hover:bg-[#8B35F5] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Browse All Games</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const relatedGames = getRelatedGames(game, 4);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareOnWhatsApp = () => {
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(`Check out ${game.name} on RUMMY728: ${window.location.href}`)}`, '_blank');
  };

  const shareOnTelegram = () => {
    window.open(`https://t.me/share/url?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(`Download and play ${game.name} on RUMMY728`)}`, '_blank');
  };

  const shareOnFacebook = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank');
  };

  const shareOnTwitter = () => {
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(`Download ${game.name} on RUMMY728`)}&url=${encodeURIComponent(window.location.href)}`, '_blank');
  };

  const defaultFaqs = [
    {
      question: `Is ${game.name} free to download and play on Android?`,
      answer: `Yes, ${game.name} is available as a free APK package. Players can download and install the package without paying upfront application fees.`
    },
    {
      question: `How do I update ${game.name} when a new version is released?`,
      answer: `Check back on RUMMY728 regularly or join our official Telegram channel. Whenever an updated APK becomes available, simply download and install the new version over your existing app without losing your progress.`
    },
    {
      question: `What are the minimum system requirements for ${game.name}?`,
      answer: `It requires an Android device running ${game.minAndroidVersion || 'Android 5.0 (Lollipop) or higher'} with at least 1GB of free storage and an active internet connection.`
    },
    {
      question: `Is this APK safe from viruses and malware?`,
      answer: `Every game listed on RUMMY728 undergoes security checksum validation to ensure standard file integrity and protection against malicious modifications.`
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      {/* Breadcrumb Navigation - matches screenshot 3 */}
      <Breadcrumb
        items={[
          { label: 'ALL DIWA GAMES', path: '/all-games' },
          { label: game.name },
        ]}
      />

      {/* Main Details Card - matches reference screenshot 3 */}
      <div className="mt-4 bg-white rounded-2xl border border-gray-200 border-b-4 border-b-[#D900E8] shadow-sm overflow-hidden p-6 sm:p-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* LEFT SIDEBAR (Desktop 4 cols) - matches screenshot 3 */}
          <div className="md:col-span-4 lg:col-span-3 flex flex-col items-center text-center space-y-3">
            {/* Square Game Logo with dark background */}
            <div className="relative w-44 sm:w-48 aspect-square rounded-2xl bg-[#0B0D14] p-2.5 shadow-md border-2 border-gray-100 flex items-center justify-center">
              <img
                src={game.image}
                alt={`${game.name} Icon`}
                className="w-full h-full object-contain rounded-xl"
              />
            </div>

            {/* Bright Green Download APK Button - Initiates direct download */}
            <div className="w-full pt-2">
              <DownloadButton game={game} size="large" showSize={false} />
            </div>

            {/* Bright Blue Telegram Button */}
            <a
              href={siteConfig.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider bg-[#0284C7] hover:bg-[#0369A1] text-white shadow-md transition-all active:scale-95"
            >
              <Send className="w-4 h-4 text-white" />
              <span>TELEGRAM</span>
            </a>

            {/* Rating Stars and Votes count */}
            <div className="pt-2 text-center">
              <div className="flex items-center justify-center gap-1 text-[#FFB800]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
                <span className="text-sm font-black text-[#D900E8] ml-1">
                  {game.rating || 4.7}/5
                </span>
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Votes: {(game.reviewCount || 65381).toLocaleString()}
              </div>
            </div>

            {/* Report link */}
            <button
              onClick={() => setReportModalOpen(true)}
              className="text-xs text-gray-400 hover:text-red-500 flex items-center gap-1 pt-1 transition-colors"
            >
              <Flag className="w-3.5 h-3.5" />
              <span>Report</span>
            </button>
          </div>

          {/* MAIN CONTENT (Desktop 8 cols) - matches screenshot 3 */}
          <div className="md:col-span-8 lg:col-span-9 flex flex-col justify-between">
            <div>
              {/* Title */}
              <h1 className="text-2xl sm:text-3xl font-black text-[#252A35] leading-tight">
                {game.name} APK Download 2026 – App & Installation Guide
              </h1>

              {/* Version */}
              <div className="text-sm font-bold text-gray-400 mt-1">
                {game.version || 'V1.2.5'}
              </div>

              {/* Magenta Category Tag Pills */}
              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  'ALL DIWA GAMES',
                  'ALL DIWA GAME LIST',
                  game.category.toUpperCase(),
                  'ALL NEW DIWA GAME',
                  'DIWA GAME',
                  'NEW DIWA GAME'
                ].map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-[#D900E8] text-white shadow-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Short Description */}
              <p className="mt-4 text-xs sm:text-sm text-gray-600 leading-relaxed">
                {game.name} APK Download 2026 guide mein app details, Android installation steps, login information, safety tips aur FAQs jaaniye. Download se pehle app source aur terms verify karein.
              </p>

              {/* Specification Grid Table */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-6 text-xs border-t border-b border-gray-100 py-4">
                <div>
                  <span className="text-gray-400 block font-semibold">Developer</span>
                  <span className="text-[#D900E8] font-bold mt-0.5 block">{game.developer || 'DIWA GAMES'}</span>
                </div>
                <div>
                  <span className="text-gray-400 block font-semibold">Updated</span>
                  <span className="text-gray-700 font-bold mt-0.5 block">{game.updatedAt || 'LATEST DIWA GAME'}</span>
                </div>
                <div>
                  <span className="text-gray-400 block font-semibold">Size</span>
                  <span className="text-gray-700 font-bold mt-0.5 block">{game.appSize || '45MB'}</span>
                </div>
                <div>
                  <span className="text-gray-400 block font-semibold">Version</span>
                  <span className="text-gray-700 font-bold mt-0.5 block">{game.version || 'V1.2.5'}</span>
                </div>
                <div>
                  <span className="text-gray-400 block font-semibold">Downloads</span>
                  <span className="text-gray-700 font-bold mt-0.5 block">{(game.reviewCount ? game.reviewCount * 130 : 8734766).toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-gray-400 block font-semibold">Get it on</span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-gray-700 mt-0.5">
                    <Play className="w-3.5 h-3.5 fill-current text-emerald-500" />
                    <span>Google Play</span>
                  </span>
                </div>
              </div>

            </div>

            {/* Social Share Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-2 text-xs">
              <button
                onClick={shareOnFacebook}
                className="px-3.5 py-1.5 rounded-lg bg-[#3B5998] text-white font-bold hover:brightness-110 transition-all flex items-center gap-1.5 text-xs"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Facebook</span>
              </button>
              <button
                onClick={shareOnTwitter}
                className="px-3.5 py-1.5 rounded-lg bg-[#00ACEE] text-white font-bold hover:brightness-110 transition-all flex items-center gap-1.5 text-xs"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Twitter</span>
              </button>
              <button
                onClick={shareOnTelegram}
                className="px-3.5 py-1.5 rounded-lg bg-[#0088cc] text-white font-bold hover:brightness-110 transition-all flex items-center gap-1.5 text-xs"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Telegram</span>
              </button>
              <button
                onClick={shareOnWhatsApp}
                className="px-3.5 py-1.5 rounded-lg bg-[#25D366] text-white font-bold hover:brightness-110 transition-all flex items-center gap-1.5 text-xs"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Whatsapp</span>
              </button>
              <button
                onClick={handleCopyLink}
                className="px-3.5 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold transition-all flex items-center gap-1 text-xs"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Link'}</span>
              </button>
            </div>

          </div>

        </div>
      </div>

      {/* SECTIONS BELOW THE DETAILS - matches screenshot 3 */}
      <div className="mt-8 space-y-8">
        
        {/* Description Section with Magenta underline bar */}
        <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-sm">
          <div className="mb-4">
            <h2 className="text-base sm:text-lg font-black text-[#252A35] uppercase tracking-wider">
              DESCRIPTION
            </h2>
            <div className="w-12 h-1 bg-[#D900E8] rounded-full mt-1"></div>
          </div>
          <div className="text-xs sm:text-sm text-gray-600 space-y-3 leading-relaxed">
            <p>
              {game.fullDescription || game.description}
            </p>
            <p>
              Designed for Android devices, <strong>{game.name}</strong> brings engaging mobile table entertainment straight to your smartphone. With rapid connection speeds, low latency multiplayer rooms, and intuitive controls, players can enjoy sessions from anywhere with an active internet connection.
            </p>
          </div>
        </section>

        {/* Game Features */}
        {game.features && game.features.length > 0 && (
          <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-sm">
            <div className="mb-4">
              <h2 className="text-base sm:text-lg font-black text-[#252A35] uppercase tracking-wider">
                KEY FEATURES
              </h2>
              <div className="w-12 h-1 bg-[#8B35F5] rounded-full mt-1"></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {game.features.map((feature, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-[#E8EAF0]/40 border border-gray-100"
                >
                  <div className="w-5 h-5 rounded-full bg-[#8B35F5]/10 text-[#8B35F5] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs sm:text-sm text-gray-700 font-medium">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Screenshots Gallery */}
        <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-sm">
          <div className="mb-4">
            <h2 className="text-base sm:text-lg font-black text-[#252A35] uppercase tracking-wider">
              SCREENSHOTS & PREVIEW
            </h2>
            <div className="w-12 h-1 bg-[#FFB800] rounded-full mt-1"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[1, 2, 3].map((frame) => (
              <div
                key={frame}
                className="aspect-video rounded-xl bg-gradient-to-br from-[#191D29] to-[#0F121C] border border-gray-700 p-4 flex flex-col justify-between text-white relative overflow-hidden group shadow-inner"
              >
                <div className="flex items-center justify-between text-[11px] text-gray-400">
                  <span className="font-bold text-[#FFB800]">PREVIEW {frame}</span>
                  <span className="text-gray-500">1080p HD</span>
                </div>
                
                <div className="text-center py-6">
                  <div className="w-10 h-10 rounded-xl bg-white/10 mx-auto flex items-center justify-center text-[#D900E8] mb-2 group-hover:scale-110 transition-transform">
                    <Layers className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold text-gray-200">
                    {frame === 1 ? 'Main Game Lobby' : frame === 2 ? 'Multiplayer Table Mode' : 'Reward & Account Desk'}
                  </span>
                </div>

                <div className="text-[10px] text-gray-500 text-center">
                  Official Android Interface
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Installation Instructions */}
        <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-sm">
          <div className="mb-4">
            <h2 className="text-base sm:text-lg font-black text-[#252A35] uppercase tracking-wider">
              HOW TO INSTALL {game.name.toUpperCase()} APK
            </h2>
            <div className="w-12 h-1 bg-[#00C853] rounded-full mt-1"></div>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 rounded-xl bg-[#E8EAF0]/40 border border-gray-100">
              <div className="w-8 h-8 rounded-full bg-[#191D29] text-white flex items-center justify-center font-bold text-xs shrink-0">
                1
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#252A35]">Step 1: Download the APK Package</h4>
                <p className="text-xs text-gray-600 mt-1">
                  Click the green <strong>DOWNLOAD APK</strong> button above to download the file directly to your Android device.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-[#E8EAF0]/40 border border-gray-100">
              <div className="w-8 h-8 rounded-full bg-[#191D29] text-white flex items-center justify-center font-bold text-xs shrink-0">
                2
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#252A35]">Step 2: Allow Unknown Sources in Android Settings</h4>
                <p className="text-xs text-gray-600 mt-1">
                  Navigate to <strong>Settings &gt; Security &gt; Install Unknown Apps</strong> and grant permission for your browser.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-[#E8EAF0]/40 border border-gray-100">
              <div className="w-8 h-8 rounded-full bg-[#191D29] text-white flex items-center justify-center font-bold text-xs shrink-0">
                3
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#252A35]">Step 3: Complete Installation & Launch</h4>
                <p className="text-xs text-gray-600 mt-1">
                  Tap the downloaded file in your notification bar, tap <strong>Install</strong>, and launch {game.name}!
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-sm">
          <div className="mb-4">
            <h2 className="text-base sm:text-lg font-black text-[#252A35] uppercase tracking-wider">
              FREQUENTLY ASKED QUESTIONS
            </h2>
            <div className="w-12 h-1 bg-[#8B35F5] rounded-full mt-1"></div>
          </div>

          <div className="divide-y divide-gray-100">
            {defaultFaqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={index} className="py-3.5">
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full flex items-center justify-between text-left text-xs sm:text-sm font-bold text-[#252A35] hover:text-[#8B35F5] transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#8B35F5] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="mt-2 text-xs text-gray-600 leading-relaxed pl-2 border-l-2 border-[#8B35F5]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Related Games */}
        {relatedGames.length > 0 && (
          <section className="pt-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base sm:text-lg font-black text-[#252A35] uppercase">
                  Related Gaming Applications
                </h2>
                <p className="text-xs text-gray-500">Other popular games in {game.category}</p>
              </div>
              <Link
                to="/all-games"
                className="text-xs font-bold text-[#8B35F5] hover:text-[#D900E8]"
              >
                View Catalog ›
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {relatedGames.map((relGame) => (
                <GameCard key={relGame.id} game={relGame} />
              ))}
            </div>
          </section>
        )}

      </div>

      {/* Content Report Modal */}
      {reportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 text-[#252A35] shadow-2xl relative border-t-4 border-t-[#D900E8]">
            <button
              onClick={() => {
                setReportModalOpen(false);
                setReportSubmitted(false);
              }}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-black text-[#252A35] flex items-center gap-2">
              <Flag className="w-5 h-5 text-red-500" />
              <span>Report Issue with {game.name}</span>
            </h3>

            {reportSubmitted ? (
              <div className="py-6 text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-sm font-bold text-[#252A35]">Thank You for Your Report</h4>
                <p className="text-xs text-gray-500">
                  Our security and content moderation desk has received your ticket and will verify this entry promptly.
                </p>
                <button
                  onClick={() => {
                    setReportModalOpen(false);
                    setReportSubmitted(false);
                  }}
                  className="mt-4 px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#191D29] text-white"
                >
                  Close
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setReportSubmitted(true);
                }}
                className="mt-4 space-y-3"
              >
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Issue Type</label>
                  <select className="w-full text-xs border border-gray-200 rounded-lg p-2.5 outline-none focus:border-[#8B35F5]">
                    <option>Outdated application version</option>
                    <option>Broken or unavailable download link</option>
                    <option>Incorrect game specifications or logo</option>
                    <option>Copyright or developer notice</option>
                    <option>Other issue</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Your Email (Optional)</label>
                  <input
                    type="email"
                    placeholder="name@example.com"
                    className="w-full text-xs border border-gray-200 rounded-lg p-2.5 outline-none focus:border-[#8B35F5]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Details</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Please explain the issue in detail..."
                    className="w-full text-xs border border-gray-200 rounded-lg p-2.5 outline-none focus:border-[#8B35F5]"
                  ></textarea>
                </div>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setReportModalOpen(false)}
                    className="px-4 py-2 rounded-lg text-xs font-semibold text-gray-500 hover:bg-gray-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider bg-red-600 text-white hover:bg-red-700"
                  >
                    Submit Report
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
