import React, { useState } from 'react';
import { Mail, MailOpen, Trash2, Reply, X, Calendar, User } from 'lucide-react';

export default function MessagesTab({
  messages = [],
  authFetch,
  loadDashboardData,
  showNotification,
  theme = 'light'
}) {
  const isDark = theme === 'dark';

  const [selectedMessage, setSelectedMessage] = useState(null);

  const handleMarkAsRead = async (id) => {
    try {
      await authFetch(`/api/admin/messages/${id}/read`, { method: 'PUT' });
      loadDashboardData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleOpenMessage = (msg) => {
    setSelectedMessage(msg);
    if (!msg.is_read) {
      handleMarkAsRead(msg.id);
    }
  };

  const handleDelete = async (id, e) => {
    if (e) e.stopPropagation();
    if (!window.confirm('Hapus pesan ini dari inbox?')) return;

    try {
      const res = await authFetch(`/api/admin/messages/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        showNotification('Pesan dihapus', 'success');
        if (selectedMessage?.id === id) setSelectedMessage(null);
        loadDashboardData();
      } else {
        showNotification(data.error || 'Gagal menghapus', 'error');
      }
    } catch (err) {
      showNotification('Error deleting message', 'error');
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Header */}
      <div>
        <h3 className="font-display font-bold text-lg">Inbox & Visitor Messages</h3>
        <p className={`text-xs ${isDark ? 'text-white/50' : 'text-slate-400'}`}>
          Pesan dan tawaran kerja sama yang dikirim pengunjung melalui form kontak
        </p>
      </div>

      {/* Messages List */}
      <div className={`rounded-3xl border overflow-hidden ${
        isDark ? 'bg-dark-900 border-white/5' : 'bg-white border-slate-100 shadow-xs'
      }`}>
        {messages.length === 0 ? (
          <div className="py-16 text-center text-xs">
            <Mail className={`w-8 h-8 mx-auto mb-2 opacity-30 ${isDark ? 'text-white' : 'text-slate-600'}`} />
            <p className={isDark ? 'text-white/50' : 'text-slate-400'}>Belum ada pesan masuk di inbox.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-white/5">
            {messages.map((msg) => (
              <div
                key={msg.id}
                onClick={() => handleOpenMessage(msg)}
                className={`p-4 sm:p-5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 sm:gap-4 cursor-pointer transition-colors ${
                  !msg.is_read
                    ? isDark
                      ? 'bg-emerald-500/10 hover:bg-emerald-500/15'
                      : 'bg-emerald-50/60 hover:bg-emerald-50'
                    : isDark
                      ? 'hover:bg-white/2'
                      : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                    !msg.is_read
                      ? 'bg-emerald-500 text-white font-bold'
                      : isDark
                        ? 'bg-white/5 text-white/50'
                        : 'bg-slate-100 text-slate-500'
                  }`}>
                    {!msg.is_read ? <Mail className="w-4 h-4" /> : <MailOpen className="w-4 h-4" />}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-bold truncate ${!msg.is_read ? 'text-emerald-500' : ''}`}>
                        {msg.name}
                      </span>
                      <span className={`text-[11px] font-mono truncate ${isDark ? 'text-white/40' : 'text-slate-400'}`}>
                        &lt;{msg.email}&gt;
                      </span>
                    </div>
                    <p className={`text-xs mt-0.5 truncate max-w-lg ${isDark ? 'text-white/70' : 'text-slate-600'}`}>
                      {msg.message}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className={`text-[10px] font-mono ${isDark ? 'text-white/40' : 'text-slate-400'}`}>
                    {msg.created_at ? new Date(msg.created_at).toLocaleDateString('id-ID') : 'Recently'}
                  </span>

                  <button
                    type="button"
                    onClick={(e) => handleDelete(msg.id, e)}
                    aria-label="Hapus pesan"
                    className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-rose-500 hover:bg-rose-500/10 transition-colors"
                    title="Hapus"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Message Reader Modal */}
      {selectedMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className={`w-full max-w-lg max-h-[90dvh] rounded-3xl border flex flex-col overflow-hidden shadow-2xl ${
            isDark ? 'bg-dark-900 border-white/10 text-white' : 'bg-white border-slate-200 text-slate-800'
          }`}>
            <div className="p-5 sm:p-6 border-b border-slate-100 dark:border-white/10 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-xs shrink-0">
                  {selectedMessage.name?.[0]?.toUpperCase() || 'M'}
                </div>
                <div className="min-w-0">
                  <h4 className="font-display font-bold text-sm leading-none truncate">{selectedMessage.name}</h4>
                  <span className={`text-[11px] font-mono block truncate ${isDark ? 'text-white/50' : 'text-slate-400'}`}>
                    {selectedMessage.email}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMessage(null)}
                aria-label="Tutup pesan"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg hover:bg-white/10 opacity-60 hover:opacity-100 shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto space-y-4 text-xs">
              <div className={`text-[11px] font-mono flex items-center gap-1.5 ${isDark ? 'text-white/40' : 'text-slate-400'}`}>
                <Calendar className="w-3.5 h-3.5" />
                <span>{selectedMessage.created_at ? new Date(selectedMessage.created_at).toLocaleString('id-ID') : 'Tanggal tidak tersedia'}</span>
              </div>

              <div className={`p-4 rounded-2xl border leading-relaxed font-sans text-sm whitespace-pre-wrap ${
                isDark ? 'bg-dark-800 border-white/5 text-white/90' : 'bg-slate-50 border-slate-100 text-slate-700'
              }`}>
                {selectedMessage.message}
              </div>

              <div className="pt-4 border-t flex justify-between items-center">
                <button
                  onClick={(e) => handleDelete(selectedMessage.id, e)}
                  className="px-3 py-1.5 rounded-xl text-rose-500 hover:bg-rose-500/10 text-xs font-semibold"
                >
                  Hapus Pesan
                </button>

                <a
                  href={`mailto:${selectedMessage.email}?subject=Balasan: Portofolio Nuril`}
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm"
                >
                  <Reply className="w-4 h-4" />
                  <span>Balas via Email</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
