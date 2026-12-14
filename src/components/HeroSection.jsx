import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Globe, ArrowDown, MessageSquare, ArrowRight, FileDown, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const contrastInkOn = (hexColor) => {
  const m = /^#?([\da-f]{3}|[\da-f]{6})$/i.exec(String(hexColor || '').trim());
  if (!m) return '#ffffff';
  const hex = m[1].length === 3 ? m[1].replace(/./g, (c) => c + c) : m[1];
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.35 ? '#000000' : '#ffffff';
};

export default function HeroSection({ content }) {
  const containerRef = useRef(null);
  const heroContentRef = useRef(null);
  const bgTextRef = useRef(null);
  const photoRef = useRef(null);
  const promptCardRef = useRef(null);

  // Dynamic values with fallbacks
  const accentColor = content?.hero_accent_color || '#E50914';
  const bgText = content?.hero_bg_text || 'PORTFOLIO';
  const heroPhoto = content?.hero_photo || '/fotocard.png';
  const name = content?.hero_headline_name || content?.name || 'NURIL';
  const role = content?.hero_tagline || content?.role || 'WEB DESIGNER & UI/UX CREATOR';
  const bio = content?.hero_bio || 'I design and build stylish, user-focused web experiences with strategy. Passionate about clean design, smooth interactions, and solid performance.';
  const availability = content?.hero_availability || 'AVAILABLE FOR FREELANCE';
  const location = content?.hero_location || 'AVAILABLE WORLDWIDE';

  // Stats
  const statYears = content?.stat_years || '3+';
  const statYearsLabel = content?.stat_years_label || 'YEARS EXPERIENCE';
  const statProjects = content?.stat_projects || '40+';
  const statProjectsLabel = content?.stat_projects_label || 'PROJECTS COMPLETED';
  const statClients = content?.stat_clients || '20+';
  const statClientsLabel = content?.stat_clients_label || 'HAPPY CLIENTS';

  // Floating quote badge
  const quoteBadge = content?.hero_quote_badge || 'Turning ideas into powerful digital experiences.';

  // Scroll reveal prompt
  const scrollPrompt = content?.scroll_prompt_question || 'Apakah Anda butuh bantuan desain & development website?';
  const scrollPromptSub = content?.scroll_prompt_sub || 'Mari diskusikan ide Anda bersama Nuril untuk menciptakan produk digital yang berkesan dan berkinerja tinggi.';

  // CV preview handler
  const [showCvNotice, setShowCvNotice] = useState(false);
  const handleOpenCv = () => {
    if (content?.cv_url && content.cv_url.trim()) {
      window.open(content.cv_url.trim(), '_blank');
    } else {
      setShowCvNotice(true);
      setTimeout(() => setShowCvNotice(false), 5000);
    }
  };

  // GSAP Scroll Animations (pinning runs only on desktop md+ so mobile scroll stays native & glitch-free)
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        bgTextRef.current,
        { opacity: 0, scale: 0.92, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 1.2 }
      )
        .fromTo(
          photoRef.current,
          { opacity: 0, y: 40, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 1.2 },
          '-=0.8'
        )
        .fromTo(
          heroContentRef.current?.querySelectorAll('.stagger-item'),
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 },
          '-=0.6'
        );

      mm.add('(min-width: 768px)', () => {
        ScrollTrigger.create({
          trigger: container,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 1,
          onUpdate: (self) => {
            const progress = self.progress;

            if (bgTextRef.current) {
              gsap.set(bgTextRef.current, {
                y: progress * -80,
                opacity: Math.max(0.15, 1 - progress * 1.2)
              });
            }

            if (photoRef.current) {
              gsap.set(photoRef.current, {
                scale: 1 + progress * 0.08,
                y: progress * -40,
                opacity: Math.max(0.2, 1 - progress * 1.1)
              });
            }

            if (heroContentRef.current) {
              gsap.set(heroContentRef.current, {
                opacity: Math.max(0, 1 - progress * 1.8),
                y: progress * -50
              });
            }

            if (promptCardRef.current) {
              const cardProgress = Math.max(0, Math.min(1, (progress - 0.25) / 0.55));
              gsap.set(promptCardRef.current, {
                y: (1 - cardProgress) * 120,
                opacity: Math.min(1, cardProgress * 1.5),
                scale: 0.92 + cardProgress * 0.08,
                pointerEvents: cardProgress > 0.4 ? 'auto' : 'none'
              });
            }
          }
        });
      });
    }, container);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  const primaryBtnBg = content?.btn_primary_color || accentColor;
  const primaryBtnInk = contrastInkOn(primaryBtnBg);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative w-full min-h-[100dvh] bg-black text-white overflow-hidden flex flex-col justify-between pb-10 md:pb-0 selection:bg-neon selection:text-black"
    >
      {/* Ambient background glow matching accent color */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(700px,130vw)] h-[360px] md:h-[550px] rounded-full blur-[130px] md:blur-[160px] opacity-25 pointer-events-none transition-colors duration-700"
        style={{ backgroundColor: accentColor }}
      />

      {/* ================= LAYER 1: GIANT "PORTFOLIO" BACKGROUND TEXT ================= */}
      <div
        ref={bgTextRef}
        className="absolute inset-x-0 top-10 md:top-8 flex items-center justify-center pointer-events-none select-none z-0 px-3 md:px-4"
      >
        <span
          className="font-display font-black text-[13.5vw] md:text-[14vw] lg:text-[14.2vw] tracking-tighter leading-none uppercase text-center block max-w-full transition-colors duration-500"
          style={{
            color: accentColor,
            textShadow: `0 0 80px ${accentColor}40`
          }}
        >
          {bgText}
        </span>
      </div>

      {/* ================= LAYER 2: CUTOUT CHARACTER IMAGE ================= */}
      <div
        ref={photoRef}
        className="absolute inset-x-0 top-16 h-[56dvh] sm:h-[62dvh] md:h-auto md:bottom-0 md:top-10 flex items-end justify-center pointer-events-none z-10 overflow-hidden"
      >
        <img
          src={heroPhoto}
          alt={name}
          className="h-full md:h-[88vh] lg:h-[94vh] max-w-none object-contain object-bottom drop-shadow-[0_20px_60px_rgba(0,0,0,0.9)] transition-transform duration-300"
          style={{
            maskImage: 'linear-gradient(to bottom, black 70%, transparent 100%), linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 70%, transparent 100%), linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
            maskComposite: 'intersect',
            WebkitMaskComposite: 'destination-in'
          }}
        />
        {/* Scrim on mobile so foreground name & bio remain legible over the photo */}
        <div className="md:hidden absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black via-black/75 to-transparent" />
      </div>

      {/* ================= LAYER 3: FOREGROUND METADATA & SIDE INFORMATION ================= */}
      <div
        ref={heroContentRef}
        className="relative z-20 w-full px-5 sm:px-10 md:px-14 lg:px-20 pt-[40dvh] sm:pt-[44dvh] md:pt-16 pb-4 md:pb-8 flex-1 flex flex-col justify-between pointer-events-none"
      >
        {/* Middle Two-Column Grid: Left Profile + Right Stats */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-end my-auto pt-4 md:pt-10">
          {/* Left Column: Name & Bio */}
          <div className="md:col-span-5 lg:col-span-5 space-y-3 md:space-y-4 pointer-events-auto">
            <div className="stagger-item">
              <span className="font-serif italic text-xl sm:text-3xl md:text-4xl text-white/90 block mb-1">
                Hello, I'm
              </span>
              <h1 className="font-display font-black text-[clamp(2.5rem,11.5vw,7rem)] tracking-tighter leading-[0.86] text-white uppercase">
                {name}
              </h1>
            </div>

            <div className="stagger-item pt-1">
              <div
                className="font-mono text-xs sm:text-sm font-bold uppercase tracking-wider"
                style={{ color: accentColor }}
              >
                {role}
              </div>
              <p className="text-white/80 text-sm md:text-base font-sans mt-2.5 md:mt-3 leading-relaxed max-w-md md:max-w-sm">
                {bio}
              </p>
            </div>

            {/* Availability Pill */}
            <div className="stagger-item pt-1 md:pt-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/70 border border-white/10 backdrop-blur-md text-[11px] font-mono text-white/90">
                <Globe className="w-3.5 h-3.5 shrink-0" style={{ color: accentColor }} />
                <span>{location}</span>
              </div>
            </div>
          </div>

          {/* Spacer Center (Where Nuril's cutout photo stands on desktop) */}
          <div className="hidden md:block md:col-span-2 lg:col-span-2" />

          {/* Right Column: Stat Counters — 3-col compact row on mobile, right-aligned stack on desktop */}
          <div className="md:col-span-5 lg:col-span-5 pointer-events-auto">
            <div className="grid grid-cols-3 md:grid-cols-1 gap-3 md:gap-6 pt-3 md:pt-2 border-t border-white/10 md:border-t-0 text-center md:text-right">
              <div className="stagger-item">
                <div className="font-display font-black text-3xl sm:text-5xl md:text-7xl leading-none text-white flex items-center justify-center md:justify-end">
                  <span style={{ color: accentColor }}>{statYears}</span>
                </div>
                <div className="text-[10px] sm:text-xs font-mono uppercase tracking-wider md:tracking-widest text-white/60 mt-1.5">
                  {statYearsLabel}
                </div>
              </div>

              <div className="stagger-item">
                <div className="font-display font-black text-3xl sm:text-5xl md:text-7xl leading-none text-white flex items-center justify-center md:justify-end">
                  <span style={{ color: accentColor }}>{statProjects}</span>
                </div>
                <div className="text-[10px] sm:text-xs font-mono uppercase tracking-wider md:tracking-widest text-white/60 mt-1.5">
                  {statProjectsLabel}
                </div>
              </div>

              <div className="stagger-item">
                <div className="font-display font-black text-3xl sm:text-5xl md:text-7xl leading-none text-white flex items-center justify-center md:justify-end">
                  <span style={{ color: accentColor }}>{statClients}</span>
                </div>
                <div className="text-[10px] sm:text-xs font-mono uppercase tracking-wider md:tracking-widest text-white/60 mt-1.5">
                  {statClientsLabel}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Indicator (desktop only; mobile displays prompt card directly below) */}
        <div className="hidden md:flex items-center justify-center gap-2 text-white/40 font-mono text-[11px] uppercase tracking-widest stagger-item pt-4">
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" style={{ color: accentColor }} />
          <span>SCROLL TO EXPLORE</span>
        </div>
      </div>

      {/* ================= SCROLL REVEAL CARD (Inline on mobile, Scroll-pinned overlay on desktop) ================= */}
      <div className="relative z-30 px-5 sm:px-8 md:px-0 md:static mt-4 md:mt-0">
        <div
          ref={promptCardRef}
          className="relative md:absolute md:inset-x-0 md:bottom-16 max-w-2xl w-full mx-auto p-5 sm:p-8 rounded-3xl md:rounded-[32px] bg-dark-900/90 border border-white/10 backdrop-blur-2xl shadow-[0_25px_60px_rgba(0,0,0,0.9)] opacity-100 md:opacity-0 pointer-events-auto md:pointer-events-none text-center transition-all"
          style={{
            boxShadow: `0 20px 70px ${accentColor}18`
          }}
        >
          <div className="flex flex-col items-center">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/60 mb-2.5">
              COLLABORATION &amp; INQUIRY
            </span>

            <h2 className="font-display font-black text-xl sm:text-3xl md:text-4xl text-white tracking-tight leading-tight">
              {scrollPrompt}
            </h2>

            <p className="text-white/70 text-xs sm:text-sm font-sans mt-2.5 max-w-lg leading-relaxed">
              {scrollPromptSub}
            </p>

            <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-3 w-full sm:w-auto">
              <a
                href="#contact"
                className="min-h-[44px] px-6 py-3 rounded-full font-semibold text-xs flex items-center justify-center gap-2 transition-transform hover:scale-105 active:scale-95 shadow-lg flex-1 sm:flex-initial"
                style={{
                  backgroundColor: primaryBtnBg,
                  color: primaryBtnInk,
                  boxShadow: `0 10px 30px ${primaryBtnBg}40`
                }}
              >
                <MessageSquare className="w-4 h-4 shrink-0" />
                <span>Hubungi Sekarang</span>
              </a>

              <button
                onClick={handleOpenCv}
                type="button"
                className="min-h-[44px] px-6 py-3 rounded-full font-semibold text-xs text-white border border-white/15 flex items-center justify-center gap-2 transition-transform hover:scale-105 active:scale-95 shadow-md flex-1 sm:flex-initial"
                style={{
                  backgroundColor: content?.btn_cv_color || '#1e293b'
                }}
              >
                <FileDown className="w-4 h-4 shrink-0" />
                <span>{content?.cv_button_text || 'Lihat CV'}</span>
              </button>
            </div>

            {showCvNotice && (
              <div className="mt-4 p-3 px-4 rounded-2xl bg-black/95 border border-amber-500/40 text-amber-300 text-xs flex items-center gap-2 shadow-2xl animate-fadeIn max-w-md mx-auto text-left">
                <span>Dokumen CV sedang dalam proses penyusunan. Silakan langsung hubungi via WhatsApp atau Email!</span>
                <button
                  type="button"
                  onClick={() => setShowCvNotice(false)}
                  aria-label="Tutup pemberitahuan CV"
                  className="text-white/60 hover:text-white ml-auto p-2 min-w-[36px] min-h-[36px] flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
