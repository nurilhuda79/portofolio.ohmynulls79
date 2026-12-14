import React from 'react';

export default function Footer({ content }) {
  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const brandName = (content?.footer_brand_name || content?.name || 'OHMYNULLS').toUpperCase();

  return (
    <footer className="relative bg-black text-white pt-16 sm:pt-24 pb-[max(2.5rem,env(safe-area-inset-bottom))] border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-16">
        {/* Upper Grid: Motto spans 2 cols, Sitemap & Elsewhere sit side-by-side on mobile */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 mb-12 sm:mb-20">
          {/* Motto */}
          <div className="col-span-2 pr-0 md:pr-4">
            <div className="font-mono text-xs uppercase tracking-[0.25em] sm:tracking-[0.35em] text-white/40 mb-3 sm:mb-4">
              MOTTO
            </div>
            <p className="font-display text-xl sm:text-2xl md:text-3xl font-medium leading-snug italic text-white/90">
              {content?.motto || '"Setiap skrip adalah perlindungan. Setiap fungsi adalah inovasi."'}
            </p>
          </div>

          {/* Sitemap */}
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.25em] sm:tracking-[0.35em] text-white/40 mb-3 sm:mb-4">
              SITEMAP
            </div>
            <ul className="space-y-1 font-sans text-sm text-white/70">
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('#top')}
                  className="py-1.5 inline-block hover:text-neon transition-colors text-left"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('#works')}
                  className="py-1.5 inline-block hover:text-neon transition-colors text-left"
                >
                  Works
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('#about')}
                  className="py-1.5 inline-block hover:text-neon transition-colors text-left"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('#contact')}
                  className="py-1.5 inline-block hover:text-neon transition-colors text-left"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Elsewhere */}
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.25em] sm:tracking-[0.35em] text-white/40 mb-3 sm:mb-4">
              ELSEWHERE
            </div>
            <ul className="space-y-1 font-sans text-sm text-white/70">
              <li>
                <a
                  href={content?.whatsapp || 'https://wa.me/6282135316066'}
                  target="_blank"
                  rel="noreferrer"
                  className="py-1.5 inline-block hover:text-neon transition-colors"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={content?.github || 'https://github.com'}
                  target="_blank"
                  rel="noreferrer"
                  className="py-1.5 inline-block hover:text-neon transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={content?.linkedin || 'https://linkedin.com'}
                  target="_blank"
                  rel="noreferrer"
                  className="py-1.5 inline-block hover:text-neon transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={content?.dribbble || 'https://dribbble.com'}
                  target="_blank"
                  rel="noreferrer"
                  className="py-1.5 inline-block hover:text-neon transition-colors"
                >
                  Dribbble
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Middle Copyright Row */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 py-6 sm:py-8 border-t border-white/5 font-mono text-[11px] sm:text-xs uppercase tracking-widest text-white/40 text-center">
          <span>© {new Date().getFullYear()} {content?.name || 'Ohmynulls'} · All rights reserved</span>
        </div>

        {/* Massive Typographic Branding */}
        <div className="pt-4 sm:pt-8 select-none overflow-hidden flex justify-center items-center">
          <h1 className="font-display font-black text-[clamp(3.2rem,21vw,18rem)] leading-[0.8] sm:leading-[0.75] tracking-tighter text-white/90 uppercase text-center w-full">
            {brandName}<span className="text-neon">.</span>
          </h1>
        </div>
      </div>
    </footer>
  );
}
