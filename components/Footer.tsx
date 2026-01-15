
import React from 'react';
import { WEDDING_DATA } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="py-20 px-6 text-center space-y-12 bg-pattern">
      <div className="space-y-6">
        <div className="flex justify-center items-center gap-4">
           <div className="h-[1px] w-12 bg-gold"></div>
           <svg viewBox="0 0 100 100" className="w-8 h-8 fill-gold">
             <path d="M50 5 L90 95 L10 95 Z" />
           </svg>
           <div className="h-[1px] w-12 bg-gold"></div>
        </div>

        <p className="max-w-lg mx-auto text-sm leading-relaxed text-[#5d4037]/80">
          Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada kedua mempelai.
        </p>
        
        <p className="italic font-serif-elegant text-lg text-[#5d4037]">
          "Mugi Gusti paring berkah lan rahayu ing sak laminipun."
        </p>

        <p className="text-sm font-bold text-[#5d4037]/60">
          Hormat kami yang mengundang,
        </p>
        
        <div className="text-4xl font-script text-gold">
           Keluarga Besar {WEDDING_DATA.groom.fatherName} & {WEDDING_DATA.bride.fatherName}
        </div>
      </div>

      <div className="pt-20 border-t border-[#c5a059]/10 text-[10px] uppercase tracking-[0.3em] text-[#5d4037]/40">
        Made with Love &bull; Arunika Digital Invitation &copy; 2025
      </div>
    </footer>
  );
};
