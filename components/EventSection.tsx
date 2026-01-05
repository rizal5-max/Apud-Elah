
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const EventSection: React.FC = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const yBackground = useTransform(scrollYProgress, [0, 1], [-50, 50]);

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

  // Fix: Using any casting for motion components and styles to resolve type mismatch errors
  const MDiv = motion.div as any;
  const MA = motion.a as any;

  return (
    <section ref={containerRef} className="py-24 bg-[#fdfbf7] relative overflow-hidden">
      {/* Parallax Background Image */}
      <MDiv 
        className="absolute inset-0 z-0 flex items-center justify-center opacity-[0.05]"
        style={{ y: yBackground } as any}
      >
        <img 
          src="https://images.unsplash.com/photo-1519225495810-7512332150fe?auto=format&fit=crop&q=80&w=1200" 
          className="w-full h-full object-cover scale-125"
          alt=""
        />
      </MDiv>

      {/* Texture Background Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0">
        <svg width="100%" height="100%">
          <pattern id="pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M0 40 L40 0 M-10 10 L10 -10 M30 50 L50 30" stroke="currentColor" strokeWidth="1" fill="none" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#pattern)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <MDiv
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.2 }}
          className="text-center mb-16"
        >
          <h2 className="font-vibes text-5xl text-[#d4af37] mb-4">Acara</h2>
          <p className="font-playfair text-gray-500 italic max-w-lg mx-auto">Insya Allah, acara akan diselenggarakan pada:</p>
        </MDiv>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {events.map((event, index) => (
            <MDiv
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.3, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white/80 backdrop-blur-md p-10 rounded-3xl shadow-xl border border-[#d4af37]/10 flex flex-col items-center text-center space-y-4 hover:shadow-2xl transition-shadow group"
            >
              <MDiv 
                whileHover={{ rotate: 15 }}
                className="p-5 bg-[#fdfbf7] rounded-full group-hover:scale-110 transition-transform duration-500"
              >
                {event.icon}
              </MDiv>
              <h3 className="font-playfair text-3xl font-bold text-[#d4af37] pt-2">{event.title}</h3>
              <div className="w-10 h-px bg-[#d4af37]/30"></div>
              <div className="space-y-1">
                <p className="font-montserrat font-bold text-gray-700">{event.date}</p>
                <p className="font-montserrat text-sm text-gray-500">{event.time}</p>
              </div>
              <div className="space-y-1 pt-2">
                <p className="font-playfair font-bold text-gray-800">{event.location}</p>
                <p className="font-montserrat text-xs text-gray-500 leading-relaxed px-4">{event.address}</p>
              </div>

              <MA
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={mapUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 px-6 py-2 border-2 border-[#d4af37] text-[#d4af37] rounded-full font-montserrat text-xs uppercase tracking-widest hover:bg-[#d4af37] hover:text-white transition-all flex items-center gap-2"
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
