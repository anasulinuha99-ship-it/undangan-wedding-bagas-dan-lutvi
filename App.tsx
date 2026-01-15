
import React, { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { Profile } from './components/Profile';
import { Events } from './components/Events';
import { LocationMap } from './components/LocationMap';
import { Countdown } from './components/Countdown';
import { Guestbook } from './components/Guestbook';
import { Footer } from './components/Footer';
import { OpeningOverlay } from './components/OpeningOverlay';
import { MusicPlayer } from './components/MusicPlayer';
import { Comment } from './types';
import { INITIAL_COMMENTS } from './constants';

const App: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [comments] = useState<Comment[]>(INITIAL_COMMENTS);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenInvitation = () => {
    setIsOpen(true);
    setTimeout(() => window.scrollTo(0, 0), 0);
  };

  if (!isOpen) {
    return <OpeningOverlay onOpen={handleOpenInvitation} />;
  }

  return (
    <div className="min-h-screen bg-[#fdfbf7] relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-0 bg-[url('https://www.transparenttextures.com/patterns/batik-fractal.png')]"></div>
      
      <MusicPlayer />
      
      <div className="relative z-10 max-w-4xl mx-auto bg-white/95 shadow-[0_0_50px_rgba(0,0,0,0.1)] border-x-4 border-double border-[#c5a059]/30">
        <Hero />
        <div className="relative">
           <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-[#c5a059]/10 to-transparent"></div>
           <Countdown />
           <Profile />
        </div>
        <Events />
        <LocationMap />
        <Guestbook comments={comments} />
        <Footer />
      </div>

      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 bg-[#800000] text-[#f9e2af] p-3 rounded-full shadow-2xl hover:bg-[#a00000] transition-all transform hover:scale-110 z-50 border border-[#c5a059]/50"
          aria-label="Kembali ke atas"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      )}
    </div>
  );
};

export default App;
