import React, { useState, useEffect } from 'react';
import { Lock, AlertCircle, RefreshCw, CheckCircle2 } from 'lucide-react';
import AdminSidebar from '../components/admin/AdminSidebar';
import AdminHeader from '../components/admin/AdminHeader';
import OverviewTab from '../components/admin/tabs/OverviewTab';
import ProjectsTab from '../components/admin/tabs/ProjectsTab';
import DesignsTab from '../components/admin/tabs/DesignsTab';
import ContentTab from '../components/admin/tabs/ContentTab';
import ServicesTab from '../components/admin/tabs/ServicesTab';
import SkillsDockTab from '../components/admin/tabs/SkillsDockTab';
import ExperienceTab from '../components/admin/tabs/ExperienceTab';
import MessagesTab from '../components/admin/tabs/MessagesTab';
import TestimonialsTab from '../components/admin/tabs/TestimonialsTab';
import FaqTab from '../components/admin/tabs/FaqTab';
import SettingsTab from '../components/admin/tabs/SettingsTab';

export default function AdminPage() {
  const [token, setToken] = useState(localStorage.getItem('nuril_admin_token') || '');
  const [username, setUsername] = useState('nuril');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Theme state: 'light' | 'dark'
  const [theme, setTheme] = useState(localStorage.getItem('nuril_admin_theme') || 'light');
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Status & Notifications
  const [saveStatus, setSaveStatus] = useState('');
  const [saveType, setSaveType] = useState('success');
  const [isSaving, setIsSaving] = useState(false);

  // Main CMS Data
  const [dashboardStats, setDashboardStats] = useState(null);
  const [content, setContent] = useState({});
  const [projects, setProjects] = useState([]);
  const [designs, setDesigns] = useState([]);
  const [messages, setMessages] = useState([]);
  const [sections, setSections] = useState([]);
  const [servicesList, setServicesList] = useState([]);

  // Save theme preference
  const toggleTheme = (newTheme) => {
    setTheme(newTheme);
    localStorage.setItem('nuril_admin_theme', newTheme);
  };

  const showNotification = (msg, type = 'success') => {
    setSaveStatus(msg);
    setSaveType(type);
    setTimeout(() => {
      setSaveStatus('');
    }, 3500);
  };

  // Helper fetch with Authorization Bearer
  const authFetch = async (url, options = {}) => {
    const currentToken = token || localStorage.getItem('nuril_admin_token');
    const headers = {
      ...(options.headers || {}),
      Authorization: `Bearer ${currentToken}`
    };

    // Only set application/json if body is not FormData
    if (!(options.body instanceof FormData)) {
      if (!headers['Content-Type']) {
        headers['Content-Type'] = 'application/json';
      }
    } else {
      delete headers['Content-Type'];
    }

    return fetch(url, {
      ...options,
      headers
    });
  };

  // Handle Login
  const handleLogin = async (e) => {
    if (e) e.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password })
      });
      const data = await res.json();

      if (res.ok && data.token) {
        localStorage.setItem('nuril_admin_token', data.token);
        setToken(data.token);
        setPassword('');
        loadDashboardData();
      } else {
        setLoginError(data.error || 'Username atau password salah.');
      }
    } catch (err) {
      setLoginError('Tidak dapat terhubung ke server backend.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('nuril_admin_token');
    setToken('');
  };

  // Load all dashboard data
  const loadDashboardData = async () => {
    if (!token && !localStorage.getItem('nuril_admin_token')) return;

    try {
      // 1. Dashboard stats
      const statsRes = await authFetch('/api/admin/dashboard');
      if (statsRes.status === 401) {
        handleLogout();
        return;
      }
      if (statsRes.ok) setDashboardStats(await statsRes.json());

      // 2. Content
      const contentRes = await authFetch('/api/admin/content');
      if (contentRes.ok) {
        const cData = await contentRes.json();
        setContent(cData);

        // Parse services list if exists in content
        if (cData.services_json) {
          try {
            setServicesList(JSON.parse(cData.services_json));
          } catch (e) {}
        } else {
          // Default services if not yet set
          setServicesList([
            { id: '1', number: '01', title: 'Fullstack Web Development', tools: ['React', 'Next.js', 'Node.js', 'Tailwind', 'PostgreSQL'] },
            { id: '2', number: '02', title: 'Mobile Application Engineering', tools: ['Kotlin', 'Jetpack Compose', 'React Native'] },
            { id: '3', number: '03', title: 'Security Auditing & Hardening', tools: ['Penetration Testing', 'OWASP Top 10', 'System Audits'] }
          ]);
        }
      }

      // 3. Projects
      const projectsRes = await authFetch('/api/admin/projects');
      if (projectsRes.ok) setProjects(await projectsRes.json());

      // 4. Designs
      const designsRes = await authFetch('/api/admin/designs');
      if (designsRes.ok) setDesigns(await designsRes.json());

      // 5. Messages
      const messagesRes = await authFetch('/api/admin/messages');
      if (messagesRes.ok) setMessages(await messagesRes.json());

      // 6. Sections
      const sectionsRes = await authFetch('/api/admin/sections');
      if (sectionsRes.ok) setSections(await sectionsRes.json());
    } catch (err) {
      console.error('Error fetching admin data:', err);
    }
  };

  useEffect(() => {
    if (token) {
      loadDashboardData();
    }
  }, [token]);

  // Save content handler
  const handleSaveContent = async () => {
    setIsSaving(true);
    showNotification('Menyimpan perubahan...', 'loading');
    try {
      const res = await authFetch('/api/admin/content', {
        method: 'PUT',
        body: JSON.stringify(content)
      });
      const data = await res.json();
      if (data.success) {
        showNotification('Semua perubahan teks berhasil disimpan!', 'success');
      } else {
        showNotification(data.error || 'Gagal menyimpan konten', 'error');
      }
    } catch (err) {
      showNotification('Network error saat menyimpan', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  // Save services handler
  const handleSaveServices = async () => {
    setIsSaving(true);
    showNotification('Menyimpan layanan...', 'loading');
    try {
      const payload = {
        ...content,
        services_json: JSON.stringify(servicesList)
      };
      const res = await authFetch('/api/admin/content', {
        method: 'PUT',
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        setContent(payload);
        showNotification('Layanan & tools berhasil disimpan!', 'success');
      } else {
        showNotification(data.error || 'Gagal menyimpan layanan', 'error');
      }
    } catch (err) {
      showNotification('Network error saat menyimpan layanan', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  // ================= RENDER LOGIN IF NOT AUTHENTICATED =================
  if (!token) {
    return (
      <div className="admin-cms min-h-[100dvh] bg-slate-900 flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-md p-6 sm:p-8 rounded-3xl bg-slate-800/90 border border-white/10 shadow-2xl backdrop-blur-xl">
          <div className="flex flex-col items-center text-center mb-6">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center font-display font-black text-2xl shadow-lg shadow-emerald-500/30 mb-3">
              N
            </div>
            <h1 className="font-display font-bold text-xl text-white">Nuril CMS Studio</h1>
            <p className="text-white/50 text-xs font-mono mt-1">// enter administrator credentials</p>
          </div>

          {loginError && (
            <div className="mb-5 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4 text-xs">
            <div>
              <label className="block text-white/80 font-semibold mb-1.5">Username</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="nuril"
                className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-white/10 text-white text-base sm:text-sm placeholder-white/30 outline-none focus:border-emerald-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-white/80 font-semibold mb-1.5">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-white/10 text-white text-base sm:text-sm placeholder-white/30 outline-none focus:border-emerald-500 transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full min-h-[44px] py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 active:scale-[0.99] disabled:opacity-50 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/30 transition-all mt-2"
            >
              {isLoggingIn ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
              <span>{isLoggingIn ? 'Memverifikasi...' : 'Login ke Panel'}</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ================= MAIN MODULAR DASHBOARD =================
  const isDark = theme === 'dark';
  const unreadMessagesCount = messages.filter((m) => !m.is_read).length;

  return (
    <div className="admin-cms min-h-[100dvh] lg:p-5 sm:p-3 transition-colors duration-200 bg-[#121624] flex items-stretch lg:items-center justify-center">
      {/* Outer Curved Container */}
      <div className="w-full max-w-[1700px] min-h-[100dvh] sm:min-h-[calc(100dvh-1.5rem)] lg:h-[calc(100dvh-2.5rem)] sm:rounded-[28px] lg:rounded-[36px] bg-[#171c2f] sm:border sm:border-white/10 overflow-hidden flex shadow-2xl">
        {/* 1. Left Sidebar (Slide-over drawer on mobile, fixed rail on lg+) */}
        <AdminSidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onLogout={handleLogout}
          unreadCount={unreadMessagesCount}
          projectsCount={projects.length}
          designsCount={designs.length}
          theme={theme}
          mobileOpen={mobileSidebarOpen}
          onClose={() => setMobileSidebarOpen(false)}
        />

        {/* 2. Central Main Workspace */}
        <div className="flex-1 flex flex-col min-w-0 min-h-0 bg-[#171c2f]">
          {/* Top Header */}
          <AdminHeader
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            saveStatus={saveStatus}
            saveType={saveType}
            theme={theme}
            toggleTheme={toggleTheme}
            username="nuril"
            onOpenMenu={() => setMobileSidebarOpen(true)}
          />

          {/* Active Tab Body Content */}
          <div className="flex-1 p-1.5 sm:p-3 min-h-0 flex">
            <main className={`flex-1 p-4 sm:p-6 lg:p-8 pb-[max(4.5rem,env(safe-area-inset-bottom))] lg:pb-8 overflow-y-auto rounded-2xl sm:rounded-[2rem] transition-colors shadow-2xl min-w-0 ${
              isDark ? 'bg-dark-950 text-white border border-white/5' : 'bg-[#f8f9fe] text-slate-800 border border-black/5'
            }`}>
              {activeTab === 'overview' && (
                <OverviewTab
                  theme={theme}
                  projects={projects}
                  designs={designs}
                  messages={messages}
                  content={content}
                  setActiveTab={setActiveTab}
                />
              )}

              {(activeTab === 'content' || activeTab === 'home' || activeTab === 'about') && (
                <ContentTab
                  content={content}
                  setContent={setContent}
                  handleSaveContent={handleSaveContent}
                  isSaving={isSaving}
                  authFetch={authFetch}
                  showNotification={showNotification}
                  theme={theme}
                  initialSection={activeTab === 'about' ? 'about' : activeTab === 'home' ? 'hero' : 'all'}
                />
              )}

              {activeTab === 'services' && (
                <ServicesTab
                  servicesList={servicesList}
                  setServicesList={setServicesList}
                  handleSaveServices={handleSaveServices}
                  isSaving={isSaving}
                  theme={theme}
                />
              )}

              {activeTab === 'skills' && (
                <SkillsDockTab
                  content={content}
                  setContent={setContent}
                  handleSaveContent={handleSaveContent}
                  isSaving={isSaving}
                  authFetch={authFetch}
                  showNotification={showNotification}
                  theme={theme}
                />
              )}

              {activeTab === 'experience' && (
                <ExperienceTab
                  content={content}
                  setContent={setContent}
                  authFetch={authFetch}
                  showNotification={showNotification}
                  theme={theme}
                />
              )}

              {activeTab === 'projects' && (
                <ProjectsTab
                  projects={projects}
                  authFetch={authFetch}
                  loadDashboardData={loadDashboardData}
                  showNotification={showNotification}
                  theme={theme}
                />
              )}

              {activeTab === 'designs' && (
                <DesignsTab
                  designs={designs}
                  authFetch={authFetch}
                  loadDashboardData={loadDashboardData}
                  showNotification={showNotification}
                  theme={theme}
                />
              )}

              {activeTab === 'faq' && (
                <FaqTab
                  authFetch={authFetch}
                  showNotification={showNotification}
                  theme={theme}
                />
              )}

              {activeTab === 'testimonials' && (
                <TestimonialsTab
                  authFetch={authFetch}
                  showNotification={showNotification}
                  theme={theme}
                />
              )}

              {(activeTab === 'messages' || activeTab === 'contact') && (
                <MessagesTab
                  messages={messages}
                  authFetch={authFetch}
                  loadDashboardData={loadDashboardData}
                  showNotification={showNotification}
                  theme={theme}
                />
              )}

              {activeTab === 'settings' && (
                <SettingsTab
                  authFetch={authFetch}
                  showNotification={showNotification}
                  theme={theme}
                  sections={sections}
                  loadDashboardData={loadDashboardData}
                />
              )}
            </main>
          </div>
        </div>
      </div>

      {/* Floating Save Status Toast on Mobile (< md) */}
      {saveStatus && (
        <div
          className={`md:hidden fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 right-4 z-50 flex items-center justify-center gap-2 px-4 py-3 rounded-2xl text-xs font-semibold shadow-2xl backdrop-blur-xl border animate-fadeIn ${
            saveType === 'success'
              ? 'bg-emerald-950/90 text-emerald-300 border-emerald-500/40'
              : saveType === 'error'
                ? 'bg-rose-950/90 text-rose-300 border-rose-500/40'
                : 'bg-amber-950/90 text-amber-300 border-amber-500/40'
          }`}
        >
          {saveType === 'success' && <CheckCircle2 className="w-4 h-4 shrink-0" />}
          {saveType === 'error' && <AlertCircle className="w-4 h-4 shrink-0" />}
          {saveType === 'loading' && <RefreshCw className="w-4 h-4 animate-spin shrink-0" />}
          <span className="truncate">{saveStatus}</span>
        </div>
      )}
    </div>
  );
}
