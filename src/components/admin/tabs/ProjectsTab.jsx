import React, { useState } from 'react';
import {
  Plus,
  Trash2,
  Edit,
  ExternalLink,
  Upload,
  Check,
  X,
  Star,
  FolderGit2,
  Search
} from 'lucide-react';

export default function ProjectsTab({
  projects = [],
  authFetch,
  loadDashboardData,
  showNotification,
  theme = 'light'
}) {
  const isDark = theme === 'dark';

  const [filter, setFilter] = useState('ALL');
  const [editingProject, setEditingProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [techInput, setTechInput] = useState('');

  const emptyProject = {
    title: '',
    slug: '',
    short_description: '',
    description: '',
    cover_image: '',
    technologies: [],
    category: 'Web App',
    year: '2024',
    role: 'Fullstack Developer',
    live_url: '',
    repository_url: '',
    featured: 1,
    published: 1,
    sort_order: 0
  };

  const handleOpenAdd = () => {
    setEditingProject({ ...emptyProject });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (project) => {
    setEditingProject({ ...project, technologies: Array.isArray(project.technologies) ? project.technologies : [] });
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
        headers: {}, // let browser set boundary
        body: formData
      });
      const data = await res.json();
      if (data.url) {
        setEditingProject((prev) => ({ ...prev, cover_image: data.url }));
        showNotification('Cover image uploaded!', 'success');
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
    if (!editingProject.title) {
      showNotification('Project title is required', 'error');
      return;
    }

    try {
      const isEdit = !!editingProject.id;
      const url = isEdit ? `/api/admin/projects/${editingProject.id}` : '/api/admin/projects';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await authFetch(url, {
        method,
        body: JSON.stringify(editingProject)
      });
      const data = await res.json();

      if (data.success) {
        showNotification(isEdit ? 'Project updated successfully!' : 'Project created!', 'success');
        setIsModalOpen(false);
        loadDashboardData();
      } else {
        showNotification(data.error || 'Failed to save project', 'error');
      }
    } catch (err) {
      showNotification('Error saving project', 'error');
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete project "${title}"?`)) return;

    try {
      const res = await authFetch(`/api/admin/projects/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        showNotification('Project deleted', 'success');
        loadDashboardData();
      } else {
        showNotification(data.error || 'Failed to delete', 'error');
      }
    } catch (err) {
      showNotification('Error deleting project', 'error');
    }
  };

  const addTechTag = () => {
    if (!techInput.trim()) return;
    const current = editingProject.technologies || [];
    if (!current.includes(techInput.trim())) {
      setEditingProject({ ...editingProject, technologies: [...current, techInput.trim()] });
    }
    setTechInput('');
  };

  const removeTechTag = (tag) => {
    const current = editingProject.technologies || [];
    setEditingProject({ ...editingProject, technologies: current.filter((t) => t !== tag) });
  };

  const categories = ['ALL', ...new Set(projects.map((p) => p.category).filter(Boolean))];
  const filteredProjects = projects.filter((p) => filter === 'ALL' || p.category === filter);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-display font-bold text-lg">Project Portfolios</h3>
          <p className={`text-xs ${isDark ? 'text-white/50' : 'text-slate-400'}`}>
            Manage your works, case studies, live demos, and GitHub links
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="min-h-[44px] w-full sm:w-auto px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Project</span>
        </button>
      </div>

      {/* Category Pills Filter */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {categories.map((cat) => (
          <button
            type="button"
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-3 py-1.5 rounded-full text-xs font-mono whitespace-nowrap transition-all ${
              filter === cat
                ? 'bg-emerald-500 text-white font-semibold shadow-xs'
                : isDark
                  ? 'bg-dark-800 text-white/60 hover:text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className={`rounded-3xl border overflow-hidden flex flex-col justify-between transition-all group ${
              isDark
                ? 'bg-dark-900 border-white/5 hover:border-emerald-500/40'
                : 'bg-white border-slate-100 hover:shadow-md'
            }`}
          >
            <div>
              {/* Cover Image */}
              <div className="relative aspect-video bg-slate-900 overflow-hidden">
                {project.cover_image ? (
                  <img
                    src={project.cover_image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white/30 text-xs font-mono">
                    NO COVER IMAGE
                  </div>
                )}
                {project.featured ? (
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500 text-black flex items-center gap-1 shadow-sm">
                    <Star className="w-3 h-3 fill-current" />
                    Featured
                  </span>
                ) : null}
              </div>

              {/* Body */}
              <div className="p-5">
                <div className="flex items-center justify-between text-[11px] font-mono text-emerald-500 mb-1">
                  <span>{project.category || 'PROJECT'}</span>
                  <span>{project.year}</span>
                </div>
                <h4 className="font-display font-bold text-base leading-tight">{project.title}</h4>
                <p className={`text-xs mt-2 line-clamp-2 ${isDark ? 'text-white/60' : 'text-slate-500'}`}>
                  {project.short_description || project.description || 'No description provided.'}
                </p>

                {/* Tech chips */}
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {(project.technologies || []).slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-md ${
                        isDark ? 'bg-white/5 text-white/70' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                  {(project.technologies || []).length > 4 && (
                    <span className="text-[10px] font-mono text-white/40">
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Card Actions */}
            <div className={`p-4 border-t flex items-center justify-between ${
              isDark ? 'border-white/5 bg-white/2' : 'border-slate-100 bg-slate-50/50'
            }`}>
              <div className="flex items-center gap-2">
                {project.live_url && (
                  <a
                    href={project.live_url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded-lg text-emerald-500 hover:bg-emerald-500/10"
                    title="Live Demo"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleOpenEdit(project)}
                  className={`p-2 rounded-lg transition-colors ${
                    isDark ? 'hover:bg-white/10 text-white/70' : 'hover:bg-slate-200 text-slate-600'
                  }`}
                  title="Edit"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(project.id, project.title)}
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
          <div className={`w-full max-w-2xl max-h-[90dvh] rounded-3xl border flex flex-col overflow-hidden shadow-2xl ${
            isDark ? 'bg-dark-900 border-white/10 text-white' : 'bg-white border-slate-200 text-slate-800'
          }`}>
            <div className="p-5 sm:p-6 border-b border-slate-100 dark:border-white/10 flex items-center justify-between shrink-0">
              <h3 className="font-display font-bold text-base">
                {editingProject.id ? 'Edit Project' : 'Add New Project'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Tutup modal project"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg hover:bg-white/10 opacity-60 hover:opacity-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-5 sm:p-6 overflow-y-auto space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold mb-1">Project Title *</label>
                  <input
                    type="text"
                    required
                    value={editingProject.title}
                    onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                    className={`w-full px-3 py-2 rounded-xl border outline-none ${
                      isDark ? 'bg-dark-800 border-white/10' : 'bg-slate-50 border-slate-200'
                    }`}
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Category</label>
                  <input
                    type="text"
                    value={editingProject.category}
                    onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value })}
                    placeholder="Web App, Security, Mobile..."
                    className={`w-full px-3 py-2 rounded-xl border outline-none ${
                      isDark ? 'bg-dark-800 border-white/10' : 'bg-slate-50 border-slate-200'
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Short Description</label>
                <input
                  type="text"
                  value={editingProject.short_description || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, short_description: e.target.value })}
                  placeholder="Ringkasan 1-2 kalimat untuk kartu..."
                  className={`w-full px-3 py-2 rounded-xl border outline-none ${
                    isDark ? 'bg-dark-800 border-white/10' : 'bg-slate-50 border-slate-200'
                  }`}
                />
              </div>

              {/* Cover Image Upload */}
              <div>
                <label className="block font-semibold mb-1">Cover Image</label>
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    value={editingProject.cover_image || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, cover_image: e.target.value })}
                    placeholder="/uploads/myproject.png atau URL eksternal"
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

              {/* Links */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold mb-1">Live URL (Demo / Production)</label>
                  <input
                    type="url"
                    value={editingProject.live_url || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, live_url: e.target.value })}
                    placeholder="https://..."
                    className={`w-full px-3 py-2 rounded-xl border outline-none ${
                      isDark ? 'bg-dark-800 border-white/10' : 'bg-slate-50 border-slate-200'
                    }`}
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">GitHub / Repository URL</label>
                  <input
                    type="url"
                    value={editingProject.repository_url || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, repository_url: e.target.value })}
                    placeholder="https://github.com/..."
                    className={`w-full px-3 py-2 rounded-xl border outline-none ${
                      isDark ? 'bg-dark-800 border-white/10' : 'bg-slate-50 border-slate-200'
                    }`}
                  />
                </div>
              </div>

              {/* Tech stack chips */}
              <div>
                <label className="block font-semibold mb-1">Tech Stack</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={techInput}
                    onChange={(e) => setTechInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTechTag())}
                    placeholder="Ketik tag (cth: React, Next.js, Node.js) & tekan Tambah"
                    className={`flex-1 px-3 py-2 rounded-xl border outline-none ${
                      isDark ? 'bg-dark-800 border-white/10' : 'bg-slate-50 border-slate-200'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={addTechTag}
                    className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-dark-700 font-semibold"
                  >
                    Tambah
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {(editingProject.technologies || []).map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono bg-emerald-500/15 text-emerald-500"
                    >
                      {tag}
                      <button type="button" onClick={() => removeTechTag(tag)}>
                        <X className="w-3 h-3 hover:text-rose-500" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Checkboxes */}
              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={!!editingProject.featured}
                    onChange={(e) => setEditingProject({ ...editingProject, featured: e.target.checked ? 1 : 0 })}
                    className="w-4 h-4 rounded text-emerald-500"
                  />
                  <span>Tandai sebagai Featured</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={!!editingProject.published}
                    onChange={(e) => setEditingProject({ ...editingProject, published: e.target.checked ? 1 : 0 })}
                    className="w-4 h-4 rounded text-emerald-500"
                  />
                  <span>Publish ke Website</span>
                </label>
              </div>

              {/* Submit Buttons */}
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
                  Simpan Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
