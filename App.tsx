
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import InvitationContent from './components/InvitationContent';

const App: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [guestName, setGuestName] = useState('Tamu Undangan');
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playPromiseRef = useRef<Promise<void> | null>(null);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const to = urlParams.get('to');
    if (to) setGuestName(to);
  }, []);

  const handleOpenInvitation = async () => {
    setIsOpen(true);
    
    // Slight delay to ensure visual transition starts
    setTimeout(async () => {
      if (audioRef.current) {
        try {
          audioRef.current.volume = 0.5;
          playPromiseRef.current = audioRef.current.play();
          await playPromiseRef.current;
          setIsAudioPlaying(true);
        } catch (error: any) {
          if (error.name !== 'AbortError') {
            console.error("Gagal memutar audio:", error);
          }
          setIsAudioPlaying(false);
        }
      }
    }, 600);
  };

  const toggleAudio = async () => {
    if (!audioRef.current) return;

    if (isAudioPlaying) {
      if (playPromiseRef.current) {
        try {
          await playPromiseRef.current;
          audioRef.current.pause();
          setIsAudioPlaying(false);
        } catch (e) {
          audioRef.current.pause();
          setIsAudioPlaying(false);
        }
      } else {
        audioRef.current.pause();
        setIsAudioPlaying(false);
      }
    } else {
      try {
        playPromiseRef.current = audioRef.current.play();
        await playPromiseRef.current;
        setIsAudioPlaying(true);
      } catch (err: any) {
        if (err.name !== 'AbortError') {
          console.error("Toggle play error:", err);
        }
        setIsAudioPlaying(false);
      }
    }
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const AUDIO_SRC = "https://cdn.pixabay.com/audio/2026/01/05/audio_b0f8c32a22.mp3";

  const MDiv = motion.div as any;
  const MButton = motion.button as any;

  return (
    <div className={`relative min-h-screen transition-colors duration-500 overflow-x-hidden ${theme === 'dark' ? 'bg-[#121212] text-white' : 'bg-[#faf9f6] text-[#4a4a4a]'} selection:bg-[#d4af37]/20`}>
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <MDiv
            key="cover"
            initial={{ opacity: 1 }}
            exit={{ 
              opacity: 0,
              y: -50,
              transition: { duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] } 
            }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black overflow-hidden gpu-accel"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center opacity-70 scale-105"
              style={{ 
                backgroundImage: 'url("https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1920")'
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/20 to-black" />

            <MDiv
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1.2 }}
              className="relative z-10 text-center p-4 w-full max-w-4xl space-y-6 md:space-y-10"
            >
              <h2 className="font-cinzel text-[10px] md:text-xs tracking-[0.5em] md:tracking-[0.8em] text-[#d4af37] uppercase">The Wedding of</h2>
              
              <div className="space-y-4">
                <h1 className="font-vibes text-6xl sm:text-7xl md:text-9xl text-white drop-shadow-2xl px-2">
                  Mahfud & Elah
                </h1>
                <p className="font-montserrat text-[9px] md:text-[10px] tracking-[0.3em] md:tracking-[0.5em] text-[#d4af37] uppercase font-semibold">
                  Minggu . 01 . 02 . 2026
                </p>
              </div>
              
              <div className="pt-4 md:pt-12 space-y-2 md:space-y-3">
                <p className="font-montserrat text-[9px] md:text-[10px] tracking-[0.2em] text-white/60 uppercase">Special Invitation to:</p>
                <p className="font-playfair text-2xl md:text-4xl font-medium text-white tracking-wide italic px-4 leading-tight">{guestName}</p>
              </div>

              <MButton
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,1)", color: "#000" }}
                whileTap={{ scale: 0.95 }}
                onClick={handleOpenInvitation}
                className="mt-8 md:mt-12 px-8 md:px-12 py-3 md:py-4 bg-white/10 border border-white/30 text-white font-montserrat tracking-[0.2em] md:tracking-[0.3em] text-[10px] uppercase rounded-full transition-all duration-500 shadow-2xl flex items-center gap-3 mx-auto group"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform group-hover:rotate-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Buka Undangan
              </MButton>
            </MDiv>
          </MDiv>
        ) : (
          <InvitationContent key="content" guestName={guestName} theme={theme} onToggleTheme={toggleTheme} />
        )}
      </AnimatePresence>

      {isOpen && (
        <div className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[60] flex flex-col gap-3">
          <MButton
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={toggleAudio}
            className={`w-12 h-12 md:w-16 md:h-16 flex items-center justify-center backdrop-blur-md rounded-full shadow-2xl border transition-all gpu-accel ${theme === 'dark' ? 'bg-[#1e1e1e]/90 border-[#d4af37]/40 text-[#d4af37]' : 'bg-white/95 border-[#d4af37]/30 text-[#d4af37]'}`}
          >
            {isAudioPlaying ? (
              <div className="relative flex items-center justify-center">
                <span className="absolute w-full h-full rounded-full bg-[#d4af37]/10 animate-ping"></span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-7 md:w-7 relative" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                </svg>
              </div>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-7 md:w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
              </svg>
            )}
          </MButton>
        </div>
      )}

      <audio 
        ref={audioRef}
        loop 
        preload="auto"
        playsInline
        className="hidden"
      >
        <source src={AUDIO_SRC} type="audio/mpeg" />
      </audio>
    </div>
  );
};

export default App;
