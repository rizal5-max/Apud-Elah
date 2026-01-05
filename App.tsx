
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import InvitationContent from './components/InvitationContent';

const App: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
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
    
    // Memberikan sedikit jeda untuk memastikan transisi visual mulai berjalan
    setTimeout(async () => {
      if (audioRef.current) {
        try {
          audioRef.current.volume = 0.5;
          // Simpan promise untuk mencegah interupsi ilegal
          playPromiseRef.current = audioRef.current.play();
          await playPromiseRef.current;
          setIsAudioPlaying(true);
        } catch (error: any) {
          // Jika interupsi terjadi, abaikan pesan error spesifik ini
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
      // Tunggu hingga pemutaran sebelumnya (jika ada) selesai diinisialisasi
      if (playPromiseRef.current) {
        try {
          await playPromiseRef.current;
          audioRef.current.pause();
          setIsAudioPlaying(false);
        } catch (e) {
          // Play was already aborted or failed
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

  /**
   * Menggunakan link direct dari CDN Pixabay yang baru disediakan.
   */
  const AUDIO_SRC = "https://cdn.pixabay.com/audio/2026/01/05/audio_b0f8c32a22.mp3";

  // Casting motion components to 'any' for environment compatibility
  const MDiv = motion.div as any;
  const MButton = motion.button as any;

  return (
    <div className="relative min-h-screen bg-[#faf9f6] text-[#4a4a4a] selection:bg-[#d4af37]/20 overflow-x-hidden">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <MDiv
            key="cover"
            initial={{ opacity: 1 }}
            exit={{ 
              opacity: 0,
              scale: 1.1,
              filter: "blur(20px)",
              transition: { duration: 1.2, ease: [0.43, 0.13, 0.23, 0.96] } 
            }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center opacity-70 scale-105 animate-pulse"
              style={{ 
                backgroundImage: 'url("https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1920")',
                animationDuration: '10s'
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />

            <MDiv
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1.2 }}
              className="relative z-10 text-center p-8 space-y-8"
            >
              <h2 className="font-cinzel text-xs tracking-[0.8em] text-[#d4af37] uppercase">The Wedding of</h2>
              
              <div className="space-y-2">
                <h1 className="font-vibes text-7xl md:text-9xl text-white drop-shadow-lg">Mahfud & Elah</h1>
                <p className="font-montserrat text-[10px] tracking-[0.5em] text-[#d4af37] mt-4 uppercase font-semibold">Minggu . 01 . 02 . 2026</p>
              </div>
              
              <div className="pt-12 space-y-3">
                <p className="font-montserrat text-[10px] tracking-[0.2em] text-white/60 uppercase">Special Invitation to:</p>
                <p className="font-playfair text-3xl font-medium text-white tracking-wide italic">{guestName}</p>
              </div>

              <MButton
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,1)", color: "#000" }}
                whileTap={{ scale: 0.95 }}
                onClick={handleOpenInvitation}
                className="mt-12 px-10 py-4 bg-white/10 backdrop-blur-md border border-white/30 text-white font-montserrat tracking-[0.3em] text-[10px] uppercase rounded-full transition-all duration-500 shadow-2xl flex items-center gap-3 mx-auto group"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform group-hover:rotate-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Buka Undangan
              </MButton>
            </MDiv>
          </MDiv>
        ) : (
          <InvitationContent key="content" guestName={guestName} />
        )}
      </AnimatePresence>

      {/* Persistent Audio Control */}
      {isOpen && (
        <MButton
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={toggleAudio}
          className="fixed bottom-8 right-8 z-[60] w-14 h-14 flex items-center justify-center bg-white/95 backdrop-blur-md rounded-full shadow-2xl border border-[#d4af37]/30 text-[#d4af37] hover:scale-110 transition-transform"
        >
          {isAudioPlaying ? (
            <div className="relative flex items-center justify-center">
              <span className="absolute w-full h-full rounded-full bg-[#d4af37]/10 animate-ping"></span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 relative" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
              </svg>
            </div>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
            </svg>
          )}
        </MButton>
      )}

      {/* Robust Audio Element */}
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
