
import React from 'react';
import { Comment } from '../types';

interface GuestbookProps {
  comments: Comment[];
}

export const Guestbook: React.FC<GuestbookProps> = ({ comments }) => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-serif-elegant font-bold text-[#5d4037]">Ucapan & Doa Restu</h2>
          <div className="w-24 h-[1px] bg-[#c5a059] mx-auto"></div>
          <p className="text-sm text-[#5d4037]/60 font-serif italic">Momen kebahagiaan kami lebih lengkap dengan doa tulus dari Anda.</p>
        </div>

        <div className="space-y-6 max-h-[600px] overflow-y-auto pr-4 custom-scrollbar">
          {comments.map((comment) => (
            <div key={comment.id} className="bg-white p-6 rounded-2xl border-l-8 border-[#c5a059] shadow-sm flex gap-6 items-start transform transition-all hover:translate-x-1">
               <div className="w-14 h-14 bg-[#800000] text-[#f9e2af] flex-shrink-0 rounded-full flex items-center justify-center font-bold text-xl shadow-md border-2 border-[#c5a059]/30">
                 {comment.name.charAt(0)}
               </div>
               <div className="flex-1 space-y-2">
                 <div className="flex items-center justify-between flex-wrap gap-2">
                    <h5 className="font-bold text-[#5d4037] text-lg">{comment.name}</h5>
                    <span className={`text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-widest ${
                      comment.status === 'Hadir' ? 'bg-green-100 text-green-700' : 
                      comment.status === 'Tidak Hadir' ? 'bg-red-100 text-red-700' : 
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {comment.status}
                    </span>
                 </div>
                 <p className="text-[#5d4037]/80 leading-relaxed italic text-sm">"{comment.message}"</p>
                 <div className="flex items-center gap-2 pt-2 opacity-40">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-[10px] uppercase font-bold tracking-tighter">
                      {comment.timestamp.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                 </div>
               </div>
            </div>
          ))}
          {comments.length === 0 && (
            <p className="text-center py-10 italic text-[#5d4037]/40">Belum ada ucapan. Jadilah yang pertama memberikan doa restu!</p>
          )}
        </div>
      </div>
      
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #c5a059;
          border-radius: 10px;
        }
      `}</style>
    </section>
  );
};
