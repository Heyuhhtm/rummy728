export type GameCategory = 
  | 'All Games'
  | 'Rummy Games'
  | 'Card Games'
  | 'Slot Games'
  | 'Latest Games'
  | 'Other Games';

export type DownloadType = 'local' | 'external' | 'unavailable';

export interface GameScreenshot {
  url: string;
  caption?: string;
}

export interface GameFaq {
  question: string;
  answer: string;
}

export interface Game {
  id: string;
  name: string;
  slug: string;
  description: string;
  fullDescription?: string;
  category: GameCategory;
  image: string;
  screenshots?: GameScreenshot[];
  version?: string;
  appSize?: string;
  developer?: string;
  updatedAt?: string;
  downloadUrl?: string;
  localApkPath?: string;
  downloadType: DownloadType;
  features?: string[];
  tags?: string[];
  isNew?: boolean;
  isFeatured?: boolean;
  rating?: number; // genuine rating only when available
  reviewCount?: number;
  published: boolean;
  faqs?: GameFaq[];
  packageName?: string;
  minAndroidVersion?: string;
}

export interface FilterOptions {
  category: GameCategory;
  searchQuery: string;
  sortBy: 'latest' | 'alphabetical' | 'popular';
}

