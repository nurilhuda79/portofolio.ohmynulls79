import React, { useState } from 'react';
import {
  Plus,
  Trash2,
  Edit2,
  ExternalLink,
  Eye,
  EyeOff,
  Save,
  CheckCircle2,
  RefreshCw,
  AppWindow,
  HelpCircle,
  Upload
} from 'lucide-react';
import { DockNav } from '@/components/ui/dock-nav';
import { SKILL_PRESETS, getSkillIconElement } from '@/components/ui/skill-icons';
import { parseSkillItems, DEFAULT_SKILL_ITEMS } from '@/components/SkillsDockSection';

export default function SkillsDockTab({
  content = {},
  setContent,
  handleSaveContent,
  isSaving,
  authFetch,
  showNotification,
  theme = 'light'
}) {
  const isDark = theme === 'dark';
  const skillItems = parseSkillItems(content?.skills_dock_json);

  const [items, setItems] = useState(skillItems);
  const [editingItem, setEditingItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [uploading, setUploading] = useState(false);

  // Form state
  const [formLabel, setFormLabel] = useState('');
  const [formPreset, setFormPreset] = useState('canva');
  const [formIconSrc, setFormIconSrc] = useState('');
  const [formEnabled, setFormEnabled] = useState(true);

  const openCreateModal = () => {
    setEditingItem(null);
    setFormLabel('');
    setFormPreset('canva');
    setFormIconSrc('');
    setFormEnabled(true);
    setIsModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setFormLabel(item.label || '');
    setFormPreset(item.preset || 'canva');
    setFormIconSrc(item.iconSrc || '');
    setFormEnabled(item.enabled !== false);
    setIsModalOpen(true);
  };

  const handleToggle = (id) => {
    const updated = items.map((it) =>
      it.id === id ? { ...it, enabled: !it.enabled } : it
    );
    setItems(updated);
    saveUpdatedItems(updated);
  };

  const handleDelete = (id) => {
    if (!window.confirm('Yakin ingin menghapus icon skill ini dari dock?')) return;
    const updated = items.filter((it) => it.id !== id);
    setItems(updated);
    saveUpdatedItems(updated);
  };

  const handleSaveModal = (e) => {
    e.preventDefault();
    if (!formLabel.trim()) {
      showNotification('Nama aplikasi/skill wajib diisi!', 'error');
      return;
    }

    let updated;
    if (editingItem) {
      updated = items.map((it) =>
        it.id === editingItem.id
          ? {
              ...it,
              label: formLabel.trim(),
              preset: formPreset,
              iconSrc: formIconSrc.trim(),
              enabled: formEnabled
            }
          : it
      );
    } else {
      const newItem = {
        id: 'skill-' + Date.now(),
        label: formLabel.trim(),
        preset: formPreset,
        iconSrc: formIconSrc.trim(),
        enabled: formEnabled
      };
      updated = [...items, newItem];
    }

    setItems(updated);
    saveUpdatedItems(updated);
    setIsModalOpen(false);
  };

  const saveUpdatedItems = async (newItemsList) => {
    const jsonStr = JSON.stringify(newItemsList);
    setContent((prev) => ({ ...prev, skills_dock_json: jsonStr }));

    try {
      const res = await authFetch('/api/admin/content', {
        method: 'PUT',
        body: JSON.stringify({
          ...content,
          skills_dock_json: jsonStr
        })
      });
      if (res.ok) {
        showNotification('Daftar icon skill dock berhasil diperbarui!');
      } else {
        showNotification('Gagal menyimpan perubahan ke server.', 'error');
      }
    } catch (err) {
      showNotification('Terjadi kesalahan jaringan.', 'error');
    }
  };

  const handleCustomUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);
    setUploading(true);

    try {
      const res = await authFetch('/api/admin/upload', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (data.url) {
        setFormIconSrc(data.url);
        showNotification('Icon berhasil di-upload!');
      }
    } catch (e) {
      showNotification('Gagal upload icon.', 'error');
    } finally {
      setUploading(false);
    }
  };

  // Preview items
  const activePreviewItems = items
    .filter((it) => it.enabled !== false)
    .map((it) => ({
      label: it.label,
      href: it.href || '#',
      icon: getSkillIconElement(it),
      iconSrc: it.iconSrc
    }));

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-16">
      {/* Header Banner */}
      <div className={`p-6 md:p-8 rounded-3xl border ${
        isDark ? 'bg-neutral-900/80 border-neutral-800' : 'bg-white border-neutral-200 shadow-sm'
      }`}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 mb-2">
              <AppWindow className="w-3.5 h-3.5" />
              <span>macOS Dock Navigation</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-display font-black tracking-tight">
              My Skills & App Icons
            </h2>
            <p className="text-sm opacity-70 mt-1 max-w-xl">
              Atur aplikasi apa saja yang tampil di dock navigation (Canva, Figma, Photoshop, Premiere, VS Code, dll). Kamu bisa toggle tampil/sembunyi, ubah link, dan tambah icon baru.
            </p>
          </div>

          <button
            onClick={openCreateModal}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-sm transition-all shadow-lg shadow-emerald-500/20 hover:scale-[1.02] active:scale-[0.98] shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Icon Aplikasi</span>
          </button>
        </div>

        {/* Live Dock Preview */}
        <div className={`mt-8 p-6 rounded-2xl border ${
          isDark ? 'bg-black/60 border-neutral-800' : 'bg-neutral-100 border-neutral-200'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono font-bold tracking-wider uppercase opacity-60">
              Live Preview di Portfolio ({activePreviewItems.length} Aktif)
            </span>
            <span className="text-xs font-mono opacity-50">Coba arahkan kursor ke icon</span>
          </div>

          <div className="flex items-center justify-center py-4 overflow-x-auto">
            {activePreviewItems.length > 0 ? (
              <DockNav items={activePreviewItems} />
            ) : (
              <p className="text-xs opacity-50 py-4 font-mono">
                Semua icon sedang disembunyikan. Klik tombol "Tampilkan" di bawah untuk mengaktifkan.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Grid of App Icons Management */}
      <div className={`p-6 md:p-8 rounded-3xl border ${
        isDark ? 'bg-neutral-900/80 border-neutral-800' : 'bg-white border-neutral-200 shadow-sm'
      }`}>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-display font-bold">
            Daftar Icon Aplikasi ({items.length})
          </h3>
          <span className="text-xs font-mono opacity-50">
            Klik toggle mata untuk menampilkan/menyembunyikan
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item) => {
            const isEnabled = item.enabled !== false;
            return (
              <div
                key={item.id}
                className={`p-4 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                  isEnabled
                    ? isDark
                      ? 'bg-neutral-800/60 border-neutral-700/80'
                      : 'bg-neutral-50 border-neutral-200'
                    : isDark
                    ? 'bg-neutral-900/30 border-neutral-800/40 opacity-50'
                    : 'bg-neutral-100/50 border-neutral-200/50 opacity-50'
                }`}
              >
                {/* Left: Icon & Label */}
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-xl bg-neutral-950/60 p-2 flex items-center justify-center border border-white/10 shrink-0">
                    {getSkillIconElement(item)}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-sm truncate">{item.label}</h4>
                    <p className="text-xs opacity-50 font-mono truncate">
                      {item.preset ? `Preset: ${item.preset}` : 'Custom Icon'}
                    </p>
                  </div>
                </div>

                {/* Right: Actions */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => handleToggle(item.id)}
                    title={isEnabled ? 'Sembunyikan dari dock' : 'Tampilkan di dock'}
                    className={`p-2 rounded-xl transition-colors ${
                      isEnabled
                        ? 'text-emerald-500 bg-emerald-500/10 hover:bg-emerald-500/20'
                        : 'text-neutral-400 bg-neutral-500/10 hover:bg-neutral-500/20'
                    }`}
                  >
                    {isEnabled ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>

                  <button
                    onClick={() => openEditModal(item)}
                    title="Edit Icon"
                    className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-neutral-700/50 transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleDelete(item.id)}
                    title="Hapus"
                    className="p-2 rounded-xl text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className={`w-full max-w-lg max-h-[90dvh] overflow-y-auto rounded-3xl p-5 sm:p-6 md:p-8 border shadow-2xl ${
            isDark ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-white border-neutral-200 text-black'
          }`}>
            <h3 className="text-xl font-display font-black mb-4">
              {editingItem ? 'Edit Icon Aplikasi' : 'Tambah Icon Aplikasi Baru'}
            </h3>

            <form onSubmit={handleSaveModal} className="space-y-4">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider opacity-70 mb-1.5">
                  Nama Aplikasi / Skill
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Canva, Figma, Blender, dll."
                  value={formLabel}
                  onChange={(e) => setFormLabel(e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition-all ${
                    isDark ? 'bg-neutral-800 border-neutral-700 focus:border-emerald-500' : 'bg-neutral-50 border-neutral-300 focus:border-emerald-600'
                  }`}
                />
              </div>

              {/* Preset Icon Selector */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider opacity-70 mb-1.5">
                  Pilih Preset Icon
                </label>
                <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 max-h-36 overflow-y-auto p-2 rounded-xl border border-white/5 bg-black/20">
                  {SKILL_PRESETS.map((preset) => (
                    <button
                      type="button"
                      key={preset.id}
                      onClick={() => {
                        setFormPreset(preset.id);
                        if (!formLabel) setFormLabel(preset.label);
                      }}
                      className={`p-2 rounded-xl flex flex-col items-center gap-1 border transition-all ${
                        formPreset === preset.id
                          ? 'border-emerald-500 bg-emerald-500/15'
                          : 'border-transparent hover:bg-white/5'
                      }`}
                    >
                      <div className="w-8 h-8 flex items-center justify-center">
                        {preset.icon}
                      </div>
                      <span className="text-[10px] truncate max-w-full font-mono">{preset.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Image / Upload */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider opacity-70 mb-1.5">
                  Atau Custom Icon URL / Upload (Opsional)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="https://... atau /uploads/..."
                    value={formIconSrc}
                    onChange={(e) => setFormIconSrc(e.target.value)}
                    className={`flex-1 px-4 py-2 rounded-xl border text-sm outline-none ${
                      isDark ? 'bg-neutral-800 border-neutral-700' : 'bg-neutral-50 border-neutral-300'
                    }`}
                  />
                  <label className="px-4 py-2 rounded-xl border border-dashed border-emerald-500/50 hover:bg-emerald-500/10 cursor-pointer flex items-center gap-1.5 text-xs font-mono text-emerald-400">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploading ? '...' : 'Upload'}</span>
                    <input type="file" accept="image/*" onChange={handleCustomUpload} className="hidden" />
                  </label>
                </div>
              </div>

              {/* Enable Toggle */}
              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="formEnabled"
                  checked={formEnabled}
                  onChange={(e) => setFormEnabled(e.target.checked)}
                  className="w-4 h-4 rounded text-emerald-500 accent-emerald-500 cursor-pointer"
                />
                <label htmlFor="formEnabled" className="text-sm font-medium cursor-pointer">
                  Tampilkan icon ini di Dock halaman utama
                </label>
              </div>

              {/* Modal Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl text-sm font-medium opacity-70 hover:opacity-100 transition-opacity"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-sm transition-all shadow-md"
                >
                  Simpan Icon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
