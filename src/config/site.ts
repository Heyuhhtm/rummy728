export const siteConfig = {
  name: 'RUMMY728',
  tagline: 'Premium Gaming Applications Discovery & Download Website',
  description: 'Explore the latest rummy, card, and casino gaming applications. Verified game updates, direct APK releases, and community links.',
  url: 'https://rummy728.com',
  ogImage: '/images/og-banner.png',
  contactEmail: 'support@rummy728.com',
  telegramUrl: 'https://t.me/rummy728_official', // Configurable placeholder Telegram channel
  social: {
    telegram: 'https://t.me/rummy728_official',
    twitter: 'https://twitter.com/rummy728',
    facebook: 'https://facebook.com/rummy728',
    youtube: 'https://youtube.com/@rummy728',
  },
  colors: {
    primaryBackground: '#E8EAF0',
    headerBackground: '#191D29',
    cardBackground: '#FFFFFF',
    primaryAccent: '#D900E8', // Magenta
    secondaryAccent: '#8B35F5', // Electric Purple
    goldAccent: '#FFB800', // Gold
    textPrimary: '#252A35',
    textSecondary: '#64748B',
  },
  categories: [
    'All Games',
    'Rummy Games',
    'Card Games',
    'Slot Games',
    'Latest Games',
    'Other Games',
  ] as const,
  navLinks: [
    { label: 'Home', path: '/' },
    { label: 'All Games', path: '/all-games' },
    { label: 'Rummy Games', path: '/category/rummy-games' },
    { label: 'Card Games', path: '/category/card-games' },
    { label: 'Latest Games', path: '/category/latest-games' },
    { label: 'About Us', path: '/about' },
    { label: 'Contact Us', path: '/contact' },
  ],
  footerLinks: {
    explore: [
      { label: 'All Games', path: '/all-games' },
      { label: 'Rummy Games', path: '/category/rummy-games' },
      { label: 'Card Games', path: '/category/card-games' },
      { label: 'Slot Games', path: '/category/slot-games' },
      { label: 'Latest Games', path: '/category/latest-games' },
    ],
    company: [
      { label: 'About RUMMY728', path: '/about' },
      { label: 'Contact Us', path: '/contact' },
      { label: 'Report Game Content', path: '/contact?type=report' },
    ],
    legal: [
      { label: 'Privacy Policy', path: '/privacy-policy' },
      { label: 'Terms and Conditions', path: '/terms' },
      { label: 'Disclaimer', path: '/disclaimer' },
    ],
  },
  disclaimerText: 'RUMMY728 is an independent discovery and informational catalog for Android gaming applications. We do not host copyrighted software without authorization and are not affiliated with third-party game developers unless explicitly noted. All trademarks, logos, and brand names belong to their respective owners. Users must comply with local gaming regulations and must be 18+ years of age.',
};

