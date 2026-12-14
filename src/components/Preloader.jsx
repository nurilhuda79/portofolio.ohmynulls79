import React, { useState, useEffect } from 'react';

export default function Preloader({ onComplete, finalWord = 'Nuril.' }) {
  const greetings = [
    { text: 'Halo', lang: 'INDONESIAN' },
    { text: 'Guten Tag', lang: 'GERMAN' },
    { text: 'Olá', lang: 'PORTUGUESE' },
    { text: 'Bonjour', lang: 'FRENCH' },
    { text: 'Hola', lang: 'SPANISH' },
    { text: 'Ciao', lang: 'ITALIAN' },
    { text: 'こんにちは', lang: 'JAPANESE' },
    { text: '안녕하세요', lang: 'KOREAN' }, 
    { text: 'Hello', lang: 'ENGLISH' },
    { text: finalWord, lang: 'CREATIVE DEV', isFinal: true }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    // Snappy progress counter simulation (0 to 100% in ~2s)
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        const step = Math.floor(Math.random() * 4) + 3;
        return Math.min(100, prev + step);
      });
    }, 45);

    return () => clearInterval(progressInterval);
  }, []);

  useEffect(() => {
    // Cinematic word cycler (~200ms per language)
    const wordInterval = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev < greetings.length - 1) {
          return prev + 1;
        }
        clearInterval(wordInterval);
        return prev;
      });
    }, 200);

    return () => clearInterval(wordInterval);
  }, [greetings.length]);

  useEffect(() => {
    if (progress >= 100 && currentIndex === greetings.length - 1) {
      const timer = setTimeout(() => {
        setIsFading(true);
        const finishTimer = setTimeout(() => {
          onComplete?.();
        }, 700);
        return () => clearTimeout(finishTimer);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [progress, currentIndex, onComplete, greetings.length]);

  const current = greetings[currentIndex] || greetings[greetings.length - 1];

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black text-white transition-opacity duration-700 ease-out select-none ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Ambient center radial green glow */}
      <div className="absolute w-[450px] h-[450px] rounded-full bg-[oklch(0.92_0.23_128)]/15 blur-[130px] pointer-events-none" />

      {/* Center Animated Greeting */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[140px] px-6 text-center">
        <h1
          key={current.text}
          className={`font-display text-4xl sm:text-6xl md:text-8xl font-black tracking-tight transition-all duration-200 transform scale-100 ${
            current.isFinal ? 'text-white' : 'text-neon'
          }`}
          style={{ textShadow: '0 0 35px oklch(0.92 0.23 128 / 0.4)' }}
        >
          {current.text}
        </h1>

        <span
          key={current.lang}
          className="mt-4 px-3 py-1 rounded-full text-[10px] md:text-xs font-mono uppercase tracking-[0.3em] bg-white/5 border border-white/10 text-white/60 transition-opacity duration-200"
        >
          {current.lang}
        </span>
      </div>

      {/* Bottom Progress Bar & Percentage */}
      <div className="absolute bottom-[max(2rem,env(safe-area-inset-bottom))] left-6 right-6 sm:left-8 sm:right-8 md:left-24 md:right-24 flex items-center justify-between gap-6">
        <div className="flex-1 h-[2px] bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-neon transition-all duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="font-mono text-xs md:text-sm text-neon font-bold tracking-widest min-w-[45px] text-right">
          {progress}%
        </div>
      </div>
    </div>
  );
}
