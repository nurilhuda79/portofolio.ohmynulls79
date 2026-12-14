import React from 'react';
import { Search, CheckCircle2, AlertCircle, RefreshCw, Eye, Sun, Moon, Menu } from 'lucide-react';

export default function AdminHeader({
  searchQuery,
  setSearchQuery,
  saveStatus,
  saveType,
  theme = 'light',
  toggleTheme,
  username = 'nuril',
  onOpenMenu
}) {
  const isDark = theme === 'dark';

  return (
    <header className="px-3 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-2 sm:gap-4 bg-[#171c2f] text-white border-b border-white/5 select-none transition-colors duration-200 shrink-0">
      <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
        {/* Mobile Sidebar Toggle */}
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="Buka menu navigasi CMS"
          className="lg:hidden min-w-[44px] min-h-[44px] px-3 rounded-xl bg-[#232942] hover:bg-[#2c3454] active:bg-[#343d63] text-white border border-white/10 flex items-center justify-center gap-1.5 shrink-0 transition-colors"
        >
          <Menu className="w-4 h-4" />
          <span className="text-xs font-mono font-semibold hidden xs:inline">Menu</span>
        </button>

        {/* Search Input Box */}
        <div className="relative flex-1 max-w-sm md:max-w-md min-w-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search..."
            className="w-full pl-9 pr-3 py-2 min-h-[40px] rounded-xl text-base sm:text-xs font-sans bg-[#232942] border border-white/10 text-white placeholder-white/40 focus:border-[#fabf35] focus:outline-none transition-all shadow-inner"
          />
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {/* Real-time Save status indicator (Desktop/Tablet) */}
        {saveStatus && (
          <div
            className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium animate-fadeIn ${
              saveType === 'success'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                : saveType === 'error'
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                  : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
            }`}
          >
            {saveType === 'success' && <CheckCircle2 className="w-3.5 h-3.5" />}
            {saveType === 'error' && <AlertCircle className="w-3.5 h-3.5" />}
            {saveType === 'loading' && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
            <span>{saveStatus}</span>
          </div>
        )}

        {/* Live Site Shortcut */}
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          title="Buka Website Publik"
          aria-label="Buka Website Publik"
          className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl bg-[#232942] hover:bg-[#2c3454] text-white/75 hover:text-white border border-white/5 transition-colors"
        >
          <Eye className="w-4 h-4" />
        </a>

        {/* Theme Toggle */}
        {toggleTheme && (
          <button
            type="button"
            onClick={() => toggleTheme(isDark ? 'light' : 'dark')}
            title={`Ganti ke mode ${isDark ? 'terang' : 'gelap'}`}
            aria-label={`Ganti ke mode ${isDark ? 'terang' : 'gelap'}`}
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl bg-[#232942] hover:bg-[#2c3454] text-white/75 hover:text-white border border-white/5 transition-colors"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-sky-300" />}
          </button>
        )}

        {/* User Profile Pill */}
        <div className="flex items-center gap-2 sm:pl-3 sm:py-1 sm:pr-1.5 rounded-full sm:bg-[#232942] sm:border sm:border-white/10">
          <span className="hidden sm:inline font-display font-semibold text-xs text-white capitalize">
            {username}
          </span>
          <img
            src="/fotocard.png"
            alt={username}
            className="w-8 h-8 sm:w-7 sm:h-7 rounded-full object-cover ring-2 ring-[#fabf35]/60 shadow-sm"
          />
        </div>
      </div>
    </header>
  );
}
