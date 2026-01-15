
import React from 'react';
import { WEDDING_DATA } from '../constants';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden bg-[#fdfbf7]">
      <div className="absolute inset-0 z-0 opacity-[0.05]">
        <img 
          src="https://www.transparenttextures.com/patterns/batik-fractal.png" 
          className="w-full h-full object-repeat"
          alt="Javanese Pattern"
        />
      </div>

      <div className="z-10 animate-slideIn space-y-6">
        <div className="flex justify-center mb-4">
           <svg viewBox="0 0 100 120" className="w-24 h-24 fill-[#800000] opacity-80">
              <path d="M50 0 L90 100 L10 100 Z M50 10 L80 90 L20 90 Z M45 100 L55 100 L55 115 L45 115 Z" />
           </svg>
        </div>

        <span className="text-[#800000] uppercase tracking-[0.5em] text-sm font-bold block mb-4">Undangan Pernikahan</span>
        
        <div className="space-y-2">
          <h1 className="text-6xl md:text-8xl font-serif-elegant font-bold text-[#5d4037] leading-tight">
            {WEDDING_DATA.groom.nickname}
          </h1>
          <div className="flex items-center justify-center gap-6">
             <div className="h-[2px] w-12 bg-gold"></div>
             <span className="text-6xl font-script text-gold">&</span>
             <div className="h-[2px] w-12 bg-gold"></div>
          </div>
          <h1 className="text-6xl md:text-8xl font-serif-elegant font-bold text-[#5d4037] leading-tight">
            {WEDDING_DATA.bride.nickname}
          </h1>
        </div>

        <div className="mt-8 pt-8 border-t border-[#c5a059]/20">
           <p className="text-2xl md:text-3xl font-serif text-[#5d4037]/90 tracking-widest">{WEDDING_DATA.date}</p>
        </div>

        <div className="max-w-md mx-auto italic text-sm text-[#5d4037]/70 px-4 leading-relaxed mt-10">
          "Tresna iku dudu amarga lathi, nanging amarga ati."
          <span className="block mt-2 font-bold text-[#800000]">Cinta itu bukan karena lisan, melainkan karena hati.</span>
        </div>
      </div>

      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slideIn {
          animation: slideIn 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </section>
  );
};
