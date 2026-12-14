import React from 'react';
import {
  FolderGit2,
  Eye,
  Star,
  ExternalLink,
  Plus,
  Mail,
  Palette,
  Calendar,
  Clock,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  CheckCircle2
} from 'lucide-react';

export default function OverviewTab({
  theme = 'light',
  projects = [],
  designs = [],
  messages = [],
  content = {},
  setActiveTab
}) {
  const isDark = theme === 'dark';
  const unreadMessages = messages.filter((m) => !m.is_read).length;
  const username = content?.name || 'Nuril';

  // Current day of month for the mini calendar
  const today = new Date().getDate();
  const days = [today - 3, today - 2, today - 1, today, today + 1, today + 2, today + 3];

  return (
    <div className="space-y-6 animate-fadeIn text-slate-800 dark:text-slate-100">
      {/* Upper Section: Welcome Banner + Pastel Metric Cards (Matching Gambar 1) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* 1. Warm Yellow Welcome Banner (Matching Gambar 1 "Hello Sarah!") */}
        <div className="lg:col-span-8 p-6 sm:p-8 rounded-3xl bg-[#f7ca55] text-[#171c2f] flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm relative overflow-hidden">
          <div className="space-y-3 z-10 max-w-md">
            <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight">
              Hello {username}!
            </h2>
            <p className="text-xs sm:text-sm text-[#171c2f]/80 leading-relaxed font-medium">
              Selamat datang kembali di panel studio. Kelola karya digital, respons pesan calon klien, dan pantau performa website Anda secara terpusat.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => setActiveTab('projects')}
                className="min-h-[44px] px-4 sm:px-5 py-2.5 rounded-xl bg-[#171c2f] hover:bg-[#232942] text-white text-xs font-bold transition-all shadow-md hover:scale-105 active:scale-95 flex items-center gap-2"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Proyek Baru</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('home')}
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white/40 hover:bg-white/60 text-[#171c2f] text-xs font-bold transition-all"
              >
                Edit Hero Section
              </button>
            </div>
          </div>

          {/* Banner Graphic/Illustration Placeholder */}
          <div className="shrink-0 w-36 h-36 sm:w-44 sm:h-44 rounded-2xl bg-white/20 backdrop-blur-xs border border-white/30 flex flex-col items-center justify-center p-4 text-center shadow-inner">
            <div className="w-14 h-14 rounded-2xl bg-[#171c2f] text-[#f7ca55] flex items-center justify-center font-display font-black text-2xl shadow-md mb-2">
              ⚡
            </div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#171c2f]/80">
              PORTFOLIO ACTIVE
            </span>
            <span className="text-[11px] font-semibold text-[#171c2f]">
              Ready for Clients
            </span>
          </div>
        </div>

        {/* 2. Three Pastel Metric Cards (Matching Gambar 1 Right Column) */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-3 sm:gap-4">
          {/* Card 1: Total Visits / Audience (Pastel Cyan) */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#d0f2fa] text-[#0f5466] border border-[#b8e8f3] flex items-center justify-between shadow-xs">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#0f5466]/15 flex items-center justify-center">
                <Eye className="w-5 h-5 text-[#0f5466]" />
              </div>
              <div>
                <div className="font-display font-black text-2xl leading-none">
                  1,480+
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-wider opacity-75 mt-1">
                  Total Pageviews
                </div>
              </div>
            </div>
            <TrendingUp className="w-4 h-4 opacity-50" />
          </div>

          {/* Card 2: Total Projects (Pastel Lilac/Purple) */}
          <div
            onClick={() => setActiveTab('projects')}
            className="p-4 sm:p-5 rounded-2xl bg-[#dedbfb] text-[#36306c] border border-[#d0caf6] flex items-center justify-between shadow-xs cursor-pointer hover:scale-[1.02] transition-transform"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#36306c]/15 flex items-center justify-center">
                <FolderGit2 className="w-5 h-5 text-[#36306c]" />
              </div>
              <div>
                <div className="font-display font-black text-2xl leading-none">
                  {projects.length < 10 ? `0${projects.length}` : projects.length}
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-wider opacity-75 mt-1">
                  Katalog Proyek
                </div>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 opacity-50" />
          </div>

          {/* Card 3: Incoming Messages / Requests (Pastel Pink/Peach) */}
          <div
            onClick={() => setActiveTab('contact')}
            className="p-4 sm:p-5 rounded-2xl bg-[#fad4d6] text-[#71272d] border border-[#f3c2c5] flex items-center justify-between shadow-xs cursor-pointer hover:scale-[1.02] transition-transform"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#71272d]/15 flex items-center justify-center">
                <Mail className="w-5 h-5 text-[#71272d]" />
              </div>
              <div>
                <div className="font-display font-black text-2xl leading-none">
                  {unreadMessages < 10 ? `0${unreadMessages}` : unreadMessages}
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-wider opacity-75 mt-1">
                  Pesan Belum Dibaca
                </div>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 opacity-50" />
          </div>
        </div>
      </div>

      {/* Lower Section: Top Projects List + Activity / Calendar Card (Matching Gambar 1) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
        {/* Left: Top Projects Table (Matching Gambar 1 "Top articles") */}
        <div className="lg:col-span-8 p-6 sm:p-7 rounded-3xl bg-white dark:bg-dark-900 border border-slate-200/80 dark:border-white/5 shadow-xs">
          <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100 dark:border-white/5">
            <div>
              <h3 className="font-display font-black text-lg tracking-tight">
                Top Projects & Works
              </h3>
              <p className="text-xs text-slate-500 dark:text-white/40">
                Karya unggulan yang sedang aktif ditampilkan pada portofolio Anda
              </p>
            </div>
            <button
              onClick={() => setActiveTab('projects')}
              className="text-xs font-semibold text-slate-600 dark:text-white/70 hover:text-black dark:hover:text-white flex items-center gap-1"
            >
              <span>Kelola Semua</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-4">
            {projects.slice(0, 4).map((proj, idx) => (
              <div
                key={proj.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 sm:p-4 rounded-2xl bg-slate-50/80 dark:bg-dark-800 hover:bg-slate-100 dark:hover:bg-dark-700/80 border border-slate-200/50 dark:border-white/5 transition-all group gap-4"
              >
                {/* Ranking Index + Thumbnail + Title */}
                <div className="flex items-center gap-4">
                  <span className="font-mono font-bold text-sm text-slate-400 dark:text-white/30 w-6">
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <img
                    src={proj.cover_image || '/project-bangkit.png'}
                    alt={proj.title}
                    className="w-12 h-12 rounded-xl object-cover border border-slate-200 dark:border-white/10 shrink-0"
                  />

                  <div>
                    <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {proj.title}
                    </h4>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-white/40 block mt-0.5">
                      {proj.category || 'PROJECT'} · {proj.year || '2024'}
                    </span>
                  </div>
                </div>

                {/* Right Metadata / Stats */}
                <div className="flex items-center gap-4 text-xs font-mono text-slate-500 dark:text-white/50 justify-end">
                  <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white dark:bg-dark-900 border border-slate-200/80 dark:border-white/10">
                    <Eye className="w-3.5 h-3.5 text-slate-400" />
                    <span>{proj.published ? 'Published' : 'Draft'}</span>
                  </span>

                  {proj.live_url && (
                    <a
                      href={proj.live_url}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-dark-900 text-slate-400 hover:text-slate-800 dark:hover:text-white transition-colors"
                      title="Lihat Link Live"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            ))}

            {projects.length === 0 && (
              <div className="py-12 text-center text-slate-400 dark:text-white/40 text-xs">
                Belum ada proyek yang ditambahkan. Klik "Tambah Proyek Baru" di atas!
              </div>
            )}
          </div>
        </div>

        {/* Right: Activity & Mini-Calendar (Matching Gambar 1 "Today's artical" & Calendar) */}
        <div className="lg:col-span-4 p-6 sm:p-7 rounded-3xl bg-[#fef8ea] dark:bg-dark-900 border border-[#f5e6c7] dark:border-white/5 text-slate-800 dark:text-white flex flex-col justify-between shadow-xs">
          <div>
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <span className="font-display font-bold text-sm tracking-tight">
                Activity Calendar
              </span>
              <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-amber-200/50 dark:bg-amber-500/20 text-amber-900 dark:text-amber-300">
                {new Date().toLocaleString('default', { month: 'short', year: 'numeric' })}
              </span>
            </div>

            {/* Mini Calendar Week Strip (Matching Gambar 1 `< 8 9 10 11 12 13 14 >`) */}
            <div className="py-3 px-2 rounded-2xl bg-white/70 dark:bg-dark-800 border border-amber-200/60 dark:border-white/5 mb-5 flex items-center justify-between font-mono text-xs select-none">
              <ChevronLeft className="w-3.5 h-3.5 text-slate-400 cursor-pointer" />
              {days.map((d) => {
                const isSelected = d === today;
                return (
                  <div
                    key={d}
                    className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                      isSelected
                        ? 'bg-[#171c2f] text-white shadow-sm'
                        : 'text-slate-600 dark:text-white/60 hover:bg-black/5 dark:hover:bg-white/5'
                    }`}
                  >
                    {d}
                  </div>
                );
              })}
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 cursor-pointer" />
            </div>

            {/* Recent Messages Activity List */}
            <div className="space-y-3">
              <h4 className="text-[11px] font-mono uppercase tracking-wider text-slate-400 dark:text-white/40 mb-2">
                Pesan Masuk Terbaru
              </h4>

              {messages.slice(0, 3).map((m) => (
                <div
                  key={m.id}
                  onClick={() => setActiveTab('contact')}
                  className="p-3 rounded-xl bg-white/60 dark:bg-dark-800 border border-amber-200/40 dark:border-white/5 hover:bg-white dark:hover:bg-dark-700/80 transition-colors cursor-pointer text-xs"
                >
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 dark:text-white/40 mb-1">
                    <span className="font-bold text-slate-700 dark:text-white/80">
                      {m.name}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-white/70 truncate">
                    {m.message}
                  </p>
                </div>
              ))}

              {messages.length === 0 && (
                <div className="py-6 text-center text-slate-400 dark:text-white/40 text-xs">
                  Tidak ada pesan baru.
                </div>
              )}
            </div>
          </div>

          {/* Quick CMS Status */}
          <div className="pt-4 mt-4 border-t border-amber-200/50 dark:border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-white/40">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>System Online</span>
            </span>
            <span>SQLite v3</span>
          </div>
        </div>
      </div>
    </div>
  );
}
