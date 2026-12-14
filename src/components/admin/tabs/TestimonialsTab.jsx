import React, { useState, useEffect } from 'react';
import { MessageSquare, Plus, Trash2, Star, X, CheckCircle2, User } from 'lucide-react';

export default function TestimonialsTab({ authFetch, showNotification, theme = 'light' }) {
  const isDark = theme === 'dark';
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newForm, setNewForm] = useState({ author: '', role_company: '', quote: '', sort_order: 0 });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchTestimonials = async () => {
    try {
      const res = await authFetch('/api/admin/testimonials');
      if (res.ok) {
        const data = await res.json();
        setTestimonials(data);
      }
    } catch (err) {
      console.error('Error fetching testimonials:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newForm.author.trim() || !newForm.quote.trim()) return;

    setIsSubmitting(true);
    try {
      const res = await authFetch('/api/admin/testimonials', {
        method: 'POST',
        body: JSON.stringify(newForm)
      });
      if (res.ok) {
        showNotification('Testimoni berhasil ditambahkan!', 'success');
        setNewForm({ author: '', role_company: '', quote: '', sort_order: 0 });
        setShowAddModal(false);
        fetchTestimonials();
      } else {
        showNotification('Gagal menambahkan testimoni', 'error');
      }
    } catch (err) {
      showNotification('Network error saat menambah testimoni', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Yakin ingin menghapus ulasan testimoni ini?')) return;

    try {
      const res = await authFetch(`/api/admin/testimonials/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        showNotification('Testimoni berhasil dihapus', 'success');
        fetchTestimonials();
      } else {
        showNotification('Gagal menghapus testimoni', 'error');
      }
    } catch (err) {
      showNotification('Network error saat menghapus testimoni', 'error');
    }
  };

  return (
    <div className="space-y-6 max-w-5xl animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-display font-bold text-lg">Manajemen Testimoni (Kata Mereka)</h3>
          <p className={`text-xs ${isDark ? 'text-white/50' : 'text-slate-400'}`}>
            Lihat ulasan yang dikirim oleh teman/klien dari website, tambah baru, atau hapus ulasan
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white text-xs font-semibold flex items-center gap-2 shadow-sm transition-all self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Testimoni</span>
        </button>
      </div>

      {/* Grid of Testimonials */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {loading ? (
          <div className="col-span-2 text-center py-12 text-xs text-white/40">Memuat testimoni...</div>
        ) : testimonials.length === 0 ? (
          <div className={`col-span-2 p-10 rounded-2xl border text-center ${
            isDark ? 'bg-dark-900 border-white/5 text-white/40' : 'bg-white border-slate-100 text-slate-400'
          }`}>
            Belum ada testimoni. Klik "Tambah Testimoni" atau minta teman mengisi di website.
          </div>
        ) : (
          testimonials.map((t) => (
            <div
              key={t.id}
              className={`p-6 rounded-2xl border flex flex-col justify-between transition-all ${
                isDark ? 'bg-dark-900 border-white/5' : 'bg-white border-slate-100 shadow-xs'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold text-xs">
                      <User className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-sm text-white/90">{t.author}</h4>
                      <p className="font-mono text-[10px] text-white/40 uppercase">{t.role_company || 'Client'}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDelete(t.id)}
                    className="p-1.5 rounded-lg hover:bg-red-500/10 text-white/40 hover:text-red-400 transition-colors cursor-pointer"
                    title="Hapus testimoni"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <p className={`text-xs leading-relaxed italic ${isDark ? 'text-white/80' : 'text-slate-600'}`}>
                  "{t.quote}"
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between text-amber-400">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-current" />
                  ))}
                </div>
                <span className="font-mono text-[10px] text-white/30">ID #{t.id}</span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal Tambah Testimoni Manual */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className={`relative w-full max-w-lg max-h-[90dvh] overflow-y-auto p-5 sm:p-6 rounded-3xl border shadow-2xl text-xs ${
            isDark ? 'bg-dark-900 border-white/10 text-white' : 'bg-white border-slate-200 text-slate-800'
          }`}>
            <button
              type="button"
              onClick={() => setShowAddModal(false)}
              aria-label="Tutup modal testimoni"
              className="absolute top-4 right-4 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full hover:bg-white/10 opacity-60 hover:opacity-100 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <h4 className="font-display font-bold text-base mb-1">Tambah Testimoni Baru</h4>
            <p className={`text-[11px] mb-4 ${isDark ? 'text-white/40' : 'text-slate-400'}`}>
              Ulasan ini akan langsung ditampilkan di seksi 'Kata Mereka' pada halaman portofolio
            </p>

            <form onSubmit={handleCreate} className="space-y-3.5">
              <div>
                <label className="block font-semibold mb-1">Nama Orang / Teman</label>
                <input
                  type="text"
                  required
                  value={newForm.author}
                  onChange={(e) => setNewForm({ ...newForm, author: e.target.value })}
                  placeholder="Contoh: Sarah Jenkins"
                  className={`w-full px-3.5 py-2.5 rounded-xl border outline-none font-bold ${
                    isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Role / Perusahaan / Hubungan</label>
                <input
                  type="text"
                  value={newForm.role_company}
                  onChange={(e) => setNewForm({ ...newForm, role_company: e.target.value })}
                  placeholder="Contoh: Product Manager • Tech Startup"
                  className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${
                    isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Pesan / Ulasan Testimoni</label>
                <textarea
                  rows={4}
                  required
                  value={newForm.quote}
                  onChange={(e) => setNewForm({ ...newForm, quote: e.target.value })}
                  placeholder="Kesan dan ulasan positif..."
                  className={`w-full px-3.5 py-2.5 rounded-xl border outline-none leading-relaxed ${
                    isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-white/60 hover:text-white cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-semibold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer disabled:opacity-50"
                >
                  <Plus className="w-4 h-4" />
                  <span>{isSubmitting ? 'Menyimpan...' : 'Tambah Sekarang'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
