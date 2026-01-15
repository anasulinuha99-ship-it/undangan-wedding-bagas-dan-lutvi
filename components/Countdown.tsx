
import React, { useState, useEffect } from 'react';
import { WEDDING_DATA } from '../constants';

export const Countdown: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = WEDDING_DATA.countdownDate.getTime() - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const Item = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center bg-white shadow-md border border-[#c5a059]/20 p-4 rounded-xl min-w-[80px]">
      <span className="text-3xl font-bold text-gold">{value}</span>
      <span className="text-[10px] uppercase tracking-widest font-semibold">{label}</span>
    </div>
  );

  return (
    <div className="relative -mt-12 z-20 px-4">
      <div className="flex flex-wrap justify-center gap-4">
        <Item value={timeLeft.days} label="Hari" />
        <Item value={timeLeft.hours} label="Jam" />
        <Item value={timeLeft.minutes} label="Menit" />
        <Item value={timeLeft.seconds} label="Detik" />
      </div>
    </div>
  );
};
