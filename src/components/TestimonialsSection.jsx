import React, { useState, useEffect } from 'react';
import { MessageSquarePlus, Star, X, CheckCircle2, Send } from 'lucide-react';

export default function TestimonialsSection({ testimonials: initialTestimonials = [], content }) {
  const [list, setList] = useState(initialTestimonials);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Form State
  const [form, setForm] = useState({
    author: '',
    role_company: '',
    quote: '',
    rating: 5
  });

  useEffect(() => {
    if (initialTestimonials && initialTestimonials.length > 0) {
      setList(initialTestimonials);
    }
  }, [initialTestimonials]);

  const accentColor = content?.hero_accent_color || '#E50914';
  const tagColor = content?.tag_color || '#38bdf8';
  const primaryBtnBg = content?.btn_primary_color || accentColor;
  const contrastInkOn = (hexColor) => {
    const m = /^#?([\da-f]{3}|[\da-f]{6})$/i.exec(String(hexColor || '').trim());
    if (!m) return '#ffffff';
    const hex = m[1].length === 3 ? m[1].replace(/./g, (c) => c + c) : m[1];
    const [r, g, b] = [0, 2, 4].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.35 ? '#000000' : '#ffffff';
  };
  const primaryBtnInk = contrastInkOn(primaryBtnBg);

  useEffect(() => {
    if (!isModalOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isModalOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.author.trim() || !form.quote.trim()) {
      setErrorMsg('Nama dan ulasan wajib diisi!');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/public/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          author: form.author.trim(),
          role_company: form.role_company.trim() || 'Teman / Klien',
          quote: form.quote.trim()
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Gagal mengirim review');

      // Instantly prepend new testimonial to list!
      const newReview = {
        id: data.id || Date.now(),
        author: form.author.trim(),
        role_company: form.role_company.trim() || 'Teman / Klien',
        quote: form.quote.trim()
      };
      setList((prev) => [newReview, ...prev]);

      setIsSubmitted(true);
      setForm({ author: '', role_company: '', quote: '', rating: 5 });

      setTimeout(() => {
        setIsSubmitted(false);
        setIsModalOpen(false);
      }, 2500);
    } catch (err) {
      setErrorMsg(err.message || 'Terjadi kesalahan saat mengirim.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="testimonials" className="relative py-16 sm:py-24 md:py-28 bg-[#09090b] text-white px-5 sm:px-6 md:px-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Title & Action Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div>
            <div
              className="font-mono text-xs uppercase tracking-[0.25em] sm:tracking-[0.4em] mb-3"
              style={{ color: tagColor }}
            >
              {content?.tag_testimonials || '// 005 - client voices & feedback'}
            </div>
            <h2 className="font-display font-black text-4xl sm:text-6xl md:text-7xl tracking-tight text-white">
              Kata Mereka.
            </h2>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            type="button"
            className="min-h-[44px] px-6 py-3 rounded-full text-xs font-semibold border border-white/10 flex items-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-lg self-start sm:self-auto cursor-pointer"
            style={{
              backgroundColor: primaryBtnBg,
              color: primaryBtnInk,
              boxShadow: `0 8px 25px ${primaryBtnBg}35`
            }}
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span>Tulis Testimoni</span>
          </button>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {list?.map((t) => (
            <div
              key={t.id || t.author}
              className="p-6 sm:p-8 rounded-3xl bg-dark-900 border border-white/10 hover:border-white/20 transition-all duration-300 flex flex-col justify-between group hover:shadow-[0_20px_40px_rgba(0,0,0,0.8)]"
            >
              <div>
                {/* Neon Quote Marks */}
                <div
                  className="font-display font-black text-4xl leading-none mb-6 transition-colors"
                  style={{ color: accentColor }}
                >
                  “
                </div>
                <p className="text-white/80 text-base md:text-lg leading-relaxed font-sans mb-8">
                  {t.quote}
                </p>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                <div>
                  <div className="font-display font-bold text-base text-white">
                    {t.author}
                  </div>
                  <div className="font-mono text-[11px] text-white/50 uppercase tracking-widest mt-1">
                    {t.role_company}
                  </div>
                </div>

                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= MODAL: TULIS TESTIMONI ================= */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Tulis Testimoni"
            className="relative w-full max-w-lg max-h-[90dvh] overflow-y-auto p-6 sm:p-8 rounded-3xl bg-dark-900 border border-white/10 shadow-2xl text-white"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              aria-label="Tutup modal testimoni"
              className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-colors flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>

            {isSubmitted ? (
              <div className="py-10 text-center space-y-3 animate-fadeIn">
                <div
                  className="w-14 h-14 rounded-full mx-auto flex items-center justify-center"
                  style={{ backgroundColor: `${accentColor}25`, color: accentColor }}
                >
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display font-bold text-2xl text-white">Terima Kasih Banyak!</h3>
                <p className="text-white/70 text-sm max-w-sm mx-auto">
                  Testimoni kamu langsung dipublikasikan di halaman ini. Sukses selalu!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <MessageSquarePlus className="w-5 h-5" style={{ color: accentColor }} />
                  <h3 className="font-display font-bold text-xl text-white">Tulis Testimoni</h3>
                </div>
                <p className="text-white/60 text-xs">
                  Pernah kerja bareng atau temenan sama Nuril? Tuliskan ulasan jujur kamu di sini!
                </p>

                {errorMsg && (
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
                    {errorMsg}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-white/80 mb-1">
                    Nama Lengkap / Panggilan <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={form.author}
                    onChange={(e) => setForm({ ...form, author: e.target.value })}
                    placeholder="Contoh: Budi Santoso"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-base sm:text-sm outline-none focus:border-white/30"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-white/80 mb-1">
                    Role / Hubungan
                  </label>
                  <input
                    type="text"
                    value={form.role_company}
                    onChange={(e) => setForm({ ...form, role_company: e.target.value })}
                    placeholder="Contoh: Teman Kampus, Client Website, UI Designer"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-base sm:text-sm outline-none focus:border-white/30"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-white/80 mb-1">
                    Pesan / Testimoni <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={form.quote}
                    onChange={(e) => setForm({ ...form, quote: e.target.value })}
                    placeholder="Ceritakan pengalaman atau kesan kamu selama kerja bareng atau kenal Nuril..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-base sm:text-sm outline-none focus:border-white/30 leading-relaxed"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="min-h-[44px] px-4 py-2.5 rounded-xl text-xs font-semibold text-white/60 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="min-h-[44px] px-6 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-md cursor-pointer disabled:opacity-50"
                    style={{ backgroundColor: primaryBtnBg, color: primaryBtnInk }}
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{isSubmitting ? 'Mengirim...' : 'Kirim Testimoni'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
