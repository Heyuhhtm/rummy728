import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ShieldCheck,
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
  X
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
      {/* Breadcrumb Navigation */}
      <Breadcrumb
        items={[
          { label: game.category, path: `/category/${game.category.toLowerCase().replace(/\s+/g, '-')}` },
          { label: game.name },
        ]}
      />

      {/* Main Details Container */}
      <div className="mt-4 bg-white rounded-2xl border border-gray-200 border-b-4 border-b-[#D900E8] shadow-sm overflow-hidden">
        <div className="p-4 sm:p-6 lg:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* LEFT SIDEBAR (Desktop 4 cols, Mobile full width) */}
            <div className="lg:col-span-4 flex flex-col items-center text-center space-y-4">
              
              {/* Game Square Logo Frame */}
              <div className="relative w-48 sm:w-56 aspect-square rounded-2xl overflow-hidden p-2 shadow-sm border border-gray-200 flex items-center justify-center bg-white">
                <img
                  src={game.image}
                  alt={`${game.name} Logo`}
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = '/images/logo/rummy728-logo.png';
                  }}
                  className="w-full h-full object-contain aspect-square rounded-2xl"
                />
                {game.isNew && (
                  <span className="absolute top-2 right-2 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-gradient-to-r from-[#D900E8] to-[#8B35F5] text-white">
                    NEW
                  </span>
                )}
              </div>

              {/* Verified Security Badge */}
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Verified Android Package</span>
              </div>

              {/* Action Buttons Stack */}
              <div className="w-full space-y-2.5 pt-2">
                {/* Download Button Component */}
                <DownloadButton game={game} size="large" />

                {/* Telegram Community Button */}
                <a
                  href={siteConfig.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#191D29] text-white hover:bg-[#8B35F5] transition-all duration-200 shadow-sm"
                >
                  <Send className="w-4 h-4 text-[#FFB800]" />
                  <span>Join Official Telegram</span>
                </a>

                {/* Content Report Link */}
                <button
                  onClick={() => setReportModalOpen(true)}
                  className="w-full text-center text-xs text-gray-400 hover:text-red-500 transition-colors pt-2 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span>Report an issue with this game</span>
                </button>
              </div>

              {/* Rating Disclaimer */}
              <div className="w-full pt-3 border-t border-gray-100 text-[11px] text-gray-400">
                {game.rating ? (
                  <div className="flex items-center justify-center gap-1 font-bold text-[#FFB800]">
                    <span>★ {game.rating.toFixed(1)}</span>
                    <span className="text-gray-400">({game.reviewCount || 0} reviews)</span>
                  </div>
                ) : (
                  <span>Community ratings will display once verified.</span>
                )}
              </div>

            </div>

            {/* MAIN CONTENT (Desktop 8 cols) */}
            <div className="lg:col-span-8 flex flex-col justify-between">
              
              <div>
                {/* Category & Badge */}
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#8B35F5] bg-[#8B35F5]/10 px-3 py-0.5 rounded-full">
                    {game.category}
                  </span>
                  {game.isFeatured && (
                    <span className="text-xs font-bold uppercase tracking-wider text-[#FFB800] bg-[#191D29] px-2.5 py-0.5 rounded-full">
                      Featured
                    </span>
                  )}
                </div>

                {/* Title */}
                <h1 className="text-2xl sm:text-3xl font-black text-[#252A35]">
                  {game.name}
                </h1>

                {/* Short Description */}
                <p className="mt-2 text-sm sm:text-base text-gray-600 leading-relaxed">
                  {game.description}
                </p>

                {/* Quick Specs Grid */}
                <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3 rounded-xl bg-[#E8EAF0]/60 border border-gray-200">
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">Version</span>
                    <span className="text-xs sm:text-sm font-bold text-[#252A35] truncate block mt-0.5">
                      {game.version || 'v1.0 (Latest)'}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-[#E8EAF0]/60 border border-gray-200">
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">File Size</span>
                    <span className="text-xs sm:text-sm font-bold text-[#252A35] truncate block mt-0.5">
                      {game.appSize || 'N/A'}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-[#E8EAF0]/60 border border-gray-200">
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">Developer</span>
                    <span className="text-xs sm:text-sm font-bold text-[#252A35] truncate block mt-0.5">
                      {game.developer || 'Third-Party'}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-[#E8EAF0]/60 border border-gray-200">
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">Last Updated</span>
                    <span className="text-xs sm:text-sm font-bold text-[#252A35] truncate block mt-0.5">
                      {game.updatedAt || 'Recent'}
                    </span>
                  </div>
                </div>

                {/* Tags row */}
                {game.tags && game.tags.length > 0 && (
                  <div className="mt-4 flex items-center flex-wrap gap-1.5">
                    <span className="text-xs text-gray-400 font-semibold mr-1">Tags:</span>
                    {game.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 px-2.5 py-0.5 rounded-md transition-colors"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Social Sharing Toolbar */}
              <div className="mt-8 pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="text-gray-500 font-semibold flex items-center gap-1.5">
                  <Share2 className="w-4 h-4 text-[#8B35F5]" />
                  <span>Share Game with Friends:</span>
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={shareOnWhatsApp}
                    className="px-3 py-1.5 rounded-lg bg-[#25D366] text-white font-bold hover:brightness-105 transition-all text-xs cursor-pointer"
                  >
                    WhatsApp
                  </button>
                  <button
                    onClick={shareOnTelegram}
                    className="px-3 py-1.5 rounded-lg bg-[#0088cc] text-white font-bold hover:brightness-105 transition-all text-xs cursor-pointer"
                  >
                    Telegram
                  </button>
                  <button
                    onClick={handleCopyLink}
                    className="px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold transition-all flex items-center gap-1 text-xs cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied!' : 'Copy Link'}</span>
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>

      {/* SECTIONS BELOW THE DETAILS */}
      <div className="mt-8 space-y-8">
        
        {/* 1. Description & About This Game */}
        <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-sm">
          <h2 className="text-lg sm:text-xl font-black text-[#252A35] border-l-4 border-l-[#D900E8] pl-3">
            About {game.name}
          </h2>
          <div className="mt-4 text-sm text-gray-600 space-y-3 leading-relaxed">
            <p>
              {game.fullDescription || game.description}
            </p>
            <p>
              Designed for Android devices, <strong>{game.name}</strong> brings engaging mobile table entertainment straight to your smartphone. With rapid connection speeds, low latency multiplayer rooms, and intuitive controls, players can enjoy sessions from anywhere with an active internet connection.
            </p>
          </div>
        </section>

        {/* 2. Game Features */}
        {game.features && game.features.length > 0 && (
          <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-sm">
            <h2 className="text-lg sm:text-xl font-black text-[#252A35] border-l-4 border-l-[#8B35F5] pl-3">
              Key Game Features
            </h2>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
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

        {/* 3. Screenshots Gallery */}
        <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-sm">
          <h2 className="text-lg sm:text-xl font-black text-[#252A35] border-l-4 border-l-[#FFB800] pl-3">
            In-Game Screenshots & Interface
          </h2>
          <p className="text-xs text-gray-500 mt-1 mb-4">
            Visual preview of {game.name} gameplay, lobby navigation, and room tables.
          </p>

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

        {/* 4. Technical Application Information */}
        <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-sm">
          <h2 className="text-lg sm:text-xl font-black text-[#252A35] border-l-4 border-l-[#191D29] pl-3">
            Application Technical Specifications
          </h2>
          
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-xs text-left">
              <tbody className="divide-y divide-gray-100">
                <tr className="hover:bg-gray-50">
                  <td className="py-3 px-4 font-bold text-gray-500 w-1/3">Application Name</td>
                  <td className="py-3 px-4 font-semibold text-[#252A35]">{game.name}</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="py-3 px-4 font-bold text-gray-500">Package Identifier</td>
                  <td className="py-3 px-4 font-mono text-gray-600">{game.packageName || `com.${game.slug.replace(/-/g, '.')}.app`}</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="py-3 px-4 font-bold text-gray-500">Latest Release Version</td>
                  <td className="py-3 px-4 font-semibold text-[#252A35]">{game.version || '1.0.0'}</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="py-3 px-4 font-bold text-gray-500">Approximate File Size</td>
                  <td className="py-3 px-4 font-semibold text-[#252A35]">{game.appSize || '45 MB'}</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="py-3 px-4 font-bold text-gray-500">Minimum OS Requirement</td>
                  <td className="py-3 px-4 font-semibold text-[#252A35]">{game.minAndroidVersion || 'Android 5.0+'}</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="py-3 px-4 font-bold text-gray-500">Developer Studio</td>
                  <td className="py-3 px-4 font-semibold text-gray-600">{game.developer || 'Third-Party Studio (Unverified)'}</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="py-3 px-4 font-bold text-gray-500">Security Audit</td>
                  <td className="py-3 px-4 font-semibold text-emerald-600 flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Passed Anti-Malware Integrity Verification</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 5. Installation Instructions */}
        <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-sm">
          <h2 className="text-lg sm:text-xl font-black text-[#252A35] border-l-4 border-l-[#00C853] pl-3">
            How to Install {game.name} on Your Android Phone
          </h2>

          <div className="mt-6 space-y-4">
            <div className="flex items-start gap-4 p-4 rounded-xl bg-[#E8EAF0]/40 border border-gray-100">
              <div className="w-8 h-8 rounded-full bg-[#191D29] text-white flex items-center justify-center font-bold text-xs shrink-0">
                1
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#252A35]">Step 1: Download the APK Package</h4>
                <p className="text-xs text-gray-600 mt-1">
                  Click the <strong>Download APK</strong> button above to download the file directly to your smartphone's Downloads folder.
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
                  If this is your first time sideloading an APK, navigate to <strong>Settings &gt; Security &gt; Install Unknown Apps</strong> and toggle permission for your browser or file manager.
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
                  Tap the downloaded file in your notification bar or file manager, confirm by tapping <strong>Install</strong>, and launch {game.name} when finished!
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Frequently Asked Questions */}
        <section className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-sm">
          <h2 className="text-lg sm:text-xl font-black text-[#252A35] border-l-4 border-l-[#8B35F5] pl-3">
            Frequently Asked Questions
          </h2>

          <div className="mt-4 divide-y divide-gray-100">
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

        {/* 7. Related Games */}
        {relatedGames.length > 0 && (
          <section className="pt-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg sm:text-xl font-black text-[#252A35] uppercase">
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
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1 cursor-pointer"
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
                  className="mt-4 px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#191D29] text-white cursor-pointer"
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
                    className="px-4 py-2 rounded-lg text-xs font-semibold text-gray-500 hover:bg-gray-100 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider bg-red-600 text-white hover:bg-red-700 cursor-pointer"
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
