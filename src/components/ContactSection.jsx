import React, { useState } from 'react';
import { Mail, MessageCircle, Send, CheckCircle2 } from 'lucide-react';

const LinkedInIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GitHubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function ContactSection({ content }) {
  const [showForm, setShowForm] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/public/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to send message');
      setIsSent(true);
      setFormState({ name: '', email: '', message: '' });
    } catch (err) {
      setErrorMsg(err.message || 'Error sending message');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28 md:py-44 bg-[#f4f4f0] text-black px-5 sm:px-6 md:px-16 overflow-hidden">
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-black/5 border border-black/5 font-mono text-[11px] sm:text-xs uppercase tracking-widest text-black/60 mb-6 sm:mb-8">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          <span>{content?.tag_contact || content?.contact_tag || '// 006 - direct transmission'}</span>
        </div>

        {/* Big Bold Headline */}
        <h2 className="font-display font-black text-4xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.98] sm:leading-[0.95] tracking-tight text-black mb-6 sm:mb-8">
          {content?.contact_headline_1 || "Let's make"} <br />
          <span className="relative inline-block mt-2">
            <span className="relative z-10 px-3 sm:px-4 py-1 text-black font-extrabold">
              {content?.contact_headline_2 || 'something loud.'}
            </span>
            <span className="absolute inset-0 bg-neon rounded-xl sm:rounded-2xl transform -rotate-1 shadow-[0_10px_35px_oklch(0.92_0.23_128_/_0.5)]" />
          </span>
        </h2>

        {/* Subtext */}
        <p className="max-w-2xl text-black/70 text-sm sm:text-lg md:text-xl font-sans leading-relaxed mb-10 sm:mb-14">
          {content?.contact_subtext ||
            'Bawa idemu, kita filter, kita bangun. Reply-nya cepet, apalagi kalau kamu suka ngobrol soal desain, security, atau kopi.'}
        </p>

        {/* Floating Dock Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 p-2 sm:p-2.5 rounded-2xl bg-white border border-black/10 shadow-[0_20px_50px_rgba(0,0,0,0.08)] max-w-full">
          {/* Email */}
          <button
            type="button"
            onClick={() => setShowForm(!showForm)}
            aria-label="Kirim Pesan Langsung"
            className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-black/5 hover:bg-black/10 text-black/60 hover:text-black transition-all"
            title="Kirim Pesan Langsung"
          >
            <Mail className="w-5 h-5" />
          </button>

          {/* LinkedIn */}
          <a
            href={content?.linkedin || 'https://linkedin.com'}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-black/5 hover:bg-black/10 text-black/60 hover:text-[#0A66C2] transition-all"
            title="LinkedIn"
          >
            <LinkedInIcon />
          </a>

          {/* GitHub */}
          <a
            href={content?.github || 'https://github.com'}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-black/5 hover:bg-black/10 text-black/60 hover:text-black transition-all"
            title="GitHub"
          >
            <GitHubIcon />
          </a>

          {/* Instagram */}
          <a
            href={content?.instagram || 'https://instagram.com'}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-black/5 hover:bg-black/10 text-black/60 hover:text-[#E1306C] transition-all"
            title="Instagram"
          >
            <InstagramIcon />
          </a>

          {/* Primary WhatsApp Action Button */}
          <a
            href={content?.whatsapp || 'https://wa.me/6282135316066'}
            target="_blank"
            rel="noreferrer"
            className="min-h-[44px] inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-neon text-black font-display font-bold text-sm tracking-wide hover:bg-black hover:text-white transition-all duration-300 shadow-[0_4px_20px_oklch(0.92_0.23_128_/_0.4)] group"
          >
            <MessageCircle className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Expandable Direct Contact Form */}
        {showForm && (
          <div className="w-full max-w-lg mt-8 sm:mt-10 p-5 sm:p-8 rounded-3xl bg-white border border-black/10 shadow-2xl text-left animate-fadeIn">
            <h3 className="font-display font-bold text-2xl mb-2 text-black">Tinggalkan Pesan</h3>
            <p className="text-black/60 text-sm mb-6">Pesan langsung masuk ke dashboard admin saya.</p>

            {isSent ? (
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0" />
                <div>
                  <div className="font-bold">Pesan Terkirim!</div>
                  <div className="text-sm">Terima kasih, saya akan segera membalas email Anda.</div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {errorMsg && (
                  <div className="p-3 rounded-lg bg-rose-50 text-rose-700 text-xs font-mono">{errorMsg}</div>
                )}
                <div>
                  <label className="block text-xs font-mono uppercase text-black/50 mb-1">Nama</label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-black/10 focus:border-black outline-none font-sans text-base sm:text-sm bg-black/5 focus:bg-white transition-all"
                    placeholder="Nama Anda"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-black/50 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-black/10 focus:border-black outline-none font-sans text-base sm:text-sm bg-black/5 focus:bg-white transition-all"
                    placeholder="nama@email.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-black/50 mb-1">Pesan</label>
                  <textarea
                    required
                    rows="3"
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-black/10 focus:border-black outline-none font-sans text-base sm:text-sm bg-black/5 focus:bg-white transition-all resize-none"
                    placeholder="Ceritakan project atau idemu..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="min-h-[44px] w-full py-3 rounded-xl bg-black text-white hover:bg-neon hover:text-black font-display font-bold text-sm flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Mengirim...' : 'Kirim Sekarang'}</span>
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
