# RUMMY728 — Premium Gaming Applications Discovery & Download Website

**RUMMY728** is a production-ready, high-performance static web application built with **React 19**, **Vite**, **TypeScript**, **Tailwind CSS v4**, and **React Router DOM v7**.

It features a modern gaming theme tailored with a Dark Navy (`#191D29`), Electric Purple (`#8B35F5`), Magenta (`#D900E8`), and Gold (`#FFB800`) color palette, responsive card grids with magenta bottom borders, dynamic game detail routing, instant client-side search, category filtering, and direct APK download management.

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- **Node.js**: v18.0.0 or later (v20+ / v22+ recommended)
- **npm**: v9.0.0 or later

### 2. Install Dependencies
Open your terminal in the project directory and run:
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:5173`.

### 4. Generate Production Build
```bash
npm run build
```
This runs TypeScript type checking (`tsc -b`) and bundles the static site into the `dist/` directory.

To test the production build locally:
```bash
npm run preview
```

---

## 📁 Project Architecture & Directory Structure

```
rummy728/
├── public/
│   ├── .htaccess             # Apache / Hostinger SPA routing rules
│   ├── _redirects            # Netlify / Cloudflare SPA rewrite rules
│   ├── favicon.svg           # Brand favicon
│   ├── robots.txt            # Search engine crawler instructions
│   ├── sitemap.xml           # Full sitemap including all 26 game routes
│   ├── downloads/            # Local APK storage directory
│   └── images/
│       ├── logo/             # RUMMY728 brand logo SVG
│       └── games/            # 26 Game logo images (SVG/PNG/WebP)
│
├── src/
│   ├── config/
│   │   └── site.ts           # Central site settings, Telegram link, colors, nav
│   ├── data/
│   │   └── games.ts          # Centralized database for all 26 games
│   ├── types/
│   │   └── game.ts           # Game, category, and filter TypeScript interfaces
│   ├── components/
│   │   ├── Header.tsx        # Sticky dark gaming header with search & mobile menu
│   │   ├── Footer.tsx        # Comprehensive footer with disclaimers & links
│   │   ├── GameCard.tsx      # White game card with magenta border & hover zoom
│   │   ├── GameGrid.tsx      # 4-col desktop, 2-col mobile responsive grid
│   │   ├── SearchBar.tsx     # Client-side search input with clear button
│   │   ├── CategoryFilter.tsx# Interactive category pills & sort controls
│   │   ├── DownloadButton.tsx# Verified download handler (Local / External / Modal)
│   │   ├── TelegramButton.tsx# Floating purple-magenta gradient Telegram button
│   │   └── Breadcrumb.tsx    # Accessible breadcrumb trail navigation
│   ├── layouts/
│   │   └── MainLayout.tsx    # Global layout wrapper with auto-scroll-to-top
│   ├── pages/
│   │   ├── Home.tsx          # Hero, featured carousel, ALL GAMES section
│   │   ├── AllGames.tsx      # Complete catalog with URL search/filter sync
│   │   ├── GameDetails.tsx   # Dynamic /game/:slug detail page with sidebar layout
│   │   ├── CategoryPage.tsx  # Dedicated category views (/category/:categorySlug)
│   │   ├── About.tsx         # Platform mission, transparency, and standards
│   │   ├── Contact.tsx       # Interactive support & report form
│   │   ├── PrivacyPolicy.tsx # Comprehensive privacy statement
│   │   ├── Terms.tsx         # Terms of service and 18+ eligibility
│   │   ├── Disclaimer.tsx    # Non-affiliation notice & skill-game risk advisory
│   │   └── NotFound.tsx      # 404 handler with quick navigation
│   ├── App.tsx               # Route declarations
│   ├── main.tsx              # React DOM entry
│   └── index.css             # Tailwind CSS & theme tokens
│
├── generate-game-assets.cjs  # Generator for game vector badge artwork
├── index.html                # HTML5 template with SEO & OpenGraph tags
├── package.json              # Project dependencies and build scripts
├── tsconfig.json             # TypeScript configuration
└── vite.config.ts            # Vite & Tailwind CSS v4 plugin configuration
```

---

## 🎮 Managing Game Data & Assets

All content on RUMMY728 is driven from central configuration files. No hardcoded individual game templates exist.

### How to Add a New Game
1. Open `src/data/games.ts`.
2. Add a new object to the `gamesData` array:
```typescript
{
  id: 'game-27',
  name: 'Diwa Champion',
  slug: 'diwa-champion',
  description: 'Pro championship rummy variant with rapid tables.',
  fullDescription: 'Diwa Champion offers competitive rummy tournaments with live leaderboards...',
  category: 'Rummy Games',
  image: '/images/games/diwa-champion.svg', // or .png/.webp
  version: 'v1.0.0',
  appSize: '48.0 MB',
  developer: 'Diwa Games',
  updatedAt: 'November 2026',
  downloadType: 'unavailable', // 'local' | 'external' | 'unavailable'
  features: [
    'Fast-paced matchmaking',
    'Low data mode'
  ],
  tags: ['Rummy', 'Tournament'],
  isNew: true,
  isFeatured: true,
  published: true,
  packageName: 'com.diwa.champion.app',
  minAndroidVersion: 'Android 5.0+'
}
```
3. Save the file. The game will automatically appear on the Homepage, All Games catalog, Search results, and Category views, and its dedicated `/game/diwa-champion` page will be live immediately.

---

### How to Change a Game Image
1. Place your PNG, JPG, WebP, or SVG file into `public/images/games/`.
   - Recommended dimensions: **512 × 512 px** (square ratio).
2. In `src/data/games.ts`, locate the game and update its `image` path:
```typescript
image: '/images/games/your-new-image.png',
```

---

### How to Update an APK Path (Local Method A)
1. Place your authorized `.apk` file into `public/downloads/` (e.g., `public/downloads/diwa-rich-v1.2.apk`).
2. In `src/data/games.ts`, update the game record:
```typescript
downloadType: 'local',
localApkPath: '/downloads/diwa-rich-v1.2.apk',
appSize: '48.5 MB', // update with exact verified size
```
3. The **Download APK** button will automatically trigger a direct browser download.

---

### How to Change an External Download Link (Method B)
1. In `src/data/games.ts`, set `downloadType: 'external'` and supply the verified URL:
```typescript
downloadType: 'external',
downloadUrl: 'https://verified-partner.com/download/diwa-rich',
```
2. The button will automatically open the verified download URL in a secure new tab with an external source label.

---

### How to Update the Telegram Community URL
1. Open `src/config/site.ts`.
2. Update the `telegramUrl` property:
```typescript
telegramUrl: 'https://t.me/your_actual_channel_name',
```
This updates the floating button, header button, footer links, and game detail sidebar button across the entire website simultaneously.

---

## 🌐 Deploying to Hostinger (SPA Configuration)

RUMMY728 uses HTML5 client-side routing (`BrowserRouter`). On Hostinger (or any Apache web server), direct URL visits (like `/game/diwa-rich`) or browser page refreshes need to be redirected to `index.html`.

### Included Configuration Files
- **`public/.htaccess`**: Automatically included in the `dist/` build:
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```
- **`public/_redirects`**: For Netlify or Cloudflare Pages deployments:
```
/*    /index.html   200
```

### Steps to Deploy on Hostinger:
1. Run the production build command:
   ```bash
   npm run build
   ```
2. Open Hostinger **hPanel** and go to **File Manager** (or connect via FTP).
3. Navigate to your domain's public root folder (`public_html/`).
4. Upload all files and folders located inside the `dist/` folder (including `.htaccess`, `index.html`, `assets/`, `images/`, and `downloads/`).
5. Ensure `.htaccess` is present in `public_html/`. Your website is now live with full direct link and refresh support!

---

## 🎨 Color Palette Reference
- **Dark Navy (Header / Deep UI)**: `#191D29`
- **Electric Purple (Secondary Accent)**: `#8B35F5`
- **Magenta (Primary Accent / Borders)**: `#D900E8`
- **Gold (Highlights / Star Badges)**: `#FFB800`
- **Light Grey (Page Background)**: `#E8EAF0`
- **Pure White (Game Cards)**: `#FFFFFF`
- **Text Primary**: `#252A35`
- **Text Secondary**: `#64748B`

---

## ⚖️ Legal & Compliance
RUMMY728 is an independent discovery and informational catalog. All trademarks and brand names belong to their respective owners. Users must be 18+ years of age and comply with their local jurisdiction's skill gaming laws.
