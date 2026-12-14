import React from 'react';
import Lanyard from './Lanyard';
import PixelSnow from './PixelSnow/PixelSnow';

export default function AboutSection({ content }) {
  const nameUpper = (content?.name || 'NURIL').toUpperCase();

  return (
    <section id="about" className="relative py-16 sm:py-24 md:py-36 bg-black text-white px-5 sm:px-6 md:px-16 overflow-hidden">
      {/* pointer-events-none keeps the lanyard draggable; PixelSnow reads the cursor from window */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <PixelSnow
          color="#ffffff"
          variant="snowflake"
          density={0.35}
          speed={0.8}
          wind={0.2}
          flakeSize={1}
          pixelSize={3}
          glow={0.6}
          fade={0.35}
          opacity={0.7}
          mouseInteraction={true}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
        {/* Left Manifesto */}
        <div className="lg:col-span-7">
          <div className="font-mono text-xs uppercase tracking-[0.25em] sm:tracking-[0.4em] text-white/40 mb-4 sm:mb-6">
            {content?.tag_about || '// 001 - philosophy & identity'}
          </div>
          <p className="font-display text-xl sm:text-3xl md:text-4xl lg:text-5xl font-medium leading-[1.35] sm:leading-[1.3] text-white/90">
            {content?.about_manifesto ||
              'Di dunia web, gue padu-padanin struktur yang presisi sama logika biar performanya on point. Di luar itu, gue suka ngulik analisis keamanan sistem dan teknologi desentralisasi, biar tiap project bukan cuma estetik di depan, tapi juga tangguh di belakang layar.'}
          </p>

          <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] sm:text-xs text-white/50">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-neon animate-pulse" />
              <span>INTERACTIVE PHYSICS BADGE</span>
            </div>
            <span>•</span>
            <span>GRAB & DRAG THE CARD</span>
          </div>
        </div>

        {/* Right 3D Physics Lanyard Card */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
          <div className="w-full max-w-[480px] relative">
            <Lanyard
              position={[0, 0, 13]}
              gravity={[0, -40, 0]}
              frontImage={content?.lanyard_front_image || "/fotocard.png"}
              backImage={content?.lanyard_back_image || "/cardback.jpg"}
              imageFit="cover"
              lanyardWidth={1.8}
            />
          </div>
          <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/40 mt-1 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-neon animate-ping" />
            <span>{nameUpper} OFFICIAL ID · SWING ME</span>
          </div>
        </div>
      </div>
    </section>
  );
}
