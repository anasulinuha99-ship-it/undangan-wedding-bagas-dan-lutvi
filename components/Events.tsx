
import React from 'react';
import { WEDDING_DATA } from '../constants';

export const Events: React.FC = () => {
  const EventBox = ({ title, data }: { title: string; data: any }) => (
    <div className="flex-1 bg-white p-8 rounded-2xl shadow-lg border border-[#c5a059]/10 relative group hover:border-[#c5a059]/40 transition-all duration-500">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </div>
      
      <h3 className="text-2xl font-serif-elegant font-bold text-gold mb-6 border-b-2 border-gold/10 pb-2 inline-block">{title}</h3>
      
      <div className="space-y-6">
        <div className="flex items-start gap-4">
           <div className="bg-[#c5a059]/10 p-2 rounded-lg text-gold">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
             </svg>
           </div>
           <div>
             <p className="text-xs uppercase tracking-widest font-bold text-[#5d4037]/40">Waktu</p>
             <p className="font-semibold text-[#5d4037]">{data.time}</p>
           </div>
        </div>

        <div className="flex items-start gap-4">
           <div className="bg-[#c5a059]/10 p-2 rounded-lg text-gold">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
             </svg>
           </div>
           <div>
             <p className="text-xs uppercase tracking-widest font-bold text-[#5d4037]/40">Lokasi</p>
             <p className="font-semibold text-[#5d4037]">{data.location}</p>
             <p className="text-xs text-[#5d4037]/70 mt-1">{data.address}</p>
           </div>
        </div>
      </div>
    </div>
  );

  return (
    <section className="py-20 px-6 bg-[#800000]/5 border-y border-[#c5a059]/10">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-serif-elegant text-[#5d4037]">Rangkaian Acara</h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full"></div>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          <EventBox title="Akad Nikah" data={WEDDING_DATA.akad} />
          <EventBox title="Resepsi" data={WEDDING_DATA.resepsi} />
        </div>
      </div>
    </section>
  );
};
