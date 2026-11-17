const fs = require('fs');
const path = require('path');

const games = [
  { slug: 'diwa-rich', name: 'Diwa Rich', icon: 'crown', color1: '#FFD700', color2: '#FF8C00', bg: '#1E1435' },
  { slug: 'diwa-bonus', name: 'DIWA Bonus', icon: 'gift', color1: '#D900E8', color2: '#8B35F5', bg: '#16192E' },
  { slug: 'diwa-fun', name: 'Diwa Fun', icon: 'sparkles', color1: '#00F2FE', color2: '#4FACFE', bg: '#0F1A30' },
  { slug: 'diwa-wow', name: 'Diwa Wow', icon: 'zap', color1: '#FF3366', color2: '#BA265D', bg: '#25122B' },
  { slug: 'diwa-ok', name: 'Diwa OK', icon: 'check', color1: '#00E676', color2: '#00B0FF', bg: '#102A2B' },
  { slug: 'diwa-rummy', name: 'Diwa Rummy', icon: 'cards', color1: '#FFB800', color2: '#E53935', bg: '#20132A' },
  { slug: 'diwa-ace', name: 'Diwa Ace', icon: 'spade', color1: '#8B35F5', color2: '#6200EA', bg: '#191535' },
  { slug: 'all-new-diwa-game', name: 'All New Diwa Game', icon: 'star', color1: '#00E5FF', color2: '#7C4DFF', bg: '#151C38' },
  { slug: 'diwa-lucky', name: 'Diwa Lucky', icon: 'clover', color1: '#00E676', color2: '#1DE9B6', bg: '#0F2922' },
  { slug: 'diwa-play', name: 'Diwa Play', icon: 'play', color1: '#FF9100', color2: '#FF3D00', bg: '#2B1915' },
  { slug: 'diwa-king', name: 'Diwa King', icon: 'crown', color1: '#FFD700', color2: '#FFA000', bg: '#231834' },
  { slug: 'diwax', name: 'DiwaX', icon: 'flame', color1: '#FF0055', color2: '#D900E8', bg: '#2A0D2A' },
  { slug: 'diwa-bet', name: 'Diwa Bet', icon: 'dice', color1: '#3D5AFE', color2: '#8C9EFF', bg: '#121C3B' },
  { slug: 'diwa-x', name: 'Diwa X', icon: 'target', color1: '#7C4DFF', color2: '#E040FB', bg: '#1F1235' },
  { slug: 'diwa-top', name: 'Diwa Top', icon: 'trophy', color1: '#FFD700', color2: '#FF6D00', bg: '#261A18' },
  { slug: 'diwa-win', name: 'Diwa Win', icon: 'award', color1: '#00E676', color2: '#FFD700', bg: '#172722' },
  { slug: 'good-slots', name: 'Good Slots', icon: 'slot', color1: '#FF1744', color2: '#FFB800', bg: '#2B0E1E' },
  { slug: 'mqm-bet', name: 'MQM Bet', icon: 'dice', color1: '#00B0FF', color2: '#651FFF', bg: '#0E1E38' },
  { slug: 'diwa-spin', name: 'Diwa Spin', icon: 'wheel', color1: '#D900E8', color2: '#00E5FF', bg: '#1E1233' },
  { slug: 'diwa-slots', name: 'Diwa Slots', icon: 'slot', color1: '#FFAB00', color2: '#FF1744', bg: '#2B1612' },
  { slug: 'jaiho-91', name: 'JaiHo 91', icon: 'flag', color1: '#FF6D00', color2: '#00C853', bg: '#1B241E' },
  { slug: 'all-diwa-game', name: 'ALL DIWA GAME', icon: 'diamond', color1: '#E040FB', color2: '#8B35F5', bg: '#241033' },
  { slug: 'diwa-win-alt', name: 'DIWA WIN', icon: 'trophy', color1: '#FFD700', color2: '#00E676', bg: '#1E2419' },
  { slug: 'diwa-91', name: 'DIWA 91', icon: 'badge', color1: '#FF3D00', color2: '#FFD600', bg: '#2B1B15' },
  { slug: 'diwa-game', name: 'Diwa Game', icon: 'cards', color1: '#8B35F5', color2: '#00E5FF', bg: '#171B38' },
  { slug: 'diwa-vip', name: 'Diwa VIP', icon: 'vip', color1: '#FFD700', color2: '#E040FB', bg: '#240F30' },
];

function getIconSvg(icon) {
  switch (icon) {
    case 'crown':
      return `<path d="M160 330 L160 300 L200 240 L256 310 L312 240 L352 300 L352 330 Z M180 345 H332 V360 H180 Z" fill="url(#icongrad)" stroke="#FFF" stroke-width="4" stroke-linejoin="round"/>
              <circle cx="200" cy="230" r="12" fill="#FFF"/>
              <circle cx="256" cy="210" r="16" fill="#FFF"/>
              <circle cx="312" cy="230" r="12" fill="#FFF"/>`;
    case 'cards':
      return `<rect x="180" y="190" width="100" height="150" rx="12" fill="#FFF" transform="rotate(-12 230 265)" filter="drop-shadow(0 8px 12px rgba(0,0,0,0.5))"/>
              <text x="200" y="240" font-family="Arial, sans-serif" font-weight="900" font-size="34" fill="#D900E8" transform="rotate(-12 230 265)">A</text>
              <text x="215" y="280" font-size="36" fill="#D900E8" transform="rotate(-12 230 265)">♥</text>
              <rect x="230" y="190" width="100" height="150" rx="12" fill="#FFF" transform="rotate(12 280 265)" filter="drop-shadow(0 8px 12px rgba(0,0,0,0.5))"/>
              <text x="250" y="240" font-family="Arial, sans-serif" font-weight="900" font-size="34" fill="#252A35" transform="rotate(12 280 265)">K</text>
              <text x="265" y="280" font-size="36" fill="#252A35" transform="rotate(12 280 265)">♠</text>`;
    case 'slot':
      return `<rect x="160" y="200" width="192" height="130" rx="16" fill="#1A1C29" stroke="#FFD700" stroke-width="6"/>
              <rect x="175" y="220" width="48" height="90" rx="8" fill="#FFF"/>
              <rect x="232" y="220" width="48" height="90" rx="8" fill="#FFF"/>
              <rect x="289" y="220" width="48" height="90" rx="8" fill="#FFF"/>
              <text x="186" y="280" font-family="Arial, sans-serif" font-weight="900" font-size="44" fill="#FF1744">7</text>
              <text x="243" y="280" font-family="Arial, sans-serif" font-weight="900" font-size="44" fill="#FF1744">7</text>
              <text x="300" y="280" font-family="Arial, sans-serif" font-weight="900" font-size="44" fill="#FF1744">7</text>`;
    case 'dice':
      return `<rect x="170" y="210" width="100" height="100" rx="18" fill="#FFF" transform="rotate(-10 220 260)" filter="drop-shadow(0 8px 12px rgba(0,0,0,0.5))"/>
              <circle cx="195" cy="235" r="7" fill="#E53935" transform="rotate(-10 220 260)"/>
              <circle cx="245" cy="285" r="7" fill="#E53935" transform="rotate(-10 220 260)"/>
              <circle cx="220" cy="260" r="8" fill="#E53935" transform="rotate(-10 220 260)"/>
              <rect x="240" y="220" width="100" height="100" rx="18" fill="#FFF" transform="rotate(15 290 270)" filter="drop-shadow(0 8px 12px rgba(0,0,0,0.5))"/>
              <circle cx="265" cy="245" r="7" fill="#191D29" transform="rotate(15 290 270)"/>
              <circle cx="315" cy="295" r="7" fill="#191D29" transform="rotate(15 290 270)"/>
              <circle cx="265" cy="295" r="7" fill="#191D29" transform="rotate(15 290 270)"/>
              <circle cx="315" cy="245" r="7" fill="#191D29" transform="rotate(15 290 270)"/>`;
    case 'spade':
      return `<path d="M256 190 C220 240 180 260 180 295 C180 325 210 345 242 335 C246 333 248 335 248 340 L240 365 H272 L264 340 C264 335 266 333 270 335 C302 345 332 325 332 295 C332 260 292 240 256 190 Z" fill="url(#icongrad)" stroke="#FFF" stroke-width="4"/>`;
    case 'diamond':
      return `<polygon points="256,190 330,270 256,350 182,270" fill="url(#icongrad)" stroke="#FFF" stroke-width="5"/>`;
    case 'wheel':
      return `<circle cx="256" cy="270" r="75" fill="none" stroke="url(#icongrad)" stroke-width="18" stroke-dasharray="25 15"/>
              <circle cx="256" cy="270" r="30" fill="#FFD700"/>
              <polygon points="256,220 265,245 247,245" fill="#FFF"/>`;
    case 'vip':
      return `<rect x="170" y="220" width="172" height="100" rx="20" fill="url(#icongrad)" stroke="#FFD700" stroke-width="6"/>
              <text x="256" y="285" font-family="Arial, sans-serif" font-weight="900" font-size="46" fill="#FFF" text-anchor="middle" letter-spacing="4">VIP</text>
              <polygon points="256,190 265,208 285,210 270,223 274,242 256,232 238,242 242,223 227,210 247,208" fill="#FFD700"/>`;
    default:
      return `<polygon points="256,190 275,238 327,242 288,276 300,327 256,300 212,327 224,276 185,242 237,238" fill="url(#icongrad)" stroke="#FFF" stroke-width="4"/>`;
  }
}

games.forEach(g => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <linearGradient id="bggrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${g.bg}" />
      <stop offset="100%" stop-color="#0B0D14" />
    </linearGradient>
    <linearGradient id="icongrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${g.color1}" />
      <stop offset="100%" stop-color="${g.color2}" />
    </linearGradient>
    <linearGradient id="bordergrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${g.color1}" stop-opacity="0.8"/>
      <stop offset="50%" stop-color="#D900E8" stop-opacity="0.6"/>
      <stop offset="100%" stop-color="${g.color2}" stop-opacity="0.9"/>
    </linearGradient>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="15" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
  </defs>

  <!-- Background with rounded corners -->
  <rect x="16" y="16" width="480" height="480" rx="72" fill="url(#bggrad)" stroke="url(#bordergrad)" stroke-width="8" />
  
  <!-- Subtle inner radial glow -->
  <circle cx="256" cy="240" r="180" fill="${g.color1}" opacity="0.12" filter="url(#glow)" />
  
  <!-- Top badge -->
  <rect x="176" y="48" width="160" height="34" rx="17" fill="#191D29" stroke="${g.color1}" stroke-width="2"/>
  <text x="256" y="70" font-family="'Segoe UI', Roboto, sans-serif" font-weight="800" font-size="14" fill="#FFB800" text-anchor="middle" letter-spacing="2">RUMMY728</text>

  <!-- Central Icon Graphic -->
  <g filter="url(#glow)">
    ${getIconSvg(g.icon)}
  </g>

  <!-- Title Pill -->
  <rect x="40" y="380" width="432" height="74" rx="20" fill="#12151E" stroke="${g.color1}" stroke-width="3" opacity="0.95"/>
  <text x="256" y="428" font-family="'Segoe UI', Roboto, sans-serif" font-weight="900" font-size="${g.name.length > 14 ? '26' : '32'}" fill="#FFFFFF" text-anchor="middle" letter-spacing="1">
    ${g.name.toUpperCase()}
  </text>
</svg>`;

  fs.writeFileSync(path.join(__dirname, 'public/images/games', `${g.slug}.svg`), svg);
});

// Also create RUMMY728 Logo SVG
const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 80" width="340" height="80">
  <defs>
    <linearGradient id="brandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFB800" />
      <stop offset="50%" stop-color="#D900E8" />
      <stop offset="100%" stop-color="#8B35F5" />
    </linearGradient>
    <linearGradient id="badgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#8B35F5" />
      <stop offset="100%" stop-color="#D900E8" />
    </linearGradient>
  </defs>

  <!-- Card Icon Badge -->
  <rect x="6" y="10" width="60" height="60" rx="16" fill="url(#badgeGrad)" stroke="#FFB800" stroke-width="2.5"/>
  <!-- Diamond / Spade center symbol in logo -->
  <polygon points="36,22 52,38 36,54 20,38" fill="#FFF"/>
  <circle cx="36" cy="38" r="5" fill="#FFB800"/>

  <!-- Brand Text -->
  <text x="78" y="46" font-family="'Segoe UI', Roboto, sans-serif" font-weight="900" font-size="34" fill="#FFFFFF" letter-spacing="1.5">
    RUMMY<tspan fill="#FFB800">728</tspan>
  </text>
  <text x="80" y="66" font-family="'Segoe UI', Roboto, sans-serif" font-weight="700" font-size="11" fill="#D900E8" letter-spacing="4">
    PREMIUM GAMING
  </text>
</svg>`;

fs.writeFileSync(path.join(__dirname, 'public/images/logo', 'rummy728-logo.svg'), logoSvg);
fs.writeFileSync(path.join(__dirname, 'public', 'favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#191D29"/><polygon points="32,12 48,28 32,44 16,28" fill="#FFB800"/><text x="32" y="58" font-family="Arial" font-weight="900" font-size="12" fill="#D900E8" text-anchor="middle">728</text></svg>`);

console.log('Successfully generated 26 game SVGs, brand logo, and favicon!');

