import React, { useState, useEffect } from 'react';
import { HelpCircle, Plus, Trash2, Edit3, Save, X, CheckCircle2 } from 'lucide-react';

export default function FaqTab({ authFetch, showNotification, theme = 'light' }) {
  const isDark = theme === 'dark';
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ question: '', answer: '', sort_order: 0 });
  const [showAddModal, setShowAddModal] = useState(false);
  const [newForm, setNewForm] = useState({ question: '', answer: '', sort_order: 0 });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchFaqs = async () => {
    try {
      const res = await authFetch('/api/admin/faqs');
      if (res.ok) {
        const data = await res.json();
        setFaqs(data);
      }
    } catch (err) {
      console.error('Error fetching FAQs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFaqs();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newForm.question.trim() || !newForm.answer.trim()) return;

    setIsSubmitting(true);
    try {
      const res = await authFetch('/api/admin/faqs', {
        method: 'POST',
        body: JSON.stringify(newForm)
      });
      if (res.ok) {
        showNotification('Pertanyaan FAQ berhasil ditambahkan!', 'success');
        setNewForm({ question: '', answer: '', sort_order: 0 });
        setShowAddModal(false);
        fetchFaqs();
      } else {
        showNotification('Gagal menambahkan FAQ', 'error');
      }
    } catch (err) {
      showNotification('Network error saat menambah FAQ', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdate = async (id) => {
    if (!editForm.question.trim() || !editForm.answer.trim()) return;

    try {
      const res = await authFetch(`/api/admin/faqs/${id}`, {
        method: 'PUT',
        body: JSON.stringify(editForm)
      });
      if (res.ok) {
        showNotification('FAQ berhasil diperbarui!', 'success');
        setEditingId(null);
        fetchFaqs();
      } else {
        showNotification('Gagal memperbarui FAQ', 'error');
      }
    } catch (err) {
      showNotification('Network error saat memperbarui FAQ', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Yakin ingin menghapus pertanyaan FAQ ini?')) return;

    try {
      const res = await authFetch(`/api/admin/faqs/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        showNotification('FAQ berhasil dihapus', 'success');
        fetchFaqs();
      } else {
        showNotification('Gagal menghapus FAQ', 'error');
      }
    } catch (err) {
      showNotification('Network error saat menghapus FAQ', 'error');
    }
  };

  return (
    <div className="space-y-6 max-w-5xl animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-display font-bold text-lg">Frequently Asked Questions (FAQ)</h3>
          <p className={`text-xs ${isDark ? 'text-white/50' : 'text-slate-400'}`}>
            Kelola pertanyaan dan jawaban umum yang tampil di website
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white text-xs font-semibold flex items-center gap-2 shadow-sm transition-all self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah FAQ Baru</span>
        </button>
      </div>

      {/* FAQ Items List */}
      <div className="space-y-4">
        {loading ? (
          <div className="text-center py-12 text-xs text-white/40">Memuat daftar FAQ...</div>
        ) : faqs.length === 0 ? (
          <div className={`p-10 rounded-2xl border text-center ${
            isDark ? 'bg-dark-900 border-white/5 text-white/40' : 'bg-white border-slate-100 text-slate-400'
          }`}>
            Belum ada FAQ. Klik "Tambah FAQ Baru" untuk membuat.
          </div>
        ) : (
          faqs.map((faq, index) => {
            const isEditing = editingId === faq.id;

            return (
              <div
                key={faq.id}
                className={`p-6 rounded-2xl border transition-all ${
                  isDark ? 'bg-dark-900 border-white/5' : 'bg-white border-slate-100 shadow-xs'
                }`}
              >
                {isEditing ? (
                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="block font-semibold mb-1">Pertanyaan</label>
                      <input
                        type="text"
                        value={editForm.question}
                        onChange={(e) => setEditForm({ ...editForm, question: e.target.value })}
                        className={`w-full px-3.5 py-2 rounded-xl border outline-none font-bold ${
                          isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      />
                    </div>

                    <div>
                      <label className="block font-semibold mb-1">Jawaban</label>
                      <textarea
                        rows={3}
                        value={editForm.answer}
                        onChange={(e) => setEditForm({ ...editForm, answer: e.target.value })}
                        className={`w-full px-3.5 py-2 rounded-xl border outline-none leading-relaxed ${
                          isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      />
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-2">
                      <button
                        onClick={() => setEditingId(null)}
                        className="px-3.5 py-1.5 rounded-lg text-white/60 hover:text-white text-xs cursor-pointer"
                      >
                        Batal
                      </button>
                      <button
                        onClick={() => handleUpdate(faq.id)}
                        className="px-4 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-sm"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>Simpan</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs text-emerald-500 font-bold">
                          #{String(index + 1).padStart(2, '0')}
                        </span>
                        <h4 className="font-display font-bold text-sm text-white/90">
                          {faq.question}
                        </h4>
                      </div>
                      <p className={`text-xs leading-relaxed ${isDark ? 'text-white/70' : 'text-slate-600'}`}>
                        {faq.answer}
                      </p>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => {
                          setEditingId(faq.id);
                          setEditForm({ question: faq.question, answer: faq.answer, sort_order: faq.sort_order });
                        }}
                        className="p-2 rounded-lg hover:bg-white/5 text-white/40 hover:text-white transition-colors cursor-pointer"
                        title="Edit FAQ"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(faq.id)}
                        className="p-2 rounded-lg hover:bg-red-500/10 text-white/40 hover:text-red-400 transition-colors cursor-pointer"
                        title="Hapus FAQ"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Modal Tambah FAQ Baru */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className={`relative w-full max-w-lg max-h-[90dvh] overflow-y-auto p-5 sm:p-6 rounded-3xl border shadow-2xl text-xs ${
            isDark ? 'bg-dark-900 border-white/10 text-white' : 'bg-white border-slate-200 text-slate-800'
          }`}>
            <button
              type="button"
              onClick={() => setShowAddModal(false)}
              aria-label="Tutup modal FAQ"
              className="absolute top-4 right-4 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full hover:bg-white/10 opacity-60 hover:opacity-100 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <h4 className="font-display font-bold text-base mb-1">Tambah Pertanyaan FAQ Baru</h4>
            <p className={`text-[11px] mb-4 ${isDark ? 'text-white/40' : 'text-slate-400'}`}>
              Pertanyaan ini akan langsung muncul di accordion FAQ website
            </p>

            <form onSubmit={handleCreate} className="space-y-3.5">
              <div>
                <label className="block font-semibold mb-1">Pertanyaan</label>
                <input
                  type="text"
                  required
                  value={newForm.question}
                  onChange={(e) => setNewForm({ ...newForm, question: e.target.value })}
                  placeholder="Contoh: Apakah ada jaminan garansi bug?"
                  className={`w-full px-3.5 py-2.5 rounded-xl border outline-none font-bold ${
                    isDark ? 'bg-dark-800 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Jawaban</label>
                <textarea
                  rows={4}
                  required
                  value={newForm.answer}
                  onChange={(e) => setNewForm({ ...newForm, answer: e.target.value })}
                  placeholder="Tuliskan jawaban yang ramah dan informatif..."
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
