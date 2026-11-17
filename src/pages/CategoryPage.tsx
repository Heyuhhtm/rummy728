import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { gamesData } from '../data/games';
import type { GameCategory } from '../types/game';
import { GameGrid } from '../components/GameGrid';
import { Breadcrumb } from '../components/Breadcrumb';
import { ArrowLeft } from 'lucide-react';

const categoryMap: Record<string, { category: GameCategory; title: string; desc: string }> = {
  'rummy-games': {
    category: 'Rummy Games',
    title: 'Rummy Gaming Applications',
    desc: 'Browse top Indian and classic 13-card rummy titles with seamless multiplayer tables and tournament rooms.',
  },
  'card-games': {
    category: 'Card Games',
    title: 'Card Gaming Applications',
    desc: 'Discover classic and competitive mobile card applications, including Teen Patti, poker, and speed rounds.',
  },
  'slot-games': {
    category: 'Slot Games',
    title: 'Slot & Wheel Gaming Applications',
    desc: 'Explore thrilling slot machine simulations, fortune spin wheels, and lucky number mobile games.',
  },
  'latest-games': {
    category: 'Latest Games',
    title: 'Latest Released Gaming Applications',
    desc: 'Newly released and freshly updated gaming applications featuring the newest graphics and features.',
  },
  'other-games': {
    category: 'Other Games',
    title: 'Casual & Prediction Gaming Applications',
    desc: 'Discover dice rolls, prediction rounds, and unique casual card hybrids for Android.',
  },
};

export const CategoryPage: React.FC = () => {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const meta = categorySlug ? categoryMap[categorySlug.toLowerCase()] : undefined;

  const games = useMemo(() => {
    if (!meta) return [];
    if (meta.category === 'Latest Games') {
      return gamesData.filter((g) => g.published && (g.isNew || g.category === 'Latest Games'));
    }
    return gamesData.filter((g) => g.published && g.category === meta.category);
  }, [meta]);

  if (!meta) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-2xl p-8 border border-gray-200 border-b-4 border-b-[#D900E8]">
          <h1 className="text-xl font-bold text-[#252A35]">Category Not Found</h1>
          <p className="text-xs text-gray-500 mt-2">The selected category does not exist.</p>
          <Link
            to="/all-games"
            className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#191D29] text-white hover:bg-[#8B35F5]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to All Games</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <Breadcrumb
        items={[
          { label: 'All Games', path: '/all-games' },
          { label: meta.title },
        ]}
      />

      <div className="mt-4 mb-8 bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 border-b-4 border-b-[#D900E8] shadow-sm">
        <span className="text-xs font-extrabold uppercase tracking-widest text-[#D900E8]">
          Category Discovery
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-[#252A35] mt-1">
          {meta.title}
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 mt-2 max-w-2xl leading-relaxed">
          {meta.desc}
        </p>
      </div>

      <GameGrid games={games} initialCount={20} showLoadMore={false} />
    </div>
  );
};
