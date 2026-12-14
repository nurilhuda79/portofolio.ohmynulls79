import React from 'react';
import FlexCarousel from './FlexCarousel';

export default function DesignsSection({ designs = [], content }) {
  const items = designs
    .filter((item) => item?.src)
    .map((item) => ({
      src: item.src,
      alt: item.alt || item.title || 'Design preview',
      title: item.title || 'Design',
      subtitle: item.subtitle || ''
    }));

  return (
    <section id="designs" className="relative py-16 sm:py-24 md:py-36 bg-[#0b0b0d] text-white px-5 sm:px-6 md:px-16 overflow-hidden border-t border-white/5">
      <div id="design" className="absolute -top-20" />
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-10 md:mb-14">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.25em] sm:tracking-[0.4em] text-white/40 mb-3">
              {content?.tag_designs || '// 004 - design gallery'}
            </div>
            <h2 className="font-display font-black text-4xl sm:text-6xl md:text-7xl tracking-tight text-white">
              Selected design work.
            </h2>
          </div>
          <p className="max-w-md text-white/60 text-sm md:text-base leading-relaxed">
            Koleksi desain antarmuka, mockup, dan visual eksplorasi yang bisa ditambah atau diubah langsung dari admin.
          </p>
        </div>

        {items.length > 0 ? (
          <div className="relative w-full h-[360px] sm:h-[440px] md:h-[560px] rounded-3xl sm:rounded-[2rem] border border-white/10 bg-black/40 overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.65)]">
            <FlexCarousel
              items={items}
              preset="liquid"
              intro="rise"
              cardHeight={0.54}
              gap={12}
              squeeze={0.2}
              focusOnClick
              captions
            />
          </div>
        ) : (
          <div className="w-full py-20 flex flex-col items-center justify-center rounded-[2rem] border border-white/10 bg-white/[0.02] text-center px-6">
            <p className="font-mono text-sm text-white/50 tracking-wider uppercase mb-2">
              [EMPTY STATE]
            </p>
            <p className="text-white/70 text-base max-w-md">
              Belum ada karya desain yang dipublikasikan. Unggah melalui panel Admin untuk menampilkannya di sini.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
