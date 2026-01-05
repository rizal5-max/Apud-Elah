
import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Props {
  theme: 'light' | 'dark';
}

const RSVPSection: React.FC<Props> = ({ theme }) => {
  const [form, setForm] = useState({ name: '', attendance: 'hadir', guests: '1' });
  const [submitted, setSubmitted] = useState(false);

  // Cast motion.div to any to avoid strict typing issues
  const MDiv = motion.div as any;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Logic simpan data bisa ditambahkan di sini
  };

  return (
    <section className={`py-24 transition-colors duration-500 ${theme === 'dark' ? 'bg-[#1a1a1a]' : 'bg-[#faf9f6]'}`}>
      <div className="container mx-auto px-6 max-w-xl">
        <MDiv
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`p-10 rounded-3xl shadow-xl border ${theme === 'dark' ? 'bg-[#1e1e1e] border-[#d4af37]/20 shadow-black/40' : 'bg-white border-[#d4af37]/10'}`}
        >
          <div className="text-center mb-8">
            <h2 className="font-vibes text-5xl text-[#d4af37] mb-2">Konfirmasi Kehadiran</h2>
            <p className={`text-sm font-montserrat tracking-wider uppercase opacity-60 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>RSVP</p>
          </div>

          {submitted ? (
            <div className="text-center py-10">
              <div className="mb-4 text-[#d4af37]">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="font-playfair text-lg italic text-[#d4af37]">Terima kasih atas konfirmasinya!</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-1">
                <label className={`block text-xs font-bold tracking-widest uppercase opacity-60 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>Nama Lengkap</label>
                <input 
                  type="text" 
                  required
                  value={form.name}
                  onChange={(e) => setForm({...form, name: e.target.value})}
                  className={`w-full p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-[#d4af37] ${theme === 'dark' ? 'bg-[#262626] border-gray-700 text-white' : 'bg-white border-gray-100'}`}
                />
              </div>

              <div className="space-y-1">
                <label className={`block text-xs font-bold tracking-widest uppercase opacity-60 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>Konfirmasi Kehadiran</label>
                <select 
                  value={form.attendance}
                  onChange={(e) => setForm({...form, attendance: e.target.value})}
                  className={`w-full p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-[#d4af37] ${theme === 'dark' ? 'bg-[#262626] border-gray-700 text-white' : 'bg-white border-gray-100'}`}
                >
                  <option value="hadir">Ya, Saya Hadir</option>
                  <option value="ragu">Masih Ragu</option>
                  <option value="tidak">Maaf, Tidak Bisa Hadir</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className={`block text-xs font-bold tracking-widest uppercase opacity-60 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>Jumlah Tamu</label>
                <select 
                  value={form.guests}
                  onChange={(e) => setForm({...form, guests: e.target.value})}
                  className={`w-full p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-[#d4af37] ${theme === 'dark' ? 'bg-[#262626] border-gray-700 text-white' : 'bg-white border-gray-100'}`}
                >
                  {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n} Orang</option>)}
                </select>
              </div>

              <button 
                type="submit"
                className="w-full py-4 bg-[#d4af37] text-white font-montserrat text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-[#b8962d] transition-all"
              >
                Kirim Konfirmasi
              </button>
            </form>
          )}
        </MDiv>
      </div>
    </section>
  );
};

export default RSVPSection;
