
import React from 'react';
import { WEDDING_DATA } from '../constants';

export const LocationMap: React.FC = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-serif-elegant text-[#5d4037]">Lokasi Acara</h2>
          <p className="text-sm text-[#5d4037]/70 italic">{WEDDING_DATA.resepsi.location}</p>
        </div>

        <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white h-96 relative group">
          <iframe
            src={WEDDING_DATA.mapUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            title="Location Map"
          ></iframe>
          
          <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/60 to-transparent flex justify-center">
            <a 
              href={WEDDING_DATA.googleMapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-[#c5a059] text-white rounded-full font-bold shadow-lg hover:bg-[#a68445] transition-all flex items-center gap-2 transform group-hover:scale-105"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Petunjuk Lokasi
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
