import React, { useState } from 'react';
import { Plus, Trash2, Edit, Upload, X, Palette, Eye } from 'lucide-react';

export default function DesignsTab({
  designs = [],
  authFetch,
  loadDashboardData,
  showNotification,
  theme = 'light'
}) {
  const isDark = theme === 'dark';

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDesign, setEditingDesign] = useState(null);
  const [uploading, setUploading] = useState(false);

  const emptyDesign = {
    title: '',
    subtitle: '',
    alt: '',
    src: '',
    published: 1,
    sort_order: 0
  };

  const handleOpenAdd = () => {
    setEditingDesign({ ...emptyDesign });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (design) => {
    setEditingDesign({ ...design });
    setIsModalOpen(true);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    setUploading(true);
    try {
      const res = await authFetch('/api/admin/upload', {
        method: 'POST',
        headers: {},
        body: formData
      });
      const data = await res.json();
      if (data.url) {
        setEditingDesign((prev) => ({ ...prev, src: data.url }));
        showNotification('Design image uploaded!', 'success');
      } else {
        showNotification(data.error || 'Upload failed', 'error');
      }
    } catch (err) {
      showNotification('Network error during upload', 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!editingDesign.title || !editingDesign.src) {
      showNotification('Title and image source are required', 'error');
      return;
    }

    try {
      const isEdit = !!editingDesign.id;
      const url = isEdit ? `/api/admin/designs/${editingDesign.id}` : '/api/admin/designs';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await authFetch(url, {
        method,
        body: JSON.stringify(editingDesign)
      });
      const data = await res.json();

      if (data.success) {
        showNotification(isEdit ? 'Design updated!' : 'Design added!', 'success');
        setIsModalOpen(false);
        loadDashboardData();
      } else {
        showNotification(data.error || 'Failed to save', 'error');
      }
    } catch (err) {
      showNotification('Error saving design', 'error');
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete design "${title}"?`)) return;

    try {
      const res = await authFetch(`/api/admin/designs/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        showNotification('Design deleted', 'success');
        loadDashboardData();
      } else {
        showNotification(data.error || 'Failed to delete', 'error');
      }
    } catch (err) {
      showNotification('Error deleting design', 'error');
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-display font-bold text-lg">Design Gallery</h3>
          <p className={`text-xs ${isDark ? 'text-white/50' : 'text-slate-400'}`}>
            Showcase UI/UX mockups, branding graphics, and creative visuals
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white text-xs font-semibold flex items-center gap-2 shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Design</span>
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {designs.map((design) => (
          <div
            key={design.id}
            className={`rounded-3xl border overflow-hidden flex flex-col justify-between transition-all group ${
              isDark
                ? 'bg-dark-900 border-white/5 hover:border-emerald-500/40'
                : 'bg-white border-slate-100 hover:shadow-md'
            }`}
          >
            <div>
              <div className="relative aspect-4/3 bg-slate-900 overflow-hidden">
                <img
                  src={design.src}
                  alt={design.alt || design.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-5">
                <h4 className="font-display font-bold text-sm">{design.title}</h4>
                <p className={`text-xs mt-1 ${isDark ? 'text-white/60' : 'text-slate-500'}`}>
                  {design.subtitle || 'Visual Design'}
                </p>
              </div>
            </div>

            <div className={`p-4 border-t flex items-center justify-between ${
              isDark ? 'border-white/5 bg-white/2' : 'border-slate-100 bg-slate-50/50'
            }`}>
              <a
                href={design.src}
                target="_blank"
                rel="noreferrer"
                className="p-1.5 rounded-lg text-emerald-500 hover:bg-emerald-500/10 text-xs flex items-center gap-1 font-mono"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>View Full</span>
              </a>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleOpenEdit(design)}
                  className={`p-2 rounded-lg transition-colors ${
                    isDark ? 'hover:bg-white/10 text-white/70' : 'hover:bg-slate-200 text-slate-600'
                  }`}
                  title="Edit"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(design.id, design.title)}
                  className="p-2 rounded-lg text-rose-500 hover:bg-rose-500/10 transition-colors"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Form */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className={`w-full max-w-lg max-h-[90dvh] rounded-3xl border flex flex-col overflow-hidden shadow-2xl ${
            isDark ? 'bg-dark-900 border-white/10 text-white' : 'bg-white border-slate-200 text-slate-800'
          }`}>
            <div className="p-5 sm:p-6 border-b border-slate-100 dark:border-white/10 flex items-center justify-between shrink-0">
              <h3 className="font-display font-bold text-base">
                {editingDesign.id ? 'Edit Design' : 'Add Design Item'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Tutup modal design"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg hover:bg-white/10 text-current opacity-60 hover:opacity-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-5 sm:p-6 overflow-y-auto space-y-4 text-xs">
              <div>
                <label className="block font-semibold mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={editingDesign.title}
                  onChange={(e) => setEditingDesign({ ...editingDesign, title: e.target.value })}
                  className={`w-full px-3 py-2 rounded-xl border outline-none ${
                    isDark ? 'bg-dark-800 border-white/10' : 'bg-slate-50 border-slate-200'
                  }`}
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Subtitle / Category</label>
                <input
                  type="text"
                  value={editingDesign.subtitle || ''}
                  onChange={(e) => setEditingDesign({ ...editingDesign, subtitle: e.target.value })}
                  placeholder="UI Design, Brand Identity..."
                  className={`w-full px-3 py-2 rounded-xl border outline-none ${
                    isDark ? 'bg-dark-800 border-white/10' : 'bg-slate-50 border-slate-200'
                  }`}
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Image Source *</label>
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    required
                    value={editingDesign.src || ''}
                    onChange={(e) => setEditingDesign({ ...editingDesign, src: e.target.value })}
                    placeholder="/uploads/... atau URL eksternal"
                    className={`flex-1 px-3 py-2 rounded-xl border outline-none ${
                      isDark ? 'bg-dark-800 border-white/10' : 'bg-slate-50 border-slate-200'
                    }`}
                  />
                  <label className="px-3 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-medium cursor-pointer flex items-center gap-1.5 shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploading ? 'Uploading...' : 'Upload'}</span>
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                </div>
              </div>

              <div className="pt-4 border-t flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl hover:bg-white/5 font-semibold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold shadow-sm"
                >
                  Simpan Design
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
