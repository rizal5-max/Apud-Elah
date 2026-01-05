
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface Props {
  theme: 'light' | 'dark';
}

const EventSection: React.FC<Props> = ({ theme }) => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const yBackground = useTransform(scrollYProgress, [0, 1], [-20, 20]);

  const mapUrl = "https://maps.app.goo.gl/iCsM76F7SaU4K9MZ9";

  const events = [
    {
      title: "Akad Nikah",
      date: "Minggu, 01 Februari 2026",
      time: "09:00 WIB - Selesai",
      location: "Kediaman Mempelai Wanita",
      address: "Kp. Kwaron Rt 022/001 Ds. Julang kec. cikande",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#d4af37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      )
    },
    {
      title: "Resepsi Nikah",
      date: "Minggu, 01 Februari 2026",
      time: "10:00 WIB - Selesai",
      location: "Kediaman Mempelai Wanita",
      address: "Kp. Kwaron Rt 022/001 Ds. Julang kec. cikande",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#d4af37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
        </svg>
      )
    }
  ];

  const MDiv = motion.div as any;
  const MA = motion.a as any;

  return (
    <section ref={containerRef} className={`py-24 relative overflow-hidden gpu-accel transition-colors duration-500 ${theme === 'dark' ? 'bg-[#121212]' : 'bg-[#fdfbf7]'}`}>
      <MDiv 
        className="absolute inset-0 z-0 flex items-center justify-center opacity-[0.05]"
        style={{ y: yBackground } as any}
      >
        <img 
          src="https://images.unsplash.com/photo-1519225495810-7512332150fe?auto=format&fit=crop&q=80&w=1200" 
          className="w-full h-full object-cover scale-110"
          alt=""
          loading="lazy"
        />
      </MDiv>

      <div className="container mx-auto px-4 relative z-10">
        <MDiv
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <h2 className="font-vibes text-5xl text-[#d4af37] mb-4">Acara</h2>
          <p className={`font-playfair italic max-w-lg mx-auto transition-colors duration-500 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>Insya Allah, acara akan diselenggarakan pada:</p>
        </MDiv>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {events.map((event, index) => (
            <MDiv
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.1, duration: 0.8, ease: "easeOut" }}
              className={`p-10 rounded-3xl shadow-xl border flex flex-col items-center text-center space-y-4 hover:shadow-2xl transition-all group gpu-accel ${theme === 'dark' ? 'bg-[#1e1e1e] border-[#d4af37]/20 shadow-black/40' : 'bg-white/90 border-[#d4af37]/10'}`}
            >
              <MDiv 
                whileHover={{ rotate: 10 }}
                className={`p-5 rounded-full transition-all duration-300 ${theme === 'dark' ? 'bg-[#262626]' : 'bg-[#fdfbf7]'}`}
              >
                {event.icon}
              </MDiv>
              <h3 className="font-playfair text-3xl font-bold text-[#d4af37] pt-2">{event.title}</h3>
              <div className="w-10 h-px bg-[#d4af37]/30"></div>
              <div className="space-y-1">
                <p className={`font-montserrat font-bold transition-colors duration-500 ${theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}`}>{event.date}</p>
                <p className={`font-montserrat text-sm transition-colors duration-500 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'}`}>{event.time}</p>
              </div>
              <div className="space-y-1 pt-2">
                <p className={`font-playfair font-bold transition-colors duration-500 ${theme === 'dark' ? 'text-gray-100' : 'text-gray-800'}`}>{event.location}</p>
                <p className={`font-montserrat text-xs leading-relaxed px-4 transition-colors duration-500 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'}`}>{event.address}</p>
              </div>

              <MA
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={mapUrl}
                target="_blank"
                rel="noreferrer"
                className={`mt-6 px-6 py-2 border-2 rounded-full font-montserrat text-xs uppercase tracking-widest transition-all flex items-center gap-2 ${theme === 'dark' ? 'border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-[#121212]' : 'border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-white'}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Lihat Lokasi
              </MA>
            </MDiv>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventSection;
