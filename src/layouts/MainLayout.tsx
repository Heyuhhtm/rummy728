import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { TelegramButton } from '../components/TelegramButton';

export const MainLayout: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#E8EAF0] text-[#252A35]">
      <Header />
      
      <main className="flex-grow">
        <Outlet />
      </main>

      <TelegramButton />
      <Footer />
    </div>
  );
};

