import 'dotenv/config';
import { createClient } from '@libsql/client';
import bcrypt from 'bcryptjs';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const tursoUrl = process.env.TURSO_DATABASE_URL?.trim();
const tursoAuthToken = process.env.TURSO_AUTH_TOKEN?.trim();

function buildClient() {
  if (tursoUrl) {
    return createClient({
      url: tursoUrl,
      authToken: tursoAuthToken || undefined
    });
  }
  const dbDir = path.join(__dirname, '..', 'data');
  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }
  return createClient({
    url: `file:${path.join(dbDir, 'portfolio.db')}`
  });
}

export const client = buildClient();

const defaultContent = {
  name: 'Nuril',
  role: 'Web & Mobile Developer',
  coords: "N 06°53' · E 109°40'",
  frames_count: '240',
  preloader_final_word: 'Nuril.',
  footer_brand_name: 'NURIL',
  hero_greeting_tag: '// hi, world',
  hero_headline_prefix: 'My name is ',
  hero_headline_name: 'Nuril',
  hero_tagline: 'Web & Mobile Developer',
  hero_about_tag: '// 002 — about',
  hero_about_text: 'Ngoding <span class="text-neon">web</span> yang cepat, aplikasi <span class="text-neon">mobile</span> yang smooth, plus keamanan yang <em>gak boong</em>.',
  hero_motto_tag: '// motto',
  hero_motto_text: '"Setiap skrip adalah perlindungan. Setiap fungsi adalah inovasi."',
  hero_cta_text: 'Punya ide gila? Ayo kita bikin.',
  hero_cta_btn: 'Start a project',
  about_manifesto: 'Di dunia web, gue padu-padanin struktur yang presisi sama logika biar performanya on point. Di luar itu, gue suka ngulik analisis keamanan sistem dan teknologi desentralisasi — biar tiap project bukan cuma estetik di depan, tapi juga tangguh di belakang layar.',
  services_ribbon: 'NODE.JS ✦ REACT ✦ TYPESCRIPT ✦ KOTLIN ✦ COMPOSE ✦ NODE.JS ✦ TAILWIND ✦ NEXT.JS ✦ SOLIDITY',
  services_title: 'What I Do',
  services_list: JSON.stringify([
    { num: '01', title: 'Graphic Design', tags: ['Canva', 'Photoshop'], description: 'Branding, poster, social media visual, dan material promosi yang tampil eye-catching.' },
    { num: '02', title: 'UI / UX Design', tags: ['Figma', 'Wireframe'], description: 'Flow, prototype, dan design system yang membuat produk lebih jelas dan nyaman dipakai user.' },
    { num: '03', title: 'Frontend Developer', tags: ['HTML', 'CSS', 'JavaScript'], description: 'Landing page, dashboard, dan interface yang cepat, rapi, dan terasa modern.' },
    { num: '04', title: 'Video Editing', tags: ['CapCut', 'Premiere'], description: 'Konten video pendek, promo, dan storytelling digital yang lebih kuat dan lebih engaging.' }
  ]),
  skills_title: 'Skills',
  tag_skills: '// 003 — digital stack & tools',
  skills_dock_title: 'Software & Everyday Toolkit',
  skills_dock_subtitle: 'Aplikasi dan ekosistem kreatif yang biasa saya gunakan untuk merancang visual, mengedit video, hingga deployment sistem.',
  skills_dock_json: JSON.stringify([
    { id: '1', label: 'Canva', preset: 'canva', enabled: true, href: 'https://canva.com' },
    { id: '2', label: 'Figma', preset: 'figma', enabled: true, href: 'https://figma.com' },
    { id: '3', label: 'Photoshop', preset: 'photoshop', enabled: true, href: 'https://adobe.com/photoshop' },
    { id: '4', label: 'Premiere Pro', preset: 'premiere', enabled: true, href: 'https://adobe.com/premiere' },
    { id: '5', label: 'VS Code', preset: 'vscode', enabled: true, href: 'https://code.visualstudio.com' },
    { id: '6', label: 'Notion', preset: 'notion', enabled: true, href: 'https://notion.so' },
    { id: '7', label: 'CapCut', preset: 'capcut', enabled: true, href: 'https://capcut.com' },
    { id: '8', label: 'GitHub', preset: 'github', enabled: true, href: 'https://github.com' },
    { id: '9', label: 'React', preset: 'react', enabled: true, href: 'https://react.dev' },
    { id: '10', label: 'Tailwind CSS', preset: 'tailwind', enabled: true, href: 'https://tailwindcss.com' }
  ]),
  tag_experience: '// 004 — journey & campus involvement',
  experience_title: 'Experience & Organizations.',
  experience_subtitle: 'Jejak langkah di dunia kampus, organisasi mahasiswa, kepanitiaan, hingga program akselerasi teknologi.',
  experiences_json: JSON.stringify([
    {
      id: 'exp-1',
      role: 'Kepala Divisi Media & Publikasi',
      organization: 'Himpunan Mahasiswa Informatika (HIMA)',
      period: '2023 — 2024',
      type: 'Organisasi Kampus',
      description: 'Memimpin tim kreatif dalam merancang visual identity, feed Instagram, video reels promosi, serta mengelola publikasi media resmi kampus dengan total jangkauan 10k+ audiens.',
      skills: ['Canva', 'Figma', 'Team Leadership', 'Content Strategy'],
      highlight: '12+ Program Kerja Sukses'
    },
    {
      id: 'exp-2',
      role: 'Mobile Development Cohort',
      organization: 'Bangkit Academy led by Google, Tokopedia, GoTo',
      period: 'Feb 2024 — Jul 2024',
      type: 'Studi Independen & Bootcamp',
      description: 'Menyelesaikan kurikulum intensif Android Native development dengan Kotlin & Jetpack Compose, integrasi TensorFlow Lite model, serta memimpin tim Capstone lintas disiplin.',
      skills: ['Android Studio', 'Kotlin', 'Jetpack Compose', 'Git / GitHub'],
      highlight: 'Top Capstone Team Project'
    }
  ]),
  skills_list: JSON.stringify([
    { title: 'Graphic Design', items: ['Canva', 'Photoshop', 'Illustrator'] },
    { title: 'UI / UX', items: ['Figma', 'UX Research', 'Design System'] },
    { title: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
    { title: 'Video', items: ['CapCut', 'Premiere Pro', 'Storytelling'] }
  ]),
  contact_tag: '// available for freelance & full-time',
  contact_headline_1: "Let's make",
  contact_headline_2: 'something loud.',
  contact_subtext: 'Bawa idemu, kita filter, kita bangun. Reply-nya cepet — apalagi kalau kamu suka ngobrol soal desain, security, atau kopi.',
  motto: '"Setiap skrip adalah perlindungan. Setiap fungsi adalah inovasi."',
  footer_location: 'Made with caffeine · Pekalongan, ID',
  email: 'hi@nuril.dev',
  whatsapp: 'https://wa.me/6282330454816',
  whatsapp_display: 'wa.me/6282330454816',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  instagram: 'https://instagram.com',
  dribbble: 'https://dribbble.com',
  currently_building: 'Building secure & playful digital things from Indonesia.'
};

const defaultSections = [
  { section_key: 'hero', title: 'Hero & Multilingual Intro', is_enabled: 1, sort_order: 1 },
  { section_key: 'about', title: 'About Manifesto & 3D Card', is_enabled: 1, sort_order: 2 },
  { section_key: 'services', title: 'Services & S-Curved Ribbon', is_enabled: 1, sort_order: 3 },
  { section_key: 'skills', title: 'My Skills (App Dock)', is_enabled: 1, sort_order: 4 },
  { section_key: 'experience', title: 'Experience (Spotlight Cards)', is_enabled: 1, sort_order: 5 },
  { section_key: 'designs', title: 'Design Gallery (Flex Carousel)', is_enabled: 1, sort_order: 6 },
  { section_key: 'works', title: 'Selected Works (Case Studies)', is_enabled: 1, sort_order: 7 },
  { section_key: 'testimonials', title: 'Testimonials (Kata Mereka)', is_enabled: 1, sort_order: 8 },
  { section_key: 'faq', title: 'FAQ (Pertanyaan Umum)', is_enabled: 1, sort_order: 9 },
  { section_key: 'contact', title: 'Contact & Floating Dock', is_enabled: 1, sort_order: 10 },
  { section_key: 'footer', title: 'Typographic Footer', is_enabled: 1, sort_order: 11 }
];

const SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS admins (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS site_content (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE,
    title TEXT NOT NULL,
    short_description TEXT,
    description TEXT,
    cover_image TEXT,
    technologies TEXT,
    category TEXT,
    year TEXT,
    role TEXT,
    live_url TEXT,
    repository_url TEXT,
    featured INTEGER DEFAULT 1,
    published INTEGER DEFAULT 1,
    sort_order INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS design_gallery (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    subtitle TEXT,
    alt TEXT,
    src TEXT NOT NULL,
    published INTEGER DEFAULT 1,
    sort_order INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS sections (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    section_key TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    is_enabled INTEGER DEFAULT 1,
    sort_order INTEGER DEFAULT 0
  )`,
  `CREATE TABLE IF NOT EXISTS testimonials (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    quote TEXT NOT NULL,
    author TEXT NOT NULL,
    role_company TEXT NOT NULL,
    sort_order INTEGER DEFAULT 0
  )`,
  `CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    is_read INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS faqs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    sort_order INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS analytics_views (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    path TEXT DEFAULT '/',
    referrer TEXT,
    user_agent TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`
];

let initPromise = null;

async function runInit() {
  await client.batch(SCHEMA_STATEMENTS, 'write');

  const adminRes = await client.execute('SELECT COUNT(*) as count FROM admins');
  if (Number(adminRes.rows[0]?.count || 0) === 0) {
    const username = process.env.ADMIN_USERNAME;
    const password = process.env.ADMIN_PASSWORD;
    if (username && password) {
      const hash = bcrypt.hashSync(password, 10);
      await client.execute({
        sql: 'INSERT INTO admins (username, password_hash) VALUES (?, ?)',
        args: [username, hash]
      });
    }
  }

  const contentRes = await client.execute('SELECT COUNT(*) as count FROM site_content');
  if (Number(contentRes.rows[0]?.count || 0) === 0) {
    await client.batch(
      Object.entries(defaultContent).map(([k, v]) => ({
        sql: 'INSERT OR IGNORE INTO site_content (key, value) VALUES (?, ?)',
        args: [k, typeof v === 'object' ? JSON.stringify(v) : String(v)]
      })),
      'write'
    );
  }

  const sectionRes = await client.execute('SELECT COUNT(*) as count FROM sections');
  if (Number(sectionRes.rows[0]?.count || 0) === 0) {
    await client.batch(
      defaultSections.map((s) => ({
        sql: 'INSERT OR IGNORE INTO sections (section_key, title, is_enabled, sort_order) VALUES (?, ?, ?, ?)',
        args: [s.section_key, s.title, s.is_enabled, s.sort_order]
      })),
      'write'
    );
  }
}

export function ensureInitialized() {
  if (!initPromise) {
    initPromise = runInit().catch((err) => {
      initPromise = null;
      throw err;
    });
  }
  return initPromise;
}

export async function queryAll(sql, args = []) {
  await ensureInitialized();
  const res = await client.execute({ sql, args });
  return res.rows;
}

export async function queryOne(sql, args = []) {
  const rows = await queryAll(sql, args);
  return rows[0] || null;
}

export async function execute(sql, args = []) {
  await ensureInitialized();
  const res = await client.execute({ sql, args });
  return {
    lastInsertRowid: res.lastInsertRowid !== undefined ? Number(res.lastInsertRowid) : undefined,
    rowsAffected: res.rowsAffected
  };
}

export async function batch(statements) {
  await ensureInitialized();
  return client.batch(statements, 'write');
}
