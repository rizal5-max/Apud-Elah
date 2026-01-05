
import React from 'react';
import { motion } from 'framer-motion';

interface Props {
  theme: 'light' | 'dark';
}

const LoveStory: React.FC<Props> = ({ theme }) => {
  // Cast motion.div to any to avoid strict typing issues
  const MDiv = motion.div as any;

  const story = [
    { year: "2022", title: "Pertemuan Pertama", desc: "Awal mula kita dipertemukan dalam sebuah acara keluarga teman." },
    { year: "2024", title: "Mulai Berkomitmen", desc: "Memutuskan untuk menjalani hubungan yang lebih serius." },
    { year: "2025", title: "Lamaran", desc: "Momen bahagia saat keluarga besar dipertemukan untuk meminang." },
    { year: "2026", title: "Pernikahan", desc: "Memulai babak baru sebagai pasangan suami istri yang sah." }
  ];

  return (
    <section className={`py-24 transition-colors duration-500 ${theme === 'dark' ? 'bg-[#121212]' : 'bg-white'}`}>
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="font-vibes text-5xl md:text-7xl text-[#d4af37] mb-4">Kisah Kami</h2>
          <div className="w-12 h-0.5 bg-[#d4af37]/30 mx-auto"></div>
        </div>

        <div className="relative border-l-2 border-[#d4af37]/20 ml-4 md:ml-0 md:left-1/2">
          {story.map((item, index) => (
            <MDiv 
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`mb-12 relative ${index % 2 === 0 ? 'md:left-[-400px] md:text-right' : 'md:left-[50px] md:text-left'} md:w-[350px] pl-8 md:pl-0`}
            >
              <div className="absolute left-[-9px] md:left-auto md:right-[-9px] top-1 w-4 h-4 rounded-full bg-[#d4af37] shadow-lg"></div>
              {index % 2 !== 0 && <div className="hidden md:block absolute left-[-9px] top-1 w-4 h-4 rounded-full bg-[#d4af37] shadow-lg"></div>}
              
              <span className="font-montserrat text-sm font-bold text-[#d4af37] tracking-widest">{item.year}</span>
              <h3 className={`font-playfair text-xl font-bold mt-1 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>{item.title}</h3>
              <p className={`font-montserrat text-xs mt-2 leading-relaxed ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'}`}>{item.desc}</p>
            </MDiv>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LoveStory;
