import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';

export default function DynamicIslandNav({ content }) {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileNavRef = useRef(null);

  // Nav items: Home, About, What I Do, Experience, Projects, Design, FAQ, Contact
  const navItems = [
    { key: 'home', label: 'Home', href: '#top' },
    { key: 'about', label: 'About', href: '#about' },
    { key: 'services', label: 'What I Do', href: '#services' },
    { key: 'experience', label: 'Experience', href: '#experience' },
    { key: 'projects', label: 'Projects', href: '#works' },
    { key: 'designs', label: 'Design', href: '#designs' },
    { key: 'faq', label: 'FAQ', href: '#faq' },
    { key: 'contact', label: 'Contact', href: '#contact' },
  ];

  // Scroll listener: Only show when reaching the second section (#about)
  useEffect(() => {
    const handleScroll = () => {
      const aboutEl = document.getElementById('about');
      if (aboutEl) {
        const rect = aboutEl.getBoundingClientRect();
        // Visible once About section is within viewport or scrolled past
        const reachedSecondSection = rect.top <= window.innerHeight * 0.75;
        setIsVisible(reachedSecondSection);
      } else {
        // Fallback if about section is not present
        setIsVisible(window.scrollY > 400);
      }

      // Track active section for highlight
      const sectionTargets = [
        { id: 'top', key: 'home' },
        { id: 'about', key: 'about' },
        { id: 'services', key: 'services' },
        { id: 'skills', key: 'services' },
        { id: 'experience', key: 'experience' },
        { id: 'works', key: 'projects' },
        { id: 'designs', key: 'designs' },
        { id: 'faq', key: 'faq' },
        { id: 'contact', key: 'contact' },
      ];

      for (let i = sectionTargets.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionTargets[i].id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            setActiveSection(sectionTargets[i].key);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const onPointerDown = (e) => {
      if (mobileNavRef.current && !mobileNavRef.current.contains(e.target)) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (href) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (!target) return;

    if (window.__lenis) {
      window.__lenis.scrollTo(target, { offset: -20, duration: 1.2 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activeLabel = navItems.find((item) => item.key === activeSection)?.label || 'Home';

  return (
    <>
      {/* Top Bar Floating Indicators (Coordinates and Frame Count) */}
      <div
        className={`fixed top-6 left-6 right-6 z-40 hidden md:flex justify-between pointer-events-none select-none font-mono text-xs uppercase tracking-[0.3em] text-white/50 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
        }`}
      >
        <span className="backdrop-blur-sm px-2.5 py-1 rounded bg-black/30 border border-white/5">
          {content?.coords || "N 06°53' · E 109°40'"}
        </span>
        <span className="backdrop-blur-sm px-2.5 py-1 rounded bg-black/30 border border-white/5">
          FRAMES · {content?.frames_count || '240'}
        </span>
      </div>

      {/* Desktop Dynamic Island Floating Pill Header */}
      <header
        className={`hidden md:block fixed top-5 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ease-out ${
          isVisible
            ? 'opacity-100 translate-y-0 pointer-events-auto scale-100'
            : 'opacity-0 -translate-y-8 pointer-events-none scale-95'
        }`}
      >
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-dark-900/90 backdrop-blur-xl border border-white/10 shadow-[0_10px_35px_rgba(0,0,0,0.8)] hover:border-white/20 transition-all duration-300 max-w-[95vw] overflow-x-auto no-scrollbar">
          <nav className="flex items-center gap-1" aria-label="Navigasi utama">
            {navItems.map((item) => {
              const isActive = activeSection === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleLinkClick(item.href)}
                  className={`px-3 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? 'bg-neon/15 text-neon font-bold border border-neon/30 shadow-[0_0_12px_oklch(0.92_0.23_128_/_0.25)]'
                      : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Mobile Compact Floating Bar + Labeled Menu Popover */}
      <div
        ref={mobileNavRef}
        className={`md:hidden fixed top-[max(0.75rem,env(safe-area-inset-top))] left-4 right-4 z-50 transition-all duration-400 ease-out ${
          isVisible
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-6 pointer-events-none'
        }`}
      >
        <div className="mx-auto max-w-md flex items-center justify-between gap-3 pl-4 pr-1.5 py-1.5 rounded-full bg-dark-900/95 backdrop-blur-xl border border-white/15 shadow-[0_10px_35px_rgba(0,0,0,0.85)]">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 rounded-full bg-neon shrink-0" />
            <span className="font-mono text-xs uppercase tracking-wider text-white font-semibold truncate">
              {activeLabel}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="min-h-[44px] px-4 rounded-full bg-white/10 active:bg-white/20 text-white font-mono text-xs uppercase tracking-wider flex items-center gap-2 shrink-0 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            <span>{mobileMenuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Menu navigasi mobile"
            className="mx-auto max-w-md mt-2 p-3 rounded-3xl bg-dark-900/95 backdrop-blur-xl border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.9)] grid grid-cols-2 gap-2 animate-fadeIn"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleLinkClick(item.href)}
                  className={`min-h-[44px] px-3.5 py-2.5 rounded-2xl text-xs font-mono uppercase tracking-wider text-left flex items-center justify-between transition-colors ${
                    isActive
                      ? 'bg-neon/15 text-neon font-bold border border-neon/35'
                      : 'bg-white/[0.04] text-white/80 active:bg-white/10 border border-white/5'
                  }`}
                >
                  <span className="truncate">{item.label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-neon shrink-0" />}
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </>
  );
}
