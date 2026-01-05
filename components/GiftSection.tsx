
import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Props {
  theme: 'light' | 'dark';
}

const GiftSection: React.FC<Props> = ({ theme }) => {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const accounts = [
    { id: 'dana', bank: 'DANA', number: '088290580591', owner: 'Mahfud yanto' },
    { id: 'mandiri', bank: 'BANK MANDIRI', number: '1630005083848', owner: 'ELAH LAELAH' }
  ];

  const MDiv = motion.div as any;

  return (
    <section className={`py-24 transition-colors duration-500 ${theme === 'dark' ? 'bg-[#1a1a1a]' : 'bg-[#fdfbf7]'}`}>
      <div className="container mx-auto px-4 max-w-xl">
        <MDiv
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className={`p-12 rounded-[3rem] shadow-2xl border text-center space-y-8 transition-colors duration-500 ${theme === 'dark' ? 'bg-[#1e1e1e] border-[#d4af37]/20 shadow-black/40' : 'bg-white border-[#d4af37]/10'}`}
        >
          <MDiv 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 1 }}
            className="space-y-4"
          >
            <h2 className="font-vibes text-5xl text-[#d4af37]">Kado Digital</h2>
            <p className={`font-playfair italic px-4 transition-colors duration-500 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun jika Anda ingin memberi kado, Anda dapat mengirimkannya melalui:</p>
          </MDiv>

          <div className="space-y-6">
            {accounts.map((acc, index) => (
              <MDiv 
                key={acc.id} 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + (index * 0.2), duration: 1 }}
                className={`p-6 rounded-3xl border border-dashed space-y-3 transition-colors duration-500 ${theme === 'dark' ? 'bg-[#262626] border-[#d4af37]/40' : 'bg-[#fdfbf7] border-[#d4af37]/30'}`}
              >
                <p className={`font-montserrat font-bold text-lg transition-colors duration-500 ${theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}`}>{acc.bank}</p>
                <p className="font-montserrat text-2xl font-light tracking-widest text-[#d4af37]">{acc.number}</p>
                <p className={`font-montserrat text-xs uppercase tracking-widest transition-colors duration-500 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>A/N {acc.owner}</p>
                
                <button
                  onClick={() => handleCopy(acc.number, acc.id)}
                  className={`mt-4 px-6 py-2 border rounded-full font-montserrat text-[10px] uppercase tracking-widest shadow-sm transition-all ${theme === 'dark' ? 'bg-[#1e1e1e] border-[#d4af37]/40 text-[#d4af37] hover:bg-[#d4af37] hover:text-[#1e1e1e]' : 'bg-white border-[#d4af37]/30 text-[#d4af37] hover:bg-[#d4af37] hover:text-white'}`}
                >
                  {copied === acc.id ? 'Tersalin!' : 'Salin Nomor'}
                </button>
              </MDiv>
            ))}
          </div>

          <MDiv 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1, duration: 1 }}
            className="pt-4"
          >
            <p className={`font-montserrat text-[10px] uppercase tracking-widest transition-colors duration-500 ${theme === 'dark' ? 'text-gray-600' : 'text-gray-400'}`}>Atas perhatiannya kami ucapkan terima kasih</p>
          </MDiv>
        </MDiv>
      </div>
    </section>
  );
};

export default GiftSection;
