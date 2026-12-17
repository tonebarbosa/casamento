'use client';

import React, { useState, useEffect, useSyncExternalStore } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const TARGET_TIMESTAMP = new Date('2027-05-22T13:00:00').getTime();

const emptySubscribe = () => () => {};

function getTimeRemaining(): TimeLeft {
  const difference = TARGET_TIMESTAMP - Date.now();
  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

export default function Countdown() {
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeRemaining);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeRemaining());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!isMounted) {
    return (
      <div className="flex items-center justify-center gap-3 sm:gap-6 py-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-20 w-18 sm:h-24 sm:w-28 bg-white/10 backdrop-blur-md rounded-2xl animate-pulse border border-white/10"
          />
        ))}
      </div>
    );
  }

  const units = [
    { label: 'Dias', value: timeLeft.days },
    { label: 'Horas', value: timeLeft.hours },
    { label: 'Minutos', value: timeLeft.minutes },
    { label: 'Segundos', value: timeLeft.seconds },
  ];

  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-5 py-4">
      {units.map((unit) => (
        <div
          key={unit.label}
          className="flex flex-col items-center justify-center p-3 sm:p-5 w-[72px] sm:w-28 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 shadow-lg hover:border-amber-300/60 hover:bg-white/20 transition-all duration-300 group"
        >
          <span className="font-serif text-2xl sm:text-4xl font-semibold text-white group-hover:text-amber-300 transition-colors drop-shadow-sm">
            {String(unit.value).padStart(2, '0')}
          </span>
          <span className="text-[9px] sm:text-xs font-medium uppercase tracking-widest text-amber-100/80 mt-1">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
