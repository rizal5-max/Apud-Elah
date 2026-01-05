
import React from 'react';
import { motion } from 'framer-motion';

interface Props {
  theme: 'light' | 'dark';
}

const FloatingNav: React.FC<Props> = ({ theme }) => {
  // Cast motion.div to any to avoid strict typing issues
  const MDiv = motion.div as any;

  const navItems = [
    { id: 'home', icon: '🏠' },
    { id: 'couple', icon: '👫' },
    { id: 'event', icon: '🗓️' },
    { id: 'gallery', icon: '🖼️' },
    { id: 'rsvp', icon: '✍️' }
  ];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MDiv 
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100]"
    >
      <div className={`flex items-center gap-2 px-4 py-3 rounded-full shadow-2xl border backdrop-blur-md transition-colors duration-500 ${theme === 'dark' ? 'bg-[#1e1e1e]/90 border-[#d4af37]/40' : 'bg-white/90 border-[#d4af37]/20'}`}>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#d4af37]/10 transition-all text-lg"
          >
            {item.icon}
          </button>
        ))}
      </div>
    </MDiv>
  );
};

export default FloatingNav;
