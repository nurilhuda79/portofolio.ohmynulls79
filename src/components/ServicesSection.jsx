import React from 'react';
import { Palette, Layout, Code, Video, Layers } from 'lucide-react';
import { ServiceCarousel } from '@/components/ui/animated-service-card';
import TextLoop from './TextLoop/TextLoop';

const defaultServices = [
  {
    number: '001',
    title: 'Graphic Design',
    tags: ['Canva', 'Photoshop', 'Illustrator'],
    description: 'Branding, poster, social media visual, dan material promosi yang konsisten dan eye-catching.',
    icon: Palette,
    gradient: 'bg-gradient-to-br from-purple-100 via-purple-50 to-white border-purple-200/80 shadow-lg'
  },
  {
    number: '002',
    title: 'UI / UX Design',
    tags: ['Figma', 'Wireframe', 'Design System'],
    description: 'Flow, prototype, dan design system intuitif yang membuat produk digital nyaman dan mudah dipahami user.',
    icon: Layout,
    gradient: 'bg-gradient-to-br from-blue-100 via-sky-50 to-white border-blue-200/80 shadow-lg'
  },
  {
    number: '003',
    title: 'Frontend Developer',
    tags: ['React', 'Next.js', 'Tailwind', 'TypeScript'],
    description: 'Landing page, interface web, dan pengalaman interaktif yang cepat, responsive, dan berstandar modern.',
    icon: Code,
    gradient: 'bg-gradient-to-br from-emerald-100 via-teal-50 to-white border-emerald-200/80 shadow-lg'
  },
  {
    number: '004',
    title: 'Video Editing',
    tags: ['CapCut', 'Premiere Pro', 'Motion'],
    description: 'Konten video pendek, promo interaktif, dan storytelling visual yang engaging untuk media sosial.',
    icon: Video,
    gradient: 'bg-gradient-to-br from-rose-100 via-pink-50 to-white border-rose-200/80 shadow-lg'
  }
];

const parseJsonList = (value, fallback) => {
  if (!value) return fallback;
  try {
    const parsed = JSON.parse(value);
    if (!Array.isArray(parsed) || parsed.length === 0) return fallback;

    const iconMap = {
      graphic: Palette,
      design: Layout,
      ui: Layout,
      ux: Layout,
      frontend: Code,
      web: Code,
      video: Video,
    };

    const gradients = [
      'bg-gradient-to-br from-purple-100 via-purple-50 to-white border-purple-200/80 shadow-lg',
      'bg-gradient-to-br from-blue-100 via-sky-50 to-white border-blue-200/80 shadow-lg',
      'bg-gradient-to-br from-emerald-100 via-teal-50 to-white border-emerald-200/80 shadow-lg',
      'bg-gradient-to-br from-rose-100 via-pink-50 to-white border-rose-200/80 shadow-lg',
      'bg-gradient-to-br from-amber-100 via-yellow-50 to-white border-amber-200/80 shadow-lg'
    ];

    return parsed.map((item, index) => {
      const lower = (item.title || '').toLowerCase();
      let matchedIcon = Layers;
      for (const [k, icon] of Object.entries(iconMap)) {
        if (lower.includes(k)) {
          matchedIcon = icon;
          break;
        }
      }

      return {
        number: String(index + 1).padStart(3, '0'),
        title: item.title,
        tags: item.tags || item.tools || [],
        description: item.description || 'Layanan profesional dengan perhatian detail dan hasil berkualitas tinggi.',
        icon: matchedIcon,
        gradient: gradients[index % gradients.length]
      };
    });
  } catch (error) {
    return fallback;
  }
};

export default function ServicesSection({ content }) {
  const services = parseJsonList(content?.services_json || content?.services_list, defaultServices);

  return (
    <section id="services" className="relative py-16 sm:py-24 md:py-36 bg-[#f4f4f0] text-black overflow-hidden transition-colors duration-500">
      <div id="what-i-do" className="absolute -top-20" />

      {/* The SVG viewBox is 1200x520 but the crossed bands only use the middle ~45%,
          so negative margins crop the empty top/bottom and the wrapper clips it. */}
      <div className="relative w-full overflow-hidden mb-8 sm:mb-12 md:mb-16">
        <TextLoop
          style={{ margin: '-10% 0' }}
          text="ohmynulls ✦ dev"
          shape="line"
          speed={120}
          direction="forward"
          separator="✦"
          curviness={90}
          tilt={0}
          fontSize={46}
          fontWeight={800}
          letterSpacing={1}
          uppercase
          ribbon
          ribbonColor="#ff5a36"
          ribbonWidth={84}
          edgeFade={0}
          cross
          crossAngle={14}
          draggable
          scrollBoost={0}
          outline={false}
          pauseOnHover
          color="#120f17"
        />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-16 mb-8 sm:mb-12">
        <div>
          <div className="font-mono text-xs uppercase tracking-[0.25em] sm:tracking-[0.4em] text-black/50 mb-3">
            {content?.tag_services || '// 002 - disciplines & capability'}
          </div>
          <h2 className="font-display font-black text-4xl sm:text-6xl md:text-7xl tracking-tight text-black">
            {content?.services_title || 'What I Do.'}
          </h2>
          <p className="max-w-lg text-black/60 text-sm md:text-base leading-relaxed mt-3 font-sans">
            Solusi kreatif dan teknis yang menggabungkan estetika desain dengan performa kode solid.
          </p>
        </div>
      </div>

      {/* Animated Services Carousel Component */}
      <ServiceCarousel services={services} />
    </section>
  );
}
