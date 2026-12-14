import React, { useState } from 'react';
import {
  Award,
  GraduationCap,
  Users,
  Plus,
  Trash2,
  Edit2,
  Calendar,
  Building2,
  CheckCircle2,
  Save
} from 'lucide-react';
import SpotlightCard from '@/components/ui/SpotlightCard';
import { parseExperiences, DEFAULT_EXPERIENCES } from '@/components/ExperienceSection';

export default function ExperienceTab({
  content = {},
  setContent,
  authFetch,
  showNotification,
  theme = 'light'
}) {
  const isDark = theme === 'dark';
  const initialExperiences = parseExperiences(content?.experiences_json);

  const [experiences, setExperiences] = useState(initialExperiences);
  const [editingExp, setEditingExp] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form state
  const [role, setRole] = useState('');
  const [organization, setOrganization] = useState('');
  const [period, setPeriod] = useState('');
  const [type, setType] = useState('Organisasi Kampus');
  const [description, setDescription] = useState('');
  const [skillsStr, setSkillsStr] = useState('');
  const [highlight, setHighlight] = useState('');

  const openCreateModal = () => {
    setEditingExp(null);
    setRole('');
    setOrganization('');
    setPeriod('');
    setType('Organisasi Kampus');
    setDescription('');
    setSkillsStr('');
    setHighlight('');
    setIsModalOpen(true);
  };

  const openEditModal = (exp) => {
    setEditingExp(exp);
    setRole(exp.role || '');
    setOrganization(exp.organization || '');
    setPeriod(exp.period || '');
    setType(exp.type || 'Organisasi Kampus');
    setDescription(exp.description || '');
    setSkillsStr(Array.isArray(exp.skills) ? exp.skills.join(', ') : '');
    setHighlight(exp.highlight || '');
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (!window.confirm('Yakin ingin menghapus riwayat pengalaman ini?')) return;
    const updated = experiences.filter((e) => e.id !== id);
    setExperiences(updated);
    saveUpdatedExperiences(updated);
  };

  const handleSaveModal = (e) => {
    e.preventDefault();
    if (!role.trim() || !organization.trim()) {
      showNotification('Jabatan/Role dan Nama Organisasi wajib diisi!', 'error');
      return;
    }

    const skillsArray = skillsStr
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    let updated;
    if (editingExp) {
      updated = experiences.map((item) =>
        item.id === editingExp.id
          ? {
              ...item,
              role: role.trim(),
              organization: organization.trim(),
              period: period.trim(),
              type: type.trim(),
              description: description.trim(),
              skills: skillsArray,
              highlight: highlight.trim()
            }
          : item
      );
    } else {
      const newExp = {
        id: 'exp-' + Date.now(),
        role: role.trim(),
        organization: organization.trim(),
        period: period.trim(),
        type: type.trim(),
        description: description.trim(),
        skills: skillsArray,
        highlight: highlight.trim()
      };
      updated = [...experiences, newExp];
    }

    setExperiences(updated);
    saveUpdatedExperiences(updated);
    setIsModalOpen(false);
  };

  const saveUpdatedExperiences = async (newList) => {
    const jsonStr = JSON.stringify(newList);
    setContent((prev) => ({ ...prev, experiences_json: jsonStr }));

    try {
      const res = await authFetch('/api/admin/content', {
        method: 'PUT',
        body: JSON.stringify({
          ...content,
          experiences_json: jsonStr
        })
      });
      if (res.ok) {
        showNotification('Riwayat pengalaman & organisasi berhasil disimpan!');
      } else {
        showNotification('Gagal menyimpan perubahan.', 'error');
      }
    } catch (err) {
      showNotification('Terjadi kesalahan jaringan.', 'error');
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-16">
      {/* Header Banner */}
      <div className={`p-6 md:p-8 rounded-3xl border ${
        isDark ? 'bg-neutral-900/80 border-neutral-800' : 'bg-white border-neutral-200 shadow-sm'
      }`}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 mb-2">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Campus & Organization Experience</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-display font-black tracking-tight">
              Pengalaman Kampus & Organisasi
            </h2>
            <p className="text-sm opacity-70 mt-1 max-w-xl">
              Kelola jejak kepengurusan organisasi mahasiswa, kepanitiaan event, bootcamp, atau komunitas tech. Ditampilkan interaktif dengan spotlight card effect.
            </p>
          </div>

          <button
            onClick={openCreateModal}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-sm transition-all shadow-lg shadow-emerald-500/20 hover:scale-[1.02] active:scale-[0.98] shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Pengalaman</span>
          </button>
        </div>
      </div>

      {/* Experience Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {experiences.map((exp) => (
          <SpotlightCard
            key={exp.id}
            theme="dark"
            spotlightColor="#10b981"
            intensity={0.2}
            spotlightSize={300}
            className="flex flex-col justify-between border border-white/10 group relative"
            style={{
              '--spotlight-card-surface': isDark ? '#141416' : '#1f2937',
              '--spotlight-card-border': 'rgba(255, 255, 255, 0.1)',
            }}
          >
            {/* Action buttons on top right */}
            <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5">
              <button
                onClick={() => openEditModal(exp)}
                title="Edit Pengalaman"
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => handleDelete(exp.id)}
                title="Hapus"
                className="p-2 rounded-xl bg-red-500/20 hover:bg-red-500/40 text-red-300 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <div>
              {/* Type & Period */}
              <div className="flex items-center gap-2 mb-4 flex-wrap pr-16">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <Users className="w-3 h-3" />
                  {exp.type}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-mono text-neutral-400">
                  <Calendar className="w-3 h-3 text-neutral-500" />
                  {exp.period}
                </span>
              </div>

              {/* Role */}
              <h3 className="font-display font-bold text-lg md:text-xl text-white group-hover:text-emerald-300 transition-colors mb-1">
                {exp.role}
              </h3>

              {/* Organization */}
              <div className="flex items-center gap-1.5 text-sm text-neutral-300 mb-3">
                <Building2 className="w-3.5 h-3.5 text-neon" />
                <span>{exp.organization}</span>
              </div>

              {/* Description */}
              <p className="text-neutral-400 text-xs md:text-sm leading-relaxed mb-4">
                {exp.description}
              </p>
            </div>

            {/* Bottom skills & highlight */}
            <div className="pt-3 border-t border-white/5 space-y-2">
              {exp.highlight && (
                <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{exp.highlight}</span>
                </div>
              )}
              {exp.skills && Array.isArray(exp.skills) && exp.skills.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {exp.skills.map((s, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 text-neutral-300 border border-white/10"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </SpotlightCard>
        ))}
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className={`w-full max-w-lg rounded-3xl p-5 sm:p-6 md:p-8 border shadow-2xl max-h-[90dvh] overflow-y-auto ${
            isDark ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-white border-neutral-200 text-black'
          }`}>
            <h3 className="text-xl font-display font-black mb-4">
              {editingExp ? 'Edit Pengalaman' : 'Tambah Pengalaman Kampus / Organisasi'}
            </h3>

            <form onSubmit={handleSaveModal} className="space-y-4">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider opacity-70 mb-1.5">
                  Jabatan / Role *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Kepala Divisi Media & Publikasi"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none ${
                    isDark ? 'bg-neutral-800 border-neutral-700' : 'bg-neutral-50 border-neutral-300'
                  }`}
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider opacity-70 mb-1.5">
                  Nama Organisasi / Kampus / Program *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Himpunan Mahasiswa Informatika / BEM / Bangkit"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none ${
                    isDark ? 'bg-neutral-800 border-neutral-700' : 'bg-neutral-50 border-neutral-300'
                  }`}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider opacity-70 mb-1.5">
                    Periode / Tahun
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: 2023 - 2024"
                    value={period}
                    onChange={(e) => setPeriod(e.target.value)}
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none ${
                      isDark ? 'bg-neutral-800 border-neutral-700' : 'bg-neutral-50 border-neutral-300'
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider opacity-70 mb-1.5">
                    Kategori / Tipe
                  </label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none ${
                      isDark ? 'bg-neutral-800 border-neutral-700' : 'bg-neutral-50 border-neutral-300'
                    }`}
                  >
                    <option value="Organisasi Kampus">Organisasi Kampus</option>
                    <option value="Kepanitiaan Event">Kepanitiaan Event</option>
                    <option value="Studi Independen & Bootcamp">Studi Independen & Bootcamp</option>
                    <option value="Komunitas Tech">Komunitas Tech</option>
                    <option value="Freelance & Project">Freelance & Project</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider opacity-70 mb-1.5">
                  Deskripsi Tanggung Jawab & Kontribusi
                </label>
                <textarea
                  rows={3}
                  placeholder="Jelaskan peranmu, apa yang kamu pimpin, dan hasil yang dicapai..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none ${
                    isDark ? 'bg-neutral-800 border-neutral-700' : 'bg-neutral-50 border-neutral-300'
                  }`}
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider opacity-70 mb-1.5">
                  Keahlian / Tools Digunakan (Pisahkan dengan koma)
                </label>
                <input
                  type="text"
                  placeholder="Canva, Figma, Team Leadership, Event Management"
                  value={skillsStr}
                  onChange={(e) => setSkillsStr(e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none ${
                    isDark ? 'bg-neutral-800 border-neutral-700' : 'bg-neutral-50 border-neutral-300'
                  }`}
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider opacity-70 mb-1.5">
                  Highlight / Pencapaian Utama (Opsional)
                </label>
                <input
                  type="text"
                  placeholder="Contoh: 12+ Program Kerja Sukses atau 300+ Peserta Aktif"
                  value={highlight}
                  onChange={(e) => setHighlight(e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none ${
                    isDark ? 'bg-neutral-800 border-neutral-700' : 'bg-neutral-50 border-neutral-300'
                  }`}
                />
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
                  Simpan Pengalaman
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
