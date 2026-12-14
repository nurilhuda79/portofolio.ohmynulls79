import React from 'react';
import SpotlightCard from '@/components/ui/SpotlightCard';
import {
  GraduationCap,
  Users,
  Award,
  Calendar,
  Building2,
  CheckCircle2,
  ArrowUpRight
} from 'lucide-react';

export const DEFAULT_EXPERIENCES = [
  {
    id: 'exp-1',
    role: 'Kepala Divisi Media & Publikasi',
    organization: 'Himpunan Mahasiswa Informatika (HIMA)',
    period: '2023 - 2024',
    type: 'Organisasi Kampus',
    description: 'Memimpin tim kreatif dalam merancang visual identity, feed Instagram, video reels promosi, serta mengelola publikasi media resmi kampus dengan total jangkauan 10k+ audiens.',
    skills: ['Canva', 'Figma', 'Team Leadership', 'Content Strategy'],
    highlight: '12+ Program Kerja Sukses'
  },
  {
    id: 'exp-2',
    role: 'Mobile Development Cohort',
    organization: 'Bangkit Academy led by Google, Tokopedia, GoTo',
    period: 'Feb 2024 - Jul 2024',
    type: 'Studi Independen & Bootcamp',
    description: 'Menyelesaikan kurikulum intensif Android Native development dengan Kotlin & Jetpack Compose, integrasi TensorFlow Lite model, serta memimpin tim Capstone lintas disiplin.',
    skills: ['Android Studio', 'Kotlin', 'Jetpack Compose', 'Git / GitHub'],
    highlight: 'Top Capstone Team Project'
  },
  {
    id: 'exp-3',
    role: 'Ketua Pelaksana Workshop & Seminar Nasional',
    organization: 'Tech Expo & Talkshow Kampus',
    period: 'Okt 2023',
    type: 'Kepanitiaan Event',
    description: 'Mengorkestrasi gelaran seminar teknologi bertaraf nasional yang dihadiri 300+ peserta. Bertanggung jawab atas koordinasi sponsor, pembicara industri, dan rundown operasional.',
    skills: ['Event Organizing', 'Budgeting', 'Public Speaking', 'Problem Solving'],
    highlight: '300+ Peserta Aktif'
  },
  {
    id: 'exp-4',
    role: 'Staf Departemen Minat & Bakat',
    organization: 'Badan Eksekutif Mahasiswa (BEM)',
    period: '2022 - 2023',
    type: 'Organisasi Kampus',
    description: 'Menginisiasi kompetisi internal e-sports dan desain kreatif antar-angkatan, serta menyusun materi sosialisasi minat bakat mahasiswa.',
    skills: ['Canva', 'Event Coordination', 'Teamwork'],
    highlight: 'Koordinator Lomba Kreatif'
  }
];

export function parseExperiences(jsonString) {
  if (!jsonString) return DEFAULT_EXPERIENCES;
  try {
    const parsed = JSON.parse(jsonString);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch (e) {
    // fallback
  }
  return DEFAULT_EXPERIENCES;
}

export default function ExperienceSection({ content }) {
  const experiences = parseExperiences(content?.experiences_json);

  return (
    <section id="experience" className="relative py-16 sm:py-24 md:py-36 bg-black text-white overflow-hidden border-t border-white/10">
      {/* Background glow effects */}
      <div className="absolute top-1/4 right-0 w-[min(500px,100vw)] h-[360px] md:h-[500px] bg-emerald-500/5 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[min(500px,100vw)] h-[360px] md:h-[500px] bg-cyan-500/5 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-16">
        {/* Section Header */}
        <div className="max-w-2xl mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] sm:tracking-[0.4em] text-neon mb-3">
            <GraduationCap className="w-4 h-4 text-neon shrink-0" />
            <span>{content?.tag_experience || '// 004 - journey & campus involvement'}</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-6xl md:text-7xl tracking-tight text-white">
            {content?.experience_title || 'Experience & Organizations.'}
          </h2>
          <p className="max-w-xl text-neutral-400 text-sm md:text-base leading-relaxed mt-3 sm:mt-4 font-sans">
            {content?.experience_subtitle || 'Jejak langkah di dunia kampus, organisasi mahasiswa, kepanitiaan, hingga program akselerasi teknologi.'}
          </p>
        </div>

        {/* Spotlight Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {experiences.map((exp, index) => {
            return (
              <SpotlightCard
                key={exp.id || index}
                theme="dark"
                spotlightColor="#10b981"
                intensity={0.25}
                spotlightSize={340}
                softness={0.7}
                shape="circle"
                borderGlow={0.7}
                proximity={100}
                smoothing={0.25}
                className="flex flex-col justify-between group border border-white/10 hover:border-emerald-500/30 transition-colors"
                style={{
                  '--spotlight-card-surface': '#141416',
                  '--spotlight-card-border': 'rgba(255, 255, 255, 0.08)',
                }}
              >
                <div>
                  {/* Top metadata pill & period */}
                  <div className="flex items-center justify-between gap-3 mb-5 flex-wrap">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      <Users className="w-3.5 h-3.5" />
                      {exp.type || 'Organisasi Kampus'}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-neutral-400">
                      <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                      {exp.period}
                    </span>
                  </div>

                  {/* Role Title */}
                  <h3 className="font-display font-bold text-xl md:text-2xl text-white group-hover:text-emerald-300 transition-colors tracking-tight mb-1">
                    {exp.role}
                  </h3>

                  {/* Organization name */}
                  <div className="flex items-center gap-1.5 text-sm md:text-base font-medium text-neutral-300 mb-4">
                    <Building2 className="w-4 h-4 text-neon shrink-0" />
                    <span>{exp.organization}</span>
                  </div>

                  {/* Description */}
                  <p className="text-neutral-400 text-sm leading-relaxed mb-6 font-sans">
                    {exp.description}
                  </p>
                </div>

                {/* Bottom Footer: Skills Tags & Highlight */}
                <div className="pt-4 border-t border-white/5 flex flex-col gap-3">
                  {exp.highlight && (
                    <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{exp.highlight}</span>
                    </div>
                  )}

                  {exp.skills && Array.isArray(exp.skills) && exp.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {exp.skills.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-white/5 border border-white/10 text-neutral-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
