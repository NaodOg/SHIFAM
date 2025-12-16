import React, { ReactNode } from 'react';
import Navbar from '../components/Navbar';
import { Footer7 } from '../components/ui/footer-7';

interface MainLayoutProps {
  children: ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer7 />
    </div>
  );
};

export default MainLayout;