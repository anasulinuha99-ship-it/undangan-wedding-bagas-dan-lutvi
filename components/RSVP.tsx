
import React, { useState } from 'react';

interface RSVPProps {
  onAddComment: (comment: { name: string; message: string; status: 'Hadir' | 'Tidak Hadir' | 'Masih Ragu' }) => void;
}

export const RSVP: React.FC<RSVPProps> = ({ onAddComment }) => {
  const [formData, setFormData] = useState({
    name: '',
    status: 'Hadir' as 'Hadir' | 'Tidak Hadir' | 'Masih Ragu',
    guests: '1',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddComment({
      name: formData.name,
      message: formData.message || "Semoga menjadi keluarga bahagia.",
      status: formData.status
    });
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', status: 'Hadir', guests: '1', message: '' });
    }, 5000);
  };

  return (
    <section id="rsvp" className="py-20 px-6 bg-[#800000]/5">
      <div className="max-w-2xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-2xl relative border border-[#c5a059]/20">
        {/* Batik Corner Decoration */}
        <div className="absolute top-0 left-0 w-24 h-24 opacity-10 pointer-events-none">
           <img src="https://www.transparenttextures.com/patterns/batik-fractal.png" alt="pattern" />
        </div>
        
        <div className="text-center mb-10">
          <h2 className="text-3xl font-serif-elegant font-bold text-[#5d4037] mb-2">Konfirmasi Kehadiran</h2>
          <p className="text-sm text-[#5d4037]/60 italic font-serif">Mohon konfirmasi kehadiran Anda melalui form di bawah ini.</p>
        </div>

        {submitted ? (
          <div className="text-center py-10 space-y-4 animate-bounce">
             <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-green-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
             </div>
             <p className="text-xl font-bold text-green-700">Matur Nuwun!</p>
             <p className="text-sm text-[#5d4037]/70">Konfirmasi dan doa restu Anda telah kami terima.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-bold text-[#800000]/70">Nama Lengkap</label>
              <input 
                required
                type="text" 
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#c5a059] outline-none transition-all focus:ring-2 focus:ring-[#c5a059]/20"
                placeholder="Tuliskan nama Anda..."
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-[#800000]/70">Status Kehadiran</label>
                <select 
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#c5a059] outline-none transition-all"
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value as any})}
                >
                  <option value="Hadir">Insya Allah Hadir</option>
                  <option value="Tidak Hadir">Mohon Maaf, Tidak Bisa Hadir</option>
                  <option value="Masih Ragu">Masih Ragu</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-[#800000]/70">Jumlah Tamu</label>
                <select 
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#c5a059] outline-none transition-all"
                  value={formData.guests}
                  onChange={(e) => setFormData({...formData, guests: e.target.value})}
                >
                  <option value="1">1 Orang</option>
                  <option value="2">2 Orang</option>
                  <option value="Lebih">Keluarga (Lebih dari 2)</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-bold text-[#800000]/70">Pesan/Doa Restu</label>
              <textarea 
                rows={4}
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#c5a059] outline-none transition-all resize-none"
                placeholder="Berikan doa terbaik Anda untuk kedua mempelai..."
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              ></textarea>
            </div>

            <button 
              type="submit"
              className="w-full py-4 bg-[#800000] text-[#f9e2af] rounded-xl font-bold shadow-xl hover:bg-[#a00000] transition-all transform hover:scale-[1.01] active:scale-95 border border-[#c5a059]/40 uppercase tracking-widest"
            >
              Kirim Konfirmasi
            </button>
          </form>
        )}
      </div>
    </section>
  );
};
