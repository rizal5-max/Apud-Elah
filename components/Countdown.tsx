
import React, { useState, useEffect } from 'react';

interface Props {
  targetDate: string;
}

const Countdown: React.FC<Props> = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  }>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(targetDate) - +new Date();
      let timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

      if (difference > 0) {
        timeLeft = {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }
      return timeLeft;
    };

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const Item = ({ label, value }: { label: string; value: number }) => (
    <div className="flex flex-col items-center p-2 md:p-3 min-w-[55px] md:min-w-[75px]">
      <span className="text-xl md:text-3xl font-playfair font-bold text-[#d4af37]">
        {String(value).padStart(2, '0')}
      </span>
      <span className="text-[8px] md:text-[10px] uppercase tracking-[0.1em] md:tracking-widest text-gray-500 font-medium">
        {label}
      </span>
    </div>
  );

  return (
    <div className="inline-flex items-center justify-center gap-1 md:gap-4 bg-white/40 backdrop-blur-md rounded-2xl md:rounded-[1.5rem] p-3 md:p-4 shadow-sm border border-[#d4af37]/15">
      <Item label="Hari" value={timeLeft.days} />
      <div className="w-px h-8 md:h-12 bg-[#d4af37]/20"></div>
      <Item label="Jam" value={timeLeft.hours} />
      <div className="w-px h-8 md:h-12 bg-[#d4af37]/20"></div>
      <Item label="Menit" value={timeLeft.minutes} />
      <div className="w-px h-8 md:h-12 bg-[#d4af37]/20"></div>
      <Item label="Detik" value={timeLeft.seconds} />
    </div>
  );
};

export default Countdown;
