
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wish } from '../types';
import { generateWeddingWish } from '../services/geminiService';

interface Props {
  guestName: string;
}

const WishWall: React.FC<Props> = ({ guestName }) => {
  const [wishes, setWishes] = useState<Wish[]>([
    { id: '1', name: 'Zall Digital', message: 'Selamat Menempuh Hidup Baru Mahfud & Elah! Semoga sakinah mawaddah warahmah.', date: '01/02/2026' }
  ]);
  const [name, setName] = useState(guestName);
  const [message, setMessage] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleAddWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const newWish: Wish = {
      id: Date.now().toString(),
      name,
      message,
      date: new Date().toLocaleDateString('id-ID')
    };

    setWishes([newWish, ...wishes]);
    setMessage('');
  };

  const handleAIGenerate = async () => {
    if (!name.trim()) return;
    setIsGenerating(true);
    const aiWish = await generateWeddingWish(name);
    setMessage(aiWish);
    setIsGenerating(false);
  };

  // Fix: Using any casting for motion components to resolve type mismatch errors
  const MDiv = motion.div as any;
  const MButton = motion.button as any;

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div className="w-full h-full bg-[url('https://www.transparenttextures.com/patterns/fancy-pants.png')]"></div>
      </div>

      <div className="container mx-auto px-4 max-w-2xl relative z-10">
        <MDiv
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-vibes text-5xl text-[#d4af37] mb-2">Ucapan & Doa</h2>
          <p className="font-playfair text-gray-500 italic tracking-wide">Tinggalkan pesan cinta untuk kedua mempelai</p>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto mt-6"></div>
        </MDiv>

        {/* Form area with glass effect */}
        <MDiv 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass p-8 rounded-3xl shadow-xl mb-12"
        >
          <form onSubmit={handleAddWish} className="space-y-5">
            <div>
              <input 
                type="text" 
                value={name} 
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white/50 border border-gray-100 p-4 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#d4af37] transition-all font-montserrat text-sm"
                placeholder="Nama Anda"
              />
            </div>
            <div className="relative">
              <textarea 
                rows={3}
                value={message} 
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-white/50 border border-gray-100 p-4 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#d4af37] transition-all font-montserrat text-sm resize-none"
                placeholder="Tulis ucapan..."
              />
              <button
                type="button"
                onClick={handleAIGenerate}
                disabled={isGenerating || !name.trim()}
                className="absolute right-3 bottom-3 flex items-center gap-2 px-3 py-1.5 bg-[#d4af37] text-white rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-[#b8962d] transition-all disabled:opacity-30 shadow-sm"
              >
                {isGenerating ? (
                  <span className="flex items-center gap-1">
                    <svg className="animate-spin h-3 w-3 text-white" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Mengetik...
                  </span>
                ) : (
                  <>🪄 Bantu Tulis</>
                )}
              </button>
            </div>
            <MButton 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full py-4 bg-[#d4af37] text-white font-montserrat text-xs uppercase tracking-[0.2em] font-bold rounded-xl shadow-lg hover:bg-[#b8962d] transition-all"
            >
              Kirim Pesan
            </MButton>
          </form>
        </MDiv>

        {/* Feed area */}
        <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
          <AnimatePresence initial={false}>
            {wishes.map((wish) => (
              <MDiv
                key={wish.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white p-5 rounded-2xl border border-gray-50 shadow-sm hover:border-[#d4af37]/20 transition-all group"
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-playfair font-bold text-gray-700 text-sm group-hover:text-[#d4af37] transition-colors">{wish.name}</h4>
                  <span className="text-[9px] text-gray-300 font-montserrat uppercase tracking-tighter">{wish.date}</span>
                </div>
                <p className="font-montserrat text-xs text-gray-500 leading-relaxed">
                  {wish.message}
                </p>
              </MDiv>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default WishWall;
