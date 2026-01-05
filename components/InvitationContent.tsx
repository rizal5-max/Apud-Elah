
import React from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import Countdown from './Countdown';
import ProfileCard from './ProfileCard';
import EventSection from './EventSection';
import WishWall from './WishWall';
import GiftSection from './GiftSection';

interface Props {
  guestName: string;
}

const InvitationContent: React.FC<Props> = ({ guestName }) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const yHero = useTransform(scrollYProgress, [0, 0.5], [0, 150]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  // Fix: Removed explicit Variants type which was causing a missing export error
  const itemVariants = {
    hidden: { y: 30, opacity: 0, filter: "blur(5px)" },
    visible: {
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        duration: 1,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  // Google Drive Image ID for Groom (Mahfud)
  const groomImageId = "1yy19fZUoFYiMimtfCzbkuS62vuBqbWio";
  const groomImageUrl = `https://drive.google.com/thumbnail?id=${groomImageId}&sz=w1000`;

  // Google Drive Image ID for Bride (Elah)
  const brideImageId = "1SK8iwH5y4zopkvUueslrLpcpDU-7_Dnc";
  const brideImageUrl = `https://drive.google.com/thumbnail?id=${brideImageId}&sz=w1000`;

  // Fix: Using any casting for motion components to resolve type mismatch errors in the environment
  const MMain = motion.main as any;
  const MDiv = motion.div as any;
  const MImg = motion.img as any;
  const MP = motion.p as any;
  const MH1 = motion.h1 as any;
  const MH2 = motion.h2 as any;

  return (
    <MMain
      initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: 1.5, ease: [0.43, 0.13, 0.23, 0.96] }}
      className="relative w-full overflow-hidden"
    >
      {/* Scroll Progress Bar */}
      <MDiv
        className="fixed top-0 left-0 right-0 h-1 bg-[#d4af37] origin-left z-[100]"
        style={{ scaleX } as any}
      />

      {/* Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
        <MImg 
          initial={{ opacity: 0, rotate: -45 }}
          animate={{ opacity: 0.08, rotate: 0 }}
          transition={{ delay: 1, duration: 1.5 }}
          src="https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&q=80&w=400" 
          className="absolute -top-10 -left-10 w-64 md:w-80 animate-slow-float rounded-full mix-blend-multiply"
          alt=""
        />
        <MImg 
          initial={{ opacity: 0, rotate: 45 }}
          animate={{ opacity: 0.08, rotate: 0 }}
          transition={{ delay: 1.2, duration: 1.5 }}
          src="https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&q=80&w=400" 
          className="absolute -bottom-10 -right-10 w-64 md:w-80 rotate-180 animate-slow-float-delayed rounded-full mix-blend-multiply"
          alt=""
        />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center p-6 text-center overflow-hidden bg-[#faf9f6]">
        <MDiv 
          className="absolute inset-0 z-0 opacity-[0.15]"
          style={{ y: yHero } as any}
        >
          <img 
            src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1920" 
            className="w-full h-full object-cover scale-110"
            alt=""
          />
        </MDiv>
        
        <MDiv
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="z-10 space-y-8"
        >
          <MP variants={itemVariants} className="font-cinzel text-xs tracking-[0.5em] text-[#d4af37] font-bold">
            OM SWASTIASTU / ASSALAMU'ALAIKUM
          </MP>
          
          <MP variants={itemVariants} className="font-playfair text-lg md:text-xl max-w-xl mx-auto leading-relaxed italic px-4 text-gray-600">
            "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya."
          </MP>
          
          <MDiv variants={itemVariants} className="w-20 h-px bg-[#d4af37] mx-auto"></MDiv>
          
          <MH2 variants={itemVariants} className="font-cinzel text-sm tracking-[0.3em] uppercase text-gray-400">
            The Wedding Celebration of
          </MH2>
          
          <MH1 variants={itemVariants} className="font-vibes text-7xl md:text-9xl text-[#d4af37] py-2">
            Mahfud & Elah
          </MH1>
          
          <MP variants={itemVariants} className="font-montserrat text-sm tracking-[0.3em] font-medium opacity-80 uppercase">
            Minggu, 01 Februari 2026
          </MP>
          
          <MDiv variants={itemVariants} className="pt-6">
            <Countdown targetDate="2026-02-01T09:00:00" />
          </MDiv>
        </MDiv>
      </section>

      {/* Profile Section */}
      <section id="profile" className="py-24 bg-white border-y border-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <MDiv
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1 }}
            className="text-center mb-20"
          >
            <h2 className="font-vibes text-6xl text-[#d4af37] mb-6">Mempelai</h2>
            <div className="w-12 h-0.5 bg-[#d4af37]/30 mx-auto mb-6"></div>
            <p className="font-playfair text-gray-500 italic text-lg">Maha Suci Allah yang telah menciptakan makhluk-Nya berpasang-pasangan.</p>
          </MDiv>

          <div className="grid md:grid-cols-2 gap-20 md:gap-8 items-center relative">
            <ProfileCard 
              name="Mahfud yanto (Apud) Putra"
              parents="Putra ke-3 dari Bapak Suryati & Ibu Kasnah"
              image={groomImageUrl}
              side="left"
            />
            
            <MDiv 
              initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 1.2, type: "spring" }}
              className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
            >
              <div className="bg-[#faf9f6] p-4 rounded-full border border-[#d4af37]/20 shadow-xl">
                <span className="font-vibes text-6xl text-[#d4af37]">&</span>
              </div>
            </MDiv>

            <ProfileCard 
              name="ELAH LAELAH (Elah)"
              parents="Putri ke-1 dari Bapak H. Akhmad & Ibu Jarti"
              image={brideImageUrl}
              side="right"
            />
          </div>
        </div>
      </section>

      <EventSection />
      <GiftSection />
      <WishWall guestName={guestName} />

      {/* Footer */}
      <footer className="py-24 bg-[#faf9f6] text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <div className="w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <MDiv
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="space-y-8"
          >
            <p className="font-playfair text-xl italic text-gray-500 max-w-md mx-auto leading-relaxed">
              Merupakan suatu kehormatan dan kebahagiaan bagi kami sekeluarga, apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.
            </p>
            <div className="space-y-2">
              <h3 className="font-playfair text-lg text-gray-400 uppercase tracking-widest">Kami yang berbahagia,</h3>
              <h2 className="font-vibes text-6xl text-[#d4af37]">Mahfud & Elah</h2>
            </div>
            <p className="font-montserrat text-[10px] tracking-[0.4em] uppercase opacity-40 mt-16">
              Zall Digital Invitation &copy; 2026
            </p>
          </MDiv>
        </div>
      </footer>
    </MMain>
  );
};

export default InvitationContent;
