import React, { useState, useEffect } from 'react';
import {
  Save,
  User,
  MapPin,
  Globe,
  Phone,
  Mail,
  FileText,
  CreditCard,
  Upload,
  CheckCircle2,
  Palette,
  Image as ImageIcon,
  MessageSquare,
  BarChart3,
  Tag,
  Hash,
  FileDown,
  Type,
  Paintbrush
} from 'lucide-react';

export default function ContentTab({
  content = {},
  setContent,
  handleSaveContent,
  isSaving,
  authFetch,
  showNotification,
  theme = 'light',
  initialSection = 'all'
}) {
  const isDark = theme === 'dark';
  const [uploadingKey, setUploadingKey] = useState(null);
  const [activeSection, setActiveSection] = useState(initialSection || 'all');

  useEffect(() => {
    if (initialSection) {
      setActiveSection(initialSection);
    }
  }, [initialSection]);

  const showHero = activeSection === 'all' || activeSection === 'hero';
  const showAbout = activeSection === 'all' || activeSection === 'about';
  const showTags = activeSection === 'all' || activeSection === 'tags';
  const showColors = activeSection === 'all' || activeSection === 'colors';

  const handleChange = (key, value) => {
    setContent((prev) => ({ ...prev, [key]: value }));
  };

  const handleUploadImage = async (e, key) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    setUploadingKey(key);
    try {
      const res = await authFetch('/api/admin/upload', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (data.url) {
        handleChange(key, data.url);
        // Auto-save to database immediately
        try {
          await authFetch('/api/admin/content', {
            method: 'PUT',
            body: JSON.stringify({ ...content, [key]: data.url })
          });
          if (showNotification) {
            showNotification('Foto berhasil diupload dan langsung tersimpan ke website!', 'success');
          }
        } catch (_) {
          if (showNotification) {
            showNotification('Foto diupload! Klik "Simpan Semua Perubahan" untuk konfirmasi', 'success');
          }
        }
      } else {
        if (showNotification) showNotification(data.error || 'Upload gagal', 'error');
      }
    } catch (err) {
      if (showNotification) showNotification('Network error saat upload', 'error');
    } finally {
      setUploadingKey(null);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-4xl">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-display font-bold text-lg">Site Content & Visual Configuration</h3>
          <p className={`text-xs ${isDark ? 'text-white/50' : 'text-slate-400'}`}>
            Atur warna aksen, foto hero poster, teks scroll reveal, dan profil portofolio
          </p>
        </div>

        <button
          type="button"
          onClick={handleSaveContent}
          disabled={isSaving}
          className="min-h-[44px] w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 active:scale-95 text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-sm transition-all"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? 'Menyimpan...' : 'Simpan Semua Perubahan'}</span>
        </button>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-slate-200/60 dark:bg-dark-900 border border-slate-200/80 dark:border-white/5 overflow-x-auto no-scrollbar text-xs font-semibold">
        {[
          { id: 'all', label: 'Semua Bagian' },
          { id: 'hero', label: '🏠 Home & Hero' },
          { id: 'about', label: '👤 About & 3D Card' },
          { id: 'tags', label: '🏷️ Tags, CV & Footer' },
          { id: 'colors', label: '🎨 Kustomisasi Warna' }
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveSection(tab.id)}
            className={`px-3.5 py-2 rounded-xl transition-all whitespace-nowrap ${
              activeSection === tab.id
                ? 'bg-white dark:bg-white/10 text-slate-900 dark:text-white shadow-xs font-bold'
                : 'text-slate-500 hover:text-slate-900 dark:text-white/50 dark:hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 1, 2, 3: Hero & Home Sections */}
      {showHero && (
        <>
          {/* 1. Hero Poster & Visual Cutout Settings */}
          <div className={`p-6 rounded-3xl border transition-all ${
            isDark ? 'bg-dark-900 border-white/5' : 'bg-white border-slate-100 shadow-xs'
          }`}>
        <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-slate-100 dark:border-white/5">
          <div className="w-8 h-8 rounded-xl bg-rose-500/10 text-rose-500 flex items-center justify-center font-bold">
            <Palette className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-display font-bold text-sm">Hero Poster & Warna Aksen</h4>
            <p className={`text-[11px] ${isDark ? 'text-white/40' : 'text-slate-400'}`}>
              Konfigurasi teks besar di latar belakang dan foto cutout
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
          {/* Accent Color Picker */}
          <div>
            <label className="block font-semibold mb-1.5">Warna Aksen Hero & Teks PORTFOLIO</label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={content.hero_accent_color || '#E50914'}
                onChange={(e) => handleChange('hero_accent_color', e.target.value)}
                className="w-12 h-10 rounded-xl cursor-pointer bg-transparent border-0"
              />
              <input
                type="text"
                value={content.hero_accent_color ?? '#E50914'}
                onChange={(e) => handleChange('hero_accent_color', e.target.value)}
                placeholder="#E50914"
                className={`flex-1 px-3 py-2.5 rounded-xl border outline-none font-mono font-semibold uppercase ${
                  isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              />
            </div>
            <span className="text-[10px] text-white/40 mt-1 block font-mono">
              Contoh: Crimson Red (#E50914), Neon Cyan (#00F0FF), Emerald (#10B981)
            </span>
          </div>

          {/* Background Big Text */}
          <div>
            <label className="block font-semibold mb-1.5">Teks Latar Belakang Raksasa</label>
            <input
              type="text"
              value={content.hero_bg_text ?? ''}
              onChange={(e) => handleChange('hero_bg_text', e.target.value)}
              placeholder="PORTFOLIO"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none font-display font-black tracking-widest uppercase ${
                isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            />
            <span className="text-[10px] text-white/40 mt-1 block font-mono">
              Teks tebal yang berada di belakang tubuh karakter
            </span>
          </div>

          {/* Hero Cutout Photo Upload */}
          <div className="sm:col-span-2 space-y-3 pt-2">
            <label className="block font-semibold mb-1">Foto Cutout Orang di Depan Teks</label>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="relative aspect-3/4 w-24 rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 bg-slate-900 shadow-sm shrink-0">
                <img
                  src={content.hero_photo || '/fotocard.png'}
                  alt="Hero Preview"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 w-full space-y-2">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={content.hero_photo || ''}
                    onChange={(e) => handleChange('hero_photo', e.target.value)}
                    placeholder="/fotocard.png atau upload gambar baru"
                    className={`flex-1 px-3 py-2.5 rounded-xl border outline-none font-mono text-xs ${
                      isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                  />
                  <label className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-semibold cursor-pointer flex items-center gap-1.5 shrink-0 transition-all shadow-sm">
                    <Upload className="w-4 h-4" />
                    <span>{uploadingKey === 'hero_photo' ? 'Uploading...' : 'Upload Foto'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleUploadImage(e, 'hero_photo')}
                      className="hidden"
                    />
                  </label>
                </div>
                <p className="text-[11px] text-white/40">
                  Gunakan foto potret berlatar belakang transparan atau gelap untuk efek depth terbaik.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Scroll Prompt Question (Callout yang Muncul dari Bawah saat Scroll) */}
      <div className={`p-6 rounded-3xl border transition-all ${
        isDark ? 'bg-dark-900 border-white/5' : 'bg-white border-slate-100 shadow-xs'
      }`}>
        <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-slate-100 dark:border-white/5">
          <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold">
            <MessageSquare className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-display font-bold text-sm">Scroll Reveal Prompt (Muncul saat Scroll ke Bawah)</h4>
            <p className={`text-[11px] ${isDark ? 'text-white/40' : 'text-slate-400'}`}>
              Kotak pertanyaan/ajakan yang melayang naik dari bawah saat pengunjung scroll Hero section
            </p>
          </div>
        </div>

        <div className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold mb-1">Pertanyaan / Headline Callout</label>
            <input
              type="text"
              value={content.scroll_prompt_question ?? ''}
              onChange={(e) => handleChange('scroll_prompt_question', e.target.value)}
              placeholder="Apakah Anda butuh bantuan desain & development website?"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none font-display font-bold text-sm ${
                isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Sub-deskripsi Callout</label>
            <textarea
              rows={2}
              value={content.scroll_prompt_sub ?? ''}
              onChange={(e) => handleChange('scroll_prompt_sub', e.target.value)}
              placeholder="Mari diskusikan ide Anda bersama Nuril untuk menciptakan produk digital yang berkesan dan berkinerja tinggi."
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${
                isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            />
          </div>
        </div>
      </div>

      {/* 3. Stat Counters (Kolom Kanan Hero) */}
      <div className={`p-6 rounded-3xl border transition-all ${
        isDark ? 'bg-dark-900 border-white/5' : 'bg-white border-slate-100 shadow-xs'
      }`}>
        <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-slate-100 dark:border-white/5">
          <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold">
            <BarChart3 className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-display font-bold text-sm">Statistik Hero</h4>
            <p className={`text-[11px] ${isDark ? 'text-white/40' : 'text-slate-400'}`}>
              Angka pencapaian di sisi kanan tampilan Hero
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="block font-semibold mb-1">Tahun Pengalaman</label>
            <input
              type="text"
              value={content.stat_years ?? ''}
              onChange={(e) => handleChange('stat_years', e.target.value)}
              placeholder="3+"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none font-mono font-bold ${
                isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Proyek Selesai</label>
            <input
              type="text"
              value={content.stat_projects ?? ''}
              onChange={(e) => handleChange('stat_projects', e.target.value)}
              placeholder="40+"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none font-mono font-bold ${
                isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Klien Puas</label>
            <input
              type="text"
              value={content.stat_clients ?? ''}
              onChange={(e) => handleChange('stat_clients', e.target.value)}
              placeholder="20+"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none font-mono font-bold ${
                isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            />
          </div>
        </div>
      </div>
    </>
  )}

  {/* 4, 5, 6: About & Identity Sections */}
  {showAbout && (
    <>
      {/* 4. Identity & Bio Details */}
      <div className={`p-6 rounded-3xl border transition-all ${
        isDark ? 'bg-dark-900 border-white/5' : 'bg-white border-slate-100 shadow-xs'
      }`}>
        <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-slate-100 dark:border-white/5">
          <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold">
            <User className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-display font-bold text-sm">Identitas & Teks Bio</h4>
            <p className={`text-[11px] ${isDark ? 'text-white/40' : 'text-slate-400'}`}>
              Nama lengkap, role profesi, dan paragraf perkenalan
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-semibold mb-1">Nama Utama</label>
            <input
              type="text"
              value={content.hero_headline_name ?? content.name ?? ''}
              onChange={(e) => {
                handleChange('hero_headline_name', e.target.value);
                handleChange('name', e.target.value);
              }}
              placeholder="NURIL"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none font-bold ${
                isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Role / Profesi</label>
            <input
              type="text"
              value={content.hero_tagline ?? content.role ?? ''}
              onChange={(e) => {
                handleChange('hero_tagline', e.target.value);
                handleChange('role', e.target.value);
              }}
              placeholder="WEB DESIGNER & UI/UX CREATOR"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none font-bold ${
                isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block font-semibold mb-1">Bio / Perkenalan Singkat</label>
            <textarea
              rows={3}
              value={content.hero_bio ?? ''}
              onChange={(e) => handleChange('hero_bio', e.target.value)}
              placeholder="I design and build stylish, user-focused web experiences that combine creativity with strategy. Passionate about clean design, smooth interactions, and solid performance."
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none leading-relaxed ${
                isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            />
          </div>
        </div>
      </div>

      {/* 5. 3D Lanyard Card Badges (Front & Back Faces) */}
      <div className={`p-6 rounded-3xl border transition-all ${
        isDark ? 'bg-dark-900 border-white/5' : 'bg-white border-slate-100 shadow-xs'
      }`}>
        <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-slate-100 dark:border-white/5">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/10 text-cyan-500 flex items-center justify-center font-bold">
            <CreditCard className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-display font-bold text-sm">3D Physics Lanyard Card (Foto & ID Badge)</h4>
            <p className={`text-[11px] ${isDark ? 'text-white/40' : 'text-slate-400'}`}>
              Ganti foto depan dan kartu belakang yang tampil di kartu lanyard interaktif
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-xs">
          {/* Front Photo */}
          <div className="space-y-3">
            <div className="font-semibold text-xs flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Sisi Depan (Foto Nuril)</span>
            </div>

            <div className="relative aspect-3/4 max-w-[190px] rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 bg-slate-900 shadow-sm group">
              <img
                src={content.lanyard_front_image || '/fotocard.png'}
                alt="Front Preview"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md text-white font-mono text-[9px] uppercase">
                Front Face
              </span>
            </div>

            <div className="flex items-center gap-2 max-w-sm">
              <input
                type="text"
                value={content.lanyard_front_image || ''}
                onChange={(e) => handleChange('lanyard_front_image', e.target.value)}
                placeholder="/fotocard.png atau upload"
                className={`flex-1 px-3 py-2 rounded-xl border outline-none font-mono text-[11px] ${
                  isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              />
              <label className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-semibold cursor-pointer flex items-center gap-1.5 shrink-0 transition-all shadow-xs">
                <Upload className="w-3.5 h-3.5" />
                <span>{uploadingKey === 'lanyard_front_image' ? 'Uploading...' : 'Upload'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleUploadImage(e, 'lanyard_front_image')}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Back Card Badge */}
          <div className="space-y-3">
            <div className="font-semibold text-xs flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cyan-500" />
              <span>Sisi Belakang (ID Access Badge)</span>
            </div>

            <div className="relative aspect-3/4 max-w-[190px] rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 bg-slate-900 shadow-sm group">
              <img
                src={content.lanyard_back_image || '/cardback.jpg'}
                alt="Back Preview"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md text-white font-mono text-[9px] uppercase">
                Back Face
              </span>
            </div>

            <div className="flex items-center gap-2 max-w-sm">
              <input
                type="text"
                value={content.lanyard_back_image || ''}
                onChange={(e) => handleChange('lanyard_back_image', e.target.value)}
                placeholder="/cardback.jpg atau upload"
                className={`flex-1 px-3 py-2 rounded-xl border outline-none font-mono text-[11px] ${
                  isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              />
              <label className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-semibold cursor-pointer flex items-center gap-1.5 shrink-0 transition-all shadow-xs">
                <Upload className="w-3.5 h-3.5" />
                <span>{uploadingKey === 'lanyard_back_image' ? 'Uploading...' : 'Upload'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleUploadImage(e, 'lanyard_back_image')}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* 6. About Manifesto */}
      <div className={`p-6 rounded-3xl border transition-all ${
        isDark ? 'bg-dark-900 border-white/5' : 'bg-white border-slate-100 shadow-xs'
      }`}>
        <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-slate-100 dark:border-white/5">
          <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-display font-bold text-sm">About Section Manifesto</h4>
            <p className={`text-[11px] ${isDark ? 'text-white/40' : 'text-slate-400'}`}>
              Paragraf filosofi yang ditampilkan di sebelah kartu Lanyard 3D
            </p>
          </div>
        </div>

        <div className="text-xs">
          <label className="block font-semibold mb-1.5">Isi Manifesto / Tentang Saya</label>
          <textarea
            rows={4}
            value={content.about_manifesto || ''}
            onChange={(e) => handleChange('about_manifesto', e.target.value)}
            placeholder="Tuliskan cerita dan pendekatan kerjamu..."
            className={`w-full px-3.5 py-2.5 rounded-xl border outline-none leading-relaxed font-sans ${
              isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
            }`}
          />
        </div>
      </div>
    </>
  )}

  {/* 7, 8, 9: Tags, CV, Footer Sections */}
  {showTags && (
    <>
      {/* 7. Section Tags Editor (// 001 - // 006) */}
      <div className={`p-6 rounded-3xl border transition-all ${
        isDark ? 'bg-dark-900 border-white/5' : 'bg-white border-slate-100 shadow-xs'
      }`}>
        <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-slate-100 dark:border-white/5">
          <div className="w-8 h-8 rounded-xl bg-neon/10 text-neon flex items-center justify-center font-bold">
            <Tag className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-display font-bold text-sm">Header Sub-Tag Seksi (// 001 - // 006)</h4>
            <p className={`text-[11px] ${isDark ? 'text-white/40' : 'text-slate-400'}`}>
              Ubah teks label monospace '//' di setiap section agar urut dan sesuai gaya kamu
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-semibold mb-1 text-white/80">001 - About / Filosofi</label>
            <input
              type="text"
              value={content.tag_about ?? '// 001 - philosophy & identity'}
              onChange={(e) => handleChange('tag_about', e.target.value)}
              placeholder="// 001 - philosophy & identity"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none font-mono text-xs ${
                isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            />
          </div>

          <div>
            <label className="block font-semibold mb-1 text-white/80">002 - Services / What I Do</label>
            <input
              type="text"
              value={content.tag_services ?? '// 002 - disciplines & capability'}
              onChange={(e) => handleChange('tag_services', e.target.value)}
              placeholder="// 002 - disciplines & capability"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none font-mono text-xs ${
                isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            />
          </div>

          <div>
            <label className="block font-semibold mb-1 text-white/80">003 - Works & Projects</label>
            <input
              type="text"
              value={content.tag_projects ?? '// 003 - selected works & case studies'}
              onChange={(e) => handleChange('tag_projects', e.target.value)}
              placeholder="// 003 - selected works & case studies"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none font-mono text-xs ${
                isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            />
          </div>

          <div>
            <label className="block font-semibold mb-1 text-white/80">004 - Design Gallery</label>
            <input
              type="text"
              value={content.tag_designs ?? '// 004 - design gallery'}
              onChange={(e) => handleChange('tag_designs', e.target.value)}
              placeholder="// 004 - design gallery"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none font-mono text-xs ${
                isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            />
          </div>

          <div>
            <label className="block font-semibold mb-1 text-white/80">005 - Testimonials / Feedback</label>
            <input
              type="text"
              value={content.tag_testimonials ?? '// 005 - client voices & feedback'}
              onChange={(e) => handleChange('tag_testimonials', e.target.value)}
              placeholder="// 005 - client voices & feedback"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none font-mono text-xs ${
                isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            />
          </div>

          <div>
            <label className="block font-semibold mb-1 text-white/80">006 - Contact / Transmission</label>
            <input
              type="text"
              value={content.tag_contact ?? '// 006 - direct transmission'}
              onChange={(e) => handleChange('tag_contact', e.target.value)}
              placeholder="// 006 - direct transmission"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none font-mono text-xs ${
                isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            />
          </div>
        </div>
      </div>

      {/* 8. CV / Resume & Action Button Configuration */}
      <div className={`p-6 rounded-3xl border transition-all ${
        isDark ? 'bg-dark-900 border-white/5' : 'bg-white border-slate-100 shadow-xs'
      }`}>
        <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-slate-100 dark:border-white/5">
          <div className="w-8 h-8 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center font-bold">
            <FileDown className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-display font-bold text-sm">Dokumen CV / Resume & Tombol Aksi</h4>
            <p className={`text-[11px] ${isDark ? 'text-white/40' : 'text-slate-400'}`}>
              Upload file PDF CV atau tempel tautan Google Drive / link dokumen kamu
            </p>
          </div>
        </div>

        <div className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold mb-1">File Dokumen CV (PDF / DOC) atau Link</label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={content.cv_url ?? ''}
                onChange={(e) => handleChange('cv_url', e.target.value)}
                placeholder="/uploads/cv-nuril.pdf atau https://drive.google.com/..."
                className={`flex-1 px-3.5 py-2.5 rounded-xl border outline-none font-mono text-xs ${
                  isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              />
              <label className="px-4 py-2.5 rounded-xl bg-blue-500 hover:bg-blue-600 active:scale-95 text-white font-semibold cursor-pointer flex items-center gap-1.5 shrink-0 transition-all shadow-sm">
                <Upload className="w-4 h-4" />
                <span>{uploadingKey === 'cv_url' ? 'Uploading...' : 'Upload PDF'}</span>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx,application/pdf"
                  onChange={(e) => handleUploadImage(e, 'cv_url')}
                  className="hidden"
                />
              </label>
            </div>
            <p className="text-[11px] text-white/40 mt-1.5">
              💡 <em>Catatan:</em> Jika CV belum diupload atau dikosongkan, tombol di web akan menampilkan pesan ramah bahwa CV sedang dalam proses penyusunan.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div>
              <label className="block font-semibold mb-1">Label Tombol CV</label>
              <input
                type="text"
                value={content.cv_button_text ?? ''}
                onChange={(e) => handleChange('cv_button_text', e.target.value)}
                placeholder="Lihat CV"
                className={`w-full px-3.5 py-2.5 rounded-xl border outline-none font-semibold ${
                  isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 9. Teks Branding Footer Raksasa */}
      <div className={`p-6 rounded-3xl border transition-all ${
        isDark ? 'bg-dark-900 border-white/5' : 'bg-white border-slate-100 shadow-xs'
      }`}>
        <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-slate-100 dark:border-white/5">
          <div className="w-8 h-8 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center font-bold">
            <Type className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-display font-bold text-sm">Teks Footer & Motto</h4>
            <p className={`text-[11px] ${isDark ? 'text-white/40' : 'text-slate-400'}`}>
              Ubah teks tipografi raksasa di bagian paling bawah halaman web
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-semibold mb-1">Teks Tipografi Footer Raksasa</label>
            <input
              type="text"
              value={content.footer_brand_name ?? ''}
              onChange={(e) => handleChange('footer_brand_name', e.target.value)}
              placeholder="NURIL"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none font-display font-black tracking-wider uppercase text-sm ${
                isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            />
            <span className="text-[10px] text-white/40 mt-1 block font-mono">
              (File source code berada di src/components/Footer.jsx)
            </span>
          </div>

          <div>
            <label className="block font-semibold mb-1">Motto Footer</label>
            <input
              type="text"
              value={content.motto ?? ''}
              onChange={(e) => handleChange('motto', e.target.value)}
              placeholder='"Setiap skrip adalah perlindungan. Setiap fungsi adalah inovasi."'
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none italic ${
                isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            />
          </div>
        </div>
      </div>
    </>
  )}

  {/* 10: Colors & Theme Section */}
  {showColors && (
    <>
      {/* 10. Kustomisasi Semua Warna (Theme & Colors) */}
      <div className={`p-6 rounded-3xl border transition-all ${
        isDark ? 'bg-dark-900 border-white/5' : 'bg-white border-slate-100 shadow-xs'
      }`}>
        <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-slate-100 dark:border-white/5">
          <div className="w-8 h-8 rounded-xl bg-rose-500/10 text-rose-500 flex items-center justify-center font-bold">
            <Paintbrush className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-display font-bold text-sm">Kustomisasi Semua Warna Website</h4>
            <p className={`text-[11px] ${isDark ? 'text-white/40' : 'text-slate-400'}`}>
              Atur palet warna tombol utama, tombol CV, tag monospace, dan aksen glow secara dinamis
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          {/* Warna Aksen Utama */}
          <div>
            <label className="block font-semibold mb-1">Aksen Utama & Hero</label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={content.hero_accent_color || '#E50914'}
                onChange={(e) => handleChange('hero_accent_color', e.target.value)}
                className="w-9 h-9 rounded-xl cursor-pointer bg-transparent border-0"
              />
              <input
                type="text"
                value={content.hero_accent_color ?? '#E50914'}
                onChange={(e) => handleChange('hero_accent_color', e.target.value)}
                placeholder="#E50914"
                className={`flex-1 px-2.5 py-2 rounded-xl border outline-none font-mono text-[11px] uppercase ${
                  isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              />
            </div>
          </div>

          {/* Warna Tombol Utama */}
          <div>
            <label className="block font-semibold mb-1">Tombol "Hubungi Sekarang"</label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={content.btn_primary_color || content.hero_accent_color || '#E50914'}
                onChange={(e) => handleChange('btn_primary_color', e.target.value)}
                className="w-9 h-9 rounded-xl cursor-pointer bg-transparent border-0"
              />
              <input
                type="text"
                value={content.btn_primary_color ?? content.hero_accent_color ?? '#E50914'}
                onChange={(e) => handleChange('btn_primary_color', e.target.value)}
                placeholder="#E50914"
                className={`flex-1 px-2.5 py-2 rounded-xl border outline-none font-mono text-[11px] uppercase ${
                  isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              />
            </div>
          </div>

          {/* Warna Tombol CV */}
          <div>
            <label className="block font-semibold mb-1">Tombol "Lihat CV"</label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={content.btn_cv_color || '#27272a'}
                onChange={(e) => handleChange('btn_cv_color', e.target.value)}
                className="w-9 h-9 rounded-xl cursor-pointer bg-transparent border-0"
              />
              <input
                type="text"
                value={content.btn_cv_color ?? '#27272a'}
                onChange={(e) => handleChange('btn_cv_color', e.target.value)}
                placeholder="#27272a"
                className={`flex-1 px-2.5 py-2 rounded-xl border outline-none font-mono text-[11px] uppercase ${
                  isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              />
            </div>
          </div>

          {/* Warna Tag Monospace */}
          <div>
            <label className="block font-semibold mb-1">Warna Sub-tag //</label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={content.tag_color || '#38bdf8'}
                onChange={(e) => handleChange('tag_color', e.target.value)}
                className="w-9 h-9 rounded-xl cursor-pointer bg-transparent border-0"
              />
              <input
                type="text"
                value={content.tag_color ?? '#38bdf8'}
                onChange={(e) => handleChange('tag_color', e.target.value)}
                placeholder="#38bdf8"
                className={`flex-1 px-2.5 py-2 rounded-xl border outline-none font-mono text-[11px] uppercase ${
                  isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  )}
</div>
  );
}
