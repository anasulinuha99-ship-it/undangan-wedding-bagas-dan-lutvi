
import React from 'react';
import { WEDDING_DATA } from '../constants';

export const Profile: React.FC = () => {
  const Card = ({ person, isGroom }: { person: any; isGroom: boolean }) => (
    <div className={`flex flex-col items-center text-center space-y-4 px-6 ${isGroom ? 'md:order-1' : 'md:order-3'}`}>
      <div className="relative mb-4">
        <div className="w-16 h-16 flex items-center justify-center text-gold opacity-30">
           <svg viewBox="0 0 100 100" className="fill-current">
              <path d="M50 5 L95 50 L50 95 L5 50 Z" />
           </svg>
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
           <span className="text-3xl font-script text-gold">{person.nickname.charAt(0)}</span>
        </div>
      </div>
      
      <div className="space-y-2">
        <h3 className="text-3xl font-serif-elegant font-bold text-[#5d4037]">{person.fullName}</h3>
        <div className="flex flex-col items-center">
          <p className="text-xs text-[#5d4037]/60 italic uppercase tracking-widest mb-1">Putra {isGroom ? '' : 'i'} dari</p>
          <div className="w-8 h-[1px] bg-gold/30 mb-2"></div>
          <p className="text-lg font-serif text-[#5d4037]/90">{person.fatherName}</p>
          <p className="text-lg font-serif text-[#5d4037]/90">{person.motherName}</p>
        </div>
      </div>
    </div>
  );

  return (
    <section className="py-24 px-6 space-y-20 bg-pattern">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-serif-elegant text-[#5d4037]">Mempelai Berbahagia</h2>
        <div className="w-16 h-[2px] bg-gold mx-auto"></div>
        <p className="max-w-xl mx-auto text-sm leading-relaxed text-[#5d4037]/70 italic font-serif">
          Atas izin dan ridho Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk menyaksikan pengikraran janji suci kami.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 items-start gap-12">
        <Card person={WEDDING_DATA.groom} isGroom={true} />
        
        <div className="md:order-2 flex flex-col items-center py-8">
           <div className="w-[1px] h-16 bg-gold/20"></div>
           <span className="text-7xl font-script text-gold my-4 animate-pulse">&</span>
           <div className="w-[1px] h-16 bg-gold/20"></div>
        </div>

        <Card person={WEDDING_DATA.bride} isGroom={false} />
      </div>
    </section>
  );
};
