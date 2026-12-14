import React, { useEffect } from 'react';
import {
  LayoutDashboard,
  Home,
  User,
  Briefcase,
  GraduationCap,
  FolderGit2,
  Palette,
  Layers,
  HelpCircle,
  MessageSquare,
  Mail,
  Settings,
  LogOut,
  ExternalLink,
  ChevronRight,
  X
} from 'lucide-react';

export default function AdminSidebar({
  activeTab,
  setActiveTab,
  onLogout,
  unreadCount = 0,
  projectsCount = 0,
  designsCount = 0,
  theme = 'light',
  mobileOpen = false,
  onClose
}) {
  const navItems = [
    { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'home', label: 'Home', icon: Home },
    { id: 'about', label: 'About', icon: User },
    { id: 'services', label: 'What I Do', icon: Briefcase },
    { id: 'experience', label: 'Experience', icon: GraduationCap },
    { id: 'projects', label: 'Projects', icon: FolderGit2, badge: projectsCount },
    { id: 'designs', label: 'Design', icon: Palette, badge: designsCount },
    { id: 'skills', label: 'Skills', icon: Layers },
    { id: 'faq', label: 'FAQ', icon: HelpCircle },
    { id: 'testimonials', label: 'Testimonials', icon: MessageSquare },
    { id: 'contact', label: 'Contact', icon: Mail, badge: unreadCount, badgeColor: 'bg-rose-500 text-white' },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen, onClose]);

  const handleSelect = (id) => {
    setActiveTab(id);
    onClose?.();
  };

  const sidebarBody = (isDrawer = false) => (
    <div className="flex flex-col justify-between h-full bg-[#171c2f] text-white select-none">
      <div className="min-h-0 flex-1 flex flex-col">
        {/* Top Brand Logo Bar */}
        <div className="p-5 pb-4 flex items-center justify-between gap-3 border-b border-white/5 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#fabf35] text-[#171c2f] flex items-center justify-center font-display font-black text-xl shadow-md">
              N
            </div>
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-base tracking-tight text-white leading-tight">
                Nuril
              </span>
              <span className="text-[10px] font-mono tracking-widest text-[#fabf35] font-semibold uppercase">
                STUDIO CMS
              </span>
            </div>
          </div>

          {isDrawer && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup menu sidebar"
              className="lg:hidden min-w-[44px] min-h-[44px] rounded-xl bg-white/5 hover:bg-white/10 active:bg-white/15 flex items-center justify-center text-white/80"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Navigation Menu List */}
        <nav className="p-3 sm:p-4 space-y-1 overflow-y-auto flex-1 no-scrollbar" aria-label="Menu CMS">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`w-full min-h-[44px] flex items-center justify-between px-4 py-2.5 rounded-2xl text-xs font-semibold transition-all duration-200 group ${
                  isActive
                    ? 'bg-[#fad4d6] text-[#171c2f] shadow-sm font-bold'
                    : 'text-white/70 hover:text-white hover:bg-white/[0.06] active:bg-white/10'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 transition-transform group-hover:scale-110 ${
                      isActive ? 'text-[#842730]' : 'text-white/50 group-hover:text-white'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>

                {item.badge > 0 && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      isActive
                        ? 'bg-[#842730] text-white'
                        : item.badgeColor || 'bg-white/10 text-white/80'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Footer Actions */}
      <div className="p-4 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))] border-t border-white/5 space-y-2 shrink-0">
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="w-full min-h-[44px] flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-medium text-white/75 hover:text-white hover:bg-white/5 transition-colors"
        >
          <span className="flex items-center gap-2">
            <ExternalLink className="w-3.5 h-3.5 text-neon" />
            <span>Lihat Website</span>
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-white/30" />
        </a>

        <button
          type="button"
          onClick={() => {
            onClose?.();
            onLogout();
          }}
          className="w-full min-h-[44px] flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Keluar (Logout)</span>
        </button>

        <div className="text-center pt-1 font-mono text-[10px] text-white/30 tracking-widest">
          Version 1.0.1
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 xl:w-72 shrink-0 border-r border-white/5 flex-col">
        {sidebarBody(false)}
      </aside>

      {/* Mobile / Tablet Slide-over Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm animate-fadeIn"
            onClick={onClose}
            aria-hidden="true"
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Navigasi CMS"
            className="relative z-10 w-[82vw] max-w-[300px] h-full shadow-2xl border-r border-white/10"
          >
            {sidebarBody(true)}
          </aside>
        </div>
      )}
    </>
  );
}
