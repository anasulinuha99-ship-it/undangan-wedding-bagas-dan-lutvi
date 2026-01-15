
import React from 'react';
import { TRADITIONS } from '../constants';

export const Traditions: React.FC = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-serif-elegant text-[#5d4037]">Ritual Adat Jawa</h2>
          <p className="text-sm text-[#5d4037]/60 italic font-serif">"Nguri-uri Budaya Jawi"</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TRADITIONS.map((item, idx) => (
            <div key={idx} className="bg-white p-6 rounded-xl border-l-4 border-gold shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4 mb-3">
                 <span className="text-3xl">{item.icon}</span>
                 <h4 className="text-xl font-bold text-[#5d4037]">{item.title}</h4>
              </div>
              <p className="text-sm text-[#5d4037]/70 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
