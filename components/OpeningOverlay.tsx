
import React from 'react';
import { WEDDING_DATA } from '../constants';

interface OpeningOverlayProps {
  onOpen: () => void;
}

export const OpeningOverlay: React.FC<OpeningOverlayProps> = ({ onOpen }) => {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#5d4037] text-white p-6">
      <div className="absolute inset-0 opacity-20 pointer-events-none overflow-hidden">
         <img src="https://www.transparenttextures.com/patterns/batik-fractal.png" className="w-full h-full object-cover" alt="pattern" />
      </div>
      
      <div className="text-center space-y-8 animate-fadeIn max-w-lg z-10">
        <div className="mb-4">
          <span className="text-gold uppercase tracking-[0.3em] text-sm block mb-2">The Wedding Of</span>
          <h1 className="text-5xl md:text-7xl font-serif-elegant font-bold">
            {WEDDING_DATA.groom.nickname} & {WEDDING_DATA.bride.nickname.split(' ')[0]}
          </h1>
        </div>

        <div className="w-32 h-32 mx-auto relative group">
           {/* Gunungan Silhouette or Batik Circle */}
           <div className="absolute inset-0 border-2 border-[#c5a059] rounded-full animate-spin-slow"></div>
           <div className="absolute inset-2 border border-[#c5a059]/40 rounded-full animate-pulse"></div>
           <div className="absolute inset-0 flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-16 h-16 fill-[#c5a059]">
                 <path d="M50 5 L90 95 L10 95 Z" />
                 <path d="M50 15 L80 85 L20 85 Z" opacity="0.5" />
              </svg>
           </div>
        </div>

        <div className="italic text-lg md:text-xl font-serif opacity-90">
          "Assalamu’alaikum Warahmatullahi Wabarakatuh"
        </div>

        <div className="space-y-4">
          <p className="text-sm tracking-widest text-gold uppercase">Kepada Bapak/Ibu/Saudara/i</p>
          <p className="text-xl font-bold border-b border-[#c5a059]/30 pb-2">Tamu Kehormatan</p>
          <p className="text-xs opacity-70 italic">Kami mengundang Anda untuk hadir dalam momen bahagia kami.</p>
        </div>

        <button 
          onClick={onOpen}
          className="mt-8 px-10 py-3 bg-[#c5a059] text-white rounded-full font-bold shadow-xl hover:bg-[#a68445] transition-all transform hover:scale-105 active:scale-95"
        >
          Buka Undangan
        </button>
      </div>
      
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 1.5s ease-out forwards;
        }
        .animate-spin-slow {
          animation: spin 10s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};
