
import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Props {
  name: string;
  parents: string;
  image: string;
  side: 'left' | 'right';
  theme: 'light' | 'dark';
}

const ProfileCard: React.FC<Props> = ({ name, parents, image, side, theme }) => {
  const [imgError, setImgError] = useState(false);

  const MDiv = motion.div as any;
  const MImg = motion.img as any;

  return (
    <MDiv
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="flex flex-col items-center space-y-8 w-full gpu"
    >
      <div className="relative">
        <MDiv 
          className="absolute -inset-4 md:-inset-6 border border-[#d4af37]/20 rounded-full animate-gold-rotate gpu"
        ></MDiv>
        
        <div className={`w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full overflow-hidden border-[8px] md:border-[12px] shadow-2xl z-10 relative transition-colors duration-500 ${theme === 'dark' ? 'bg-[#262626] border-[#1e1e1e]' : 'bg-[#faf9f6] border-white'}`}>
          {imgError ? (
            <div className="flex items-center justify-center w-full h-full">
              <span className="font-vibes text-4xl text-[#d4af37]/20">{name[0]}</span>
            </div>
          ) : (
            <MImg 
              whileHover={{ scale: 1.05 }}
              src={image} 
              alt={name} 
              loading="lazy"
              decoding="async"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-transform duration-700 ease-out" 
            />
          )}
        </div>

        <div className={`absolute bottom-4 ${side === 'left' ? '-right-2' : '-left-2'} z-20 glass-card px-4 py-1.5 rounded-full shadow-lg transition-colors duration-500 ${theme === 'dark' ? 'bg-[#1e1e1e]/90 border-[#d4af37]/40' : 'bg-white/80 border-[#d4af37]/10'}`}>
          <p className="font-cinzel text-[10px] tracking-[0.2em] text-[#d4af37] font-bold">
            {side === 'left' ? 'MEMPELAI PRIA' : 'MEMPELAI WANITA'}
          </p>
        </div>
      </div>

      <div className="text-center space-y-3 px-4 max-w-sm">
        <h3 className={`font-playfair text-3xl md:text-4xl font-bold tracking-tight leading-tight transition-colors duration-500 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
          {name}
        </h3>
        <div className="w-12 h-px bg-[#d4af37]/40 mx-auto"></div>
        <p className={`font-montserrat text-xs md:text-sm leading-relaxed font-medium uppercase tracking-wider transition-colors duration-500 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'}`}>
          {parents}
        </p>
      </div>
    </MDiv>
  );
};

export default ProfileCard;
