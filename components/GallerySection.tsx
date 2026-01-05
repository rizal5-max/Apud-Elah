
import React from 'react';
import { motion } from 'framer-motion';

interface Props {
  theme: 'light' | 'dark';
}

const GallerySection: React.FC<Props> = ({ theme }) => {
  // Cast motion.div to any to avoid strict typing issues in this environment
  const MDiv = motion.div as any;

  const photos = [
    "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1519225495810-7512332150fe?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1522673607200-1648832cee98?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&q=80&w=800"
  ];

  return (
    <section className={`py-24 transition-colors duration-500 ${theme === 'dark' ? 'bg-[#121212]' : 'bg-white'}`}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-vibes text-5xl md:text-7xl text-[#d4af37] mb-4">Galeri</h2>
          <div className="w-12 h-0.5 bg-[#d4af37]/30 mx-auto mb-4"></div>
          <p className={`font-playfair italic ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>Momen indah kebahagiaan kami</p>
        </div>

        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {photos.map((src, index) => (
            <MDiv
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="overflow-hidden rounded-2xl border border-[#d4af37]/10"
            >
              <img 
                src={src} 
                alt={`Gallery ${index}`} 
                className="w-full h-auto hover:scale-110 transition-transform duration-700 cursor-pointer"
                loading="lazy"
              />
            </MDiv>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
