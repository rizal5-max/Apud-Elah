
import React from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import Countdown from './Countdown';
import ProfileCard from './ProfileCard';
import EventSection from './EventSection';
import WishWall from './WishWall';
import GiftSection from './GiftSection';
import RSVPSection from './RSVPSection';
import LoveStory from './LoveStory';

interface Props {
  guestName: string;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const InvitationContent: React.FC<Props> = ({ guestName, theme, onToggleTheme }) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const yHero = useTransform(scrollYProgress, [0, 0.3], [0, 30]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 15, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.215, 0.61, 0.355, 1.0]
      }
    }
  };

  const groomImageUrl = `https://drive.google.com/thumbnail?id=1yy19fZUoFYiMimtfCzbkuS62vuBqbWio&sz=w1000`;
  const brideImageUrl = `https://drive.google.com/thumbnail?id=1SK8iwH5y4zopkvUueslrLpcpDU-7_Dnc&sz=w1000`;

  const MMain = motion.main as any;
  const MDiv = motion.div as any;
  const MH1 = motion.h1 as any;
  const MH2 = motion.h2 as any;
  const MP = motion.p as any;
  const MButton = motion.button as any;

  return (
    <MMain
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`relative w-full overflow-hidden transition-colors duration-500 ${theme === 'dark' ? 'bg-[#121212]' : 'bg-[#faf9f6]'}`}
    >
      <MDiv
        className="fixed top-0 left-0 right-0 h-1 bg-[#d4af37] origin-left z-[100]"
        style={{ scaleX } as any}
      />

      {/* Theme Toggle Button */}
      <MButton
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={onToggleTheme}
        className={`fixed top-6 right-6 z-[100] w-10 h-10 flex items-center justify-center rounded-full shadow-lg border transition-all ${theme === 'dark' ? 'bg-[#1e1e1e] border-[#d4af37]/40 text-[#d4af37]' : 'bg-white border-gray-200 text-gray-600'}`}
      >
        {theme === 'dark' ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
          </svg>
        )}
      </MButton>

      <section id="home" className="relative min-h-[95vh] flex flex-col items-center justify-center p-6 text-center">
        <MDiv 
          className="absolute inset-0 z-0 opacity-[0.08]"
          style={{ y: yHero } as any}
        >
          <img 
            src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1920" 
            className="w-full h-full object-cover"
            alt="Wedding background"
            decoding="async"
          />
        </MDiv>
        
        <MDiv
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="z-10 space-y-6 md:space-y-10 max-w-3xl"
        >
          <MP variants={itemVariants} className={`font-cinzel text-[10px] md:text-xs tracking-[0.5em] text-[#d4af37] font-bold uppercase`}>
            Assalamu'alaikum Warahmatullahi Wabarakatuh
          </MP>
          
          <MP variants={itemVariants} className={`font-playfair text-lg md:text-2xl italic px-6 leading-relaxed ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
            "Dan di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu agar kamu merasa tenteram kepadanya."
          </MP>
          
          <MDiv variants={itemVariants} className="w-20 h-px bg-[#d4af37]/40 mx-auto"></MDiv>
          
          <MDiv variants={itemVariants} className="py-4">
            <MH2 className={`font-cinzel text-[11px] md:text-sm tracking-[0.4em] uppercase mb-6 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>The Wedding Celebration of</MH2>
            <MH1 className="font-vibes text-title-hero text-[#d4af37] leading-tight">
              Mahfud & Elah
            </MH1>
          </MDiv>
          
          <MP variants={itemVariants} className={`font-montserrat text-xs md:text-sm tracking-[0.3em] font-medium uppercase ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
            Minggu, 01 Februari 2026
          </MP>
          
          <MDiv variants={itemVariants} className="pt-4">
            <Countdown targetDate="2026-02-01T09:00:00" />
          </MDiv>
        </MDiv>
      </section>

      <section id="couple" className={`py-20 md:py-32 transition-colors duration-500 ${theme === 'dark' ? 'bg-[#1a1a1a]' : 'bg-white'}`}>
        <div className="container mx-auto px-6 max-w-6xl">
          <MDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16 md:mb-24"
          >
            <h2 className="font-vibes text-5xl md:text-7xl text-[#d4af37] mb-6">Mempelai</h2>
            <div className="w-16 h-0.5 bg-[#d4af37]/20 mx-auto mb-6"></div>
            <p className={`font-playfair italic text-lg max-w-lg mx-auto leading-relaxed ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
              Maha Suci Allah yang telah menciptakan makhluk-Nya berpasang-pasangan.
            </p>
          </MDiv>

          <div className="grid md:grid-cols-2 gap-20 md:gap-12 items-center relative">
            <ProfileCard 
              name="Mahfud yanto (Apud)"
              parents="Putra ke-3 dari Bapak Suryati & Ibu Kasnah"
              image={groomImageUrl}
              side="left"
              theme={theme}
            />
            
            <MDiv 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
            >
              <div className={`p-4 rounded-full border border-[#d4af37]/20 shadow-xl ${theme === 'dark' ? 'bg-[#121212]' : 'bg-[#faf9f6]'}`}>
                <span className="font-vibes text-6xl text-[#d4af37]">&</span>
              </div>
            </MDiv>

            <ProfileCard 
              name="ELAH LAELAH (Elah)"
              parents="Putri ke-1 dari Bapak H. Akhmad & Ibu Jarti"
              image={brideImageUrl}
              side="right"
              theme={theme}
            />
          </div>
        </div>
      </section>

      <LoveStory theme={theme} />
      
      <section id="event">
        <EventSection theme={theme} />
      </section>

      <GiftSection theme={theme} />
      
      <section id="rsvp">
        <RSVPSection theme={theme} />
      </section>

      <WishWall guestName={guestName} theme={theme} />

      <footer className={`py-20 md:py-32 text-center relative overflow-hidden ${theme === 'dark' ? 'bg-[#121212]' : 'bg-[#faf9f6]'}`}>
        <div className="container mx-auto px-6 relative z-10 space-y-12">
          <MDiv
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-xl mx-auto"
          >
            <p className={`font-playfair text-xl md:text-2xl italic leading-relaxed mb-12 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
              Merupakan suatu kehormatan dan kebahagiaan bagi kami sekeluarga, apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.
            </p>
            <div className="space-y-3">
              <h3 className={`font-playfair text-sm md:text-base uppercase tracking-widest font-bold ${theme === 'dark' ? 'text-gray-600' : 'text-gray-400'}`}>Kami yang berbahagia,</h3>
              <h2 className="font-vibes text-6xl text-[#d4af37]">Mahfud & Elah</h2>
            </div>
          </MDiv>
          
          <p className={`font-montserrat text-[10px] tracking-[0.5em] uppercase mt-20 opacity-60 ${theme === 'dark' ? 'text-gray-600' : 'text-gray-400'}`}>
            Zall Digital Invitation &copy; 2026
          </p>
        </div>
      </footer>
    </MMain>
  );
};

export default InvitationContent;
