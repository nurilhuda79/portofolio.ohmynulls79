import React from 'react';
import { DockNav } from '@/components/ui/dock-nav';
import { SKILL_PRESETS, getSkillIconElement } from '@/components/ui/skill-icons';

export const DEFAULT_SKILL_ITEMS = [
  { id: '1', label: 'Canva', preset: 'canva', enabled: true, href: 'https://canva.com' },
  { id: '2', label: 'Figma', preset: 'figma', enabled: true, href: 'https://figma.com' },
  { id: '3', label: 'Photoshop', preset: 'photoshop', enabled: true, href: 'https://adobe.com/photoshop' },
  { id: '4', label: 'Premiere Pro', preset: 'premiere', enabled: true, href: 'https://adobe.com/premiere' },
  { id: '5', label: 'VS Code', preset: 'vscode', enabled: true, href: 'https://code.visualstudio.com' },
  { id: '6', label: 'Notion', preset: 'notion', enabled: true, href: 'https://notion.so' },
  { id: '7', label: 'CapCut', preset: 'capcut', enabled: true, href: 'https://capcut.com' },
  { id: '8', label: 'GitHub', preset: 'github', enabled: true, href: 'https://github.com' },
  { id: '9', label: 'React', preset: 'react', enabled: true, href: 'https://react.dev' },
  { id: '10', label: 'Tailwind CSS', preset: 'tailwind', enabled: true, href: 'https://tailwindcss.com' },
];

export function parseSkillItems(jsonString) {
  if (!jsonString) return DEFAULT_SKILL_ITEMS;
  try {
    const parsed = JSON.parse(jsonString);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch (e) {
    // fallback
  }
  return DEFAULT_SKILL_ITEMS;
}

export default function SkillsDockSection({ content }) {
  const allItems = parseSkillItems(content?.skills_dock_json);
  // Only display items that are enabled
  const activeItems = allItems.filter((item) => item.enabled !== false);

  const dockNavItems = activeItems.map((item) => ({
    label: item.label,
    alt: item.label,
    icon: getSkillIconElement(item),
    iconSrc: item.iconSrc,
    href: item.href
  }));

  return (
    <section id="skills" className="relative py-16 md:py-24 bg-neutral-950 text-white overflow-hidden border-t border-b border-white/5">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(600px,120vw)] h-[240px] md:h-[300px] bg-emerald-500/10 blur-[130px] rounded-full" />
        <div className="absolute top-1/3 left-1/4 w-[min(400px,100vw)] h-[200px] bg-indigo-500/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 md:px-16 flex flex-col items-center text-center">
        {/* Section Header */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] sm:text-xs font-mono text-neon uppercase tracking-wider mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-neon animate-pulse" />
          <span>{content?.tag_skills || '// 003 - digital stack & tools'}</span>
        </div>

        <h2 className="font-display font-black text-3xl sm:text-5xl md:text-6xl tracking-tight text-white mb-3 sm:mb-4">
          {content?.skills_dock_title || 'Software & Everyday Toolkit'}
        </h2>

        <p className="max-w-xl text-white/60 text-sm md:text-base leading-relaxed mb-8 sm:mb-10">
          {content?.skills_dock_subtitle || 'Aplikasi dan ekosistem kreatif yang biasa saya gunakan untuk merancang visual, mengedit video, hingga deployment sistem.'}
        </p>

        {/* Interactive macOS-Style Dock (grid on mobile, dock on md+) */}
        <div className="w-full flex items-center justify-center py-2 sm:py-4">
          <DockNav
            className="w-full max-w-4xl"
            items={dockNavItems}
          />
        </div>
      </div>
    </section>
  );
}
