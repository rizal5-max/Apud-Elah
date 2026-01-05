
import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Props {
  name: string;
  parents: string;
  image: string;
  side: 'left' | 'right';
}

const ProfileCard: React.FC<Props> = ({ name, parents, image, side }) => {
  const [imgError, setImgError] = useState(false);

  const MDiv = motion.div as any;
  const MImg = motion.img as any;

  return (
    <MDiv
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center space-y-6 md:space-y-8 w-full"
    >
      <div className="relative">
        {/* Elegant Frame */}
        <MDiv 
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -inset-3 md:-inset-4 border border-[#d4af37]/25 rounded-full"
        ></MDiv>
        
        <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full overflow-hidden border-[6px] md:border-[8px] border-white shadow-2xl z-10 relative bg-gray-50 flex items-center justify-center">
          {imgError ? (
            <div className="text-center p-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-[#d4af37]/30 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
          ) : (
            <MImg 
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6 }}
              src={image} 
              alt={name} 
              onError={() => setImgError(true)}
              className="w-full h-full object-cover grayscale-[10%] hover:grayscale-0 transition-all duration-700" 
            />
          )}
        </div>

        {/* Decoration badge */}
        <div className={`absolute bottom-2 ${side === 'left' ? '-right-1 md:-right-2' : '-left-1 md:-left-2'} z-20 bg-white px-3 md:px-4 py-1 rounded-full shadow-md border border-[#d4af37]/20`}>
          <p className="font-cinzel text-[8px] md:text-[10px] tracking-widest text-[#d4af37] font-bold">
            {side === 'left' ? 'Groom' : 'Bride'}
          </p>
        </div>
      </div>

      <div className="text-center space-y-2 md:space-y-3 px-4 max-w-xs md:max-w-sm">
        <h3 className="font-playfair text-2xl md:text-3xl font-bold text-gray-800 tracking-tight leading-tight">
          {name}
        </h3>
        <div className="w-8 h-px bg-[#d4af37]/40 mx-auto"></div>
        <p className="font-montserrat text-[10px] md:text-[11px] text-gray-400 leading-relaxed px-2 uppercase tracking-[0.1em]">
          {parents}
        </p>
      </div>
    </MDiv>
  );
};

export default ProfileCard;
