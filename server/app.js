import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { put } from '@vercel/blob';
import { queryAll, queryOne, execute, batch } from './db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadDir = path.join(__dirname, '..', 'public', 'uploads');

const app = express();
app.use(cors());
app.use(express.json());

if (!process.env.VERCEL) {
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }
  app.use('/uploads', express.static(uploadDir));
}

function getJwtSecret() {
  const secret = process.env.JWT_SECRET?.trim();
  if (!secret) {
    throw new Error('JWT_SECRET is not configured in environment variables.');
  }
  return secret;
}

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 15 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|webp|svg|gif|mp4|webm|pdf/;
    const extname = allowed.test(path.extname(file.originalname).toLowerCase());
    const mimetype = file.mimetype === 'application/pdf' || allowed.test(file.mimetype);
    if (extname && mimetype) {
      cb(null, true);
    } else {
      cb(new Error('Only image, video, and PDF files are permitted!'));
    }
  }
});

// In-memory brute-force protection (best-effort in serverless, exact in local Node)
const loginAttempts = new Map();
function rateLimitLogin(req, res, next) {
  const ip = req.ip || req.socket?.remoteAddress || 'unknown';
  const now = Date.now();
  const recent = (loginAttempts.get(ip) || []).filter((t) => now - t < 60000);
  if (recent.length >= 7) {
    return res.status(429).json({ error: 'Too many login attempts. Please wait 1 minute.' });
  }
  recent.push(now);
  loginAttempts.set(ip, recent);
  next();
}

function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: No token provided' });
  }
  const token = authHeader.split(' ')[1];
  try {
    req.admin = jwt.verify(token, getJwtSecret());
    next();
  } catch (err) {
    const status = err.message.includes('JWT_SECRET') ? 500 : 401;
    return res.status(status).json({ error: status === 500 ? err.message : 'Unauthorized: Invalid token' });
  }
}

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch((err) => {
    console.error('[API Error]', err);
    if (!res.headersSent) {
      res.status(500).json({ error: err.message || 'Internal server error' });
    }
  });

// ================= PUBLIC ROUTES =================

app.get(
  '/api/public/data',
  asyncHandler(async (req, res) => {
    const [contentRows, sections, projectRows, designs, testimonials, faqs] = await Promise.all([
      queryAll('SELECT key, value FROM site_content'),
      queryAll('SELECT section_key, title, is_enabled, sort_order FROM sections ORDER BY sort_order ASC'),
      queryAll(
        `SELECT id, slug, title, short_description, description, cover_image,
                technologies, category, year, role, live_url, repository_url,
                featured, sort_order
         FROM projects
         WHERE published = 1
         ORDER BY sort_order ASC, id DESC`
      ),
      queryAll(
        `SELECT id, title, subtitle, alt, src, sort_order
         FROM design_gallery
         WHERE published = 1
         ORDER BY sort_order ASC, created_at DESC`
      ),
      queryAll('SELECT id, quote, author, role_company, sort_order FROM testimonials ORDER BY sort_order ASC, id DESC'),
      queryAll('SELECT id, question, answer, sort_order FROM faqs ORDER BY sort_order ASC, id ASC')
    ]);

    const content = {};
    for (const row of contentRows) {
      content[row.key] = row.value;
    }

    const projects = projectRows.map((p) => ({
      ...p,
      technologies: p.technologies ? JSON.parse(p.technologies) : []
    }));

    res.json({ content, sections, projects, designs, testimonials, faqs });
  })
);

app.post(
  '/api/public/testimonials',
  asyncHandler(async (req, res) => {
    const { author, quote, role_company } = req.body;
    if (!author || !quote) {
      return res.status(400).json({ error: 'Nama dan isi review wajib diisi' });
    }
    const result = await execute(
      'INSERT INTO testimonials (author, quote, role_company, sort_order) VALUES (?, ?, ?, ?)',
      [author.trim(), quote.trim(), (role_company || 'Friend & Colleague').trim(), 0]
    );
    res.json({ success: true, id: result.lastInsertRowid });
  })
);

app.post(
  '/api/public/contact',
  asyncHandler(async (req, res) => {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required' });
    }
    await execute('INSERT INTO messages (name, email, message) VALUES (?, ?, ?)', [
      name.trim(),
      email.trim(),
      message.trim()
    ]);
    res.status(201).json({ success: true, message: 'Message sent successfully' });
  })
);

app.post(
  '/api/public/analytics',
  asyncHandler(async (req, res) => {
    const { path: viewPath = '/', referrer = '' } = req.body || {};
    const userAgent = req.headers['user-agent'] || '';
    await execute('INSERT INTO analytics_views (path, referrer, user_agent) VALUES (?, ?, ?)', [
      viewPath,
      referrer,
      userAgent
    ]);
    res.json({ success: true });
  })
);

// ================= ADMIN AUTH =================

app.post(
  '/api/admin/login',
  rateLimitLogin,
  asyncHandler(async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password required' });
    }

    const admin = await queryOne('SELECT * FROM admins WHERE username = ?', [username]);
    if (!admin || !bcrypt.compareSync(password, admin.password_hash)) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: Number(admin.id), username: admin.username }, getJwtSecret(), { expiresIn: '30d' });
    res.json({ token, username: admin.username });
  })
);

app.get('/api/admin/me', requireAuth, (req, res) => {
  res.json({ username: req.admin.username, authenticated: true });
});

// ================= ADMIN DASHBOARD & CMS =================

app.get(
  '/api/admin/dashboard',
  requireAuth,
  asyncHandler(async (req, res) => {
    const [projTotal, projPub, msgTotal, msgUnread, viewsTotal, recentMessages] = await Promise.all([
      queryOne('SELECT COUNT(*) as count FROM projects'),
      queryOne('SELECT COUNT(*) as count FROM projects WHERE published = 1'),
      queryOne('SELECT COUNT(*) as count FROM messages'),
      queryOne('SELECT COUNT(*) as count FROM messages WHERE is_read = 0'),
      queryOne('SELECT COUNT(*) as count FROM analytics_views'),
      queryAll('SELECT * FROM messages ORDER BY created_at DESC LIMIT 5')
    ]);

    res.json({
      totalProjects: Number(projTotal?.count || 0),
      publishedProjects: Number(projPub?.count || 0),
      totalMessages: Number(msgTotal?.count || 0),
      unreadMessages: Number(msgUnread?.count || 0),
      totalViews: Number(viewsTotal?.count || 0),
      recentMessages
    });
  })
);

app.get(
  '/api/admin/content',
  requireAuth,
  asyncHandler(async (req, res) => {
    const rows = await queryAll('SELECT key, value FROM site_content');
    const content = {};
    for (const r of rows) content[r.key] = r.value;
    res.json(content);
  })
);

app.put(
  '/api/admin/content',
  requireAuth,
  asyncHandler(async (req, res) => {
    if (!req.body || typeof req.body !== 'object') {
      return res.status(400).json({ error: 'Invalid content data payload' });
    }
    const statements = Object.entries(req.body)
      .filter(([k]) => Boolean(k))
      .map(([k, v]) => ({
        sql: 'INSERT OR REPLACE INTO site_content (key, value) VALUES (?, ?)',
        args: [String(k), v === null || v === undefined ? '' : typeof v === 'object' ? JSON.stringify(v) : String(v)]
      }));

    if (statements.length > 0) {
      await batch(statements);
    }

    res.json({ success: true, message: 'Content updated successfully' });
  })
);

app.get(
  '/api/admin/sections',
  requireAuth,
  asyncHandler(async (req, res) => {
    const sections = await queryAll('SELECT * FROM sections ORDER BY sort_order ASC');
    res.json(sections);
  })
);

app.put(
  '/api/admin/sections',
  requireAuth,
  asyncHandler(async (req, res) => {
    const { sections } = req.body;
    if (!Array.isArray(sections)) {
      return res.status(400).json({ error: 'Invalid sections payload' });
    }
    await batch(
      sections.map((item) => ({
        sql: 'UPDATE sections SET is_enabled = ?, sort_order = ? WHERE section_key = ?',
        args: [item.is_enabled ? 1 : 0, item.sort_order, item.section_key]
      }))
    );
    res.json({ success: true, message: 'Sections updated' });
  })
);

app.get(
  '/api/admin/projects',
  requireAuth,
  asyncHandler(async (req, res) => {
    const rows = await queryAll('SELECT * FROM projects ORDER BY sort_order ASC, created_at DESC');
    res.json(
      rows.map((p) => ({
        ...p,
        technologies: p.technologies ? JSON.parse(p.technologies) : []
      }))
    );
  })
);

app.post(
  '/api/admin/projects',
  requireAuth,
  asyncHandler(async (req, res) => {
    const {
      slug, title, short_description, description, cover_image,
      technologies, category, year, role, live_url, repository_url,
      featured = 1, published = 1, sort_order = 0
    } = req.body;

    const autoSlug = slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const techJson = Array.isArray(technologies) ? JSON.stringify(technologies) : technologies || '[]';

    const result = await execute(
      `INSERT INTO projects (
        slug, title, short_description, description, cover_image,
        technologies, category, year, role, live_url, repository_url,
        featured, published, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        autoSlug, title, short_description || '', description || '', cover_image || '',
        techJson, category || '', year || '', role || '', live_url || '', repository_url || '',
        featured ? 1 : 0, published ? 1 : 0, sort_order
      ]
    );

    res.status(201).json({ success: true, id: result.lastInsertRowid });
  })
);

app.put(
  '/api/admin/projects/:id',
  requireAuth,
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const {
      slug, title, short_description, description, cover_image,
      technologies, category, year, role, live_url, repository_url,
      featured, published, sort_order
    } = req.body;

    const techJson = Array.isArray(technologies) ? JSON.stringify(technologies) : technologies || '[]';

    await execute(
      `UPDATE projects SET
        slug = ?, title = ?, short_description = ?, description = ?,
        cover_image = ?, technologies = ?, category = ?, year = ?,
        role = ?, live_url = ?, repository_url = ?, featured = ?,
        published = ?, sort_order = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?`,
      [
        slug, title, short_description || '', description || '',
        cover_image || '', techJson, category || '', year || '',
        role || '', live_url || '', repository_url || '', featured ? 1 : 0,
        published ? 1 : 0, sort_order || 0, id
      ]
    );

    res.json({ success: true });
  })
);

app.delete(
  '/api/admin/projects/:id',
  requireAuth,
  asyncHandler(async (req, res) => {
    await execute('DELETE FROM projects WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  })
);

app.get(
  '/api/admin/designs',
  requireAuth,
  asyncHandler(async (req, res) => {
    const designs = await queryAll('SELECT * FROM design_gallery ORDER BY sort_order ASC, created_at DESC');
    res.json(designs);
  })
);

app.post(
  '/api/admin/designs',
  requireAuth,
  asyncHandler(async (req, res) => {
    const { title, subtitle, alt, src, published = 1, sort_order = 0 } = req.body;
    if (!title || !src) {
      return res.status(400).json({ error: 'Title and image source are required' });
    }
    const result = await execute(
      `INSERT INTO design_gallery (title, subtitle, alt, src, published, sort_order)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [title, subtitle || '', alt || title, src, published ? 1 : 0, sort_order]
    );
    res.status(201).json({ success: true, id: result.lastInsertRowid });
  })
);

app.put(
  '/api/admin/designs/:id',
  requireAuth,
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { title, subtitle, alt, src, published, sort_order } = req.body;
    await execute(
      `UPDATE design_gallery SET
        title = ?, subtitle = ?, alt = ?, src = ?, published = ?, sort_order = ?
      WHERE id = ?`,
      [title, subtitle || '', alt || title, src, published ? 1 : 0, sort_order || 0, id]
    );
    res.json({ success: true });
  })
);

app.delete(
  '/api/admin/designs/:id',
  requireAuth,
  asyncHandler(async (req, res) => {
    await execute('DELETE FROM design_gallery WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  })
);

app.get(
  '/api/admin/messages',
  requireAuth,
  asyncHandler(async (req, res) => {
    const messages = await queryAll('SELECT * FROM messages ORDER BY created_at DESC');
    res.json(messages);
  })
);

app.put(
  '/api/admin/messages/:id/read',
  requireAuth,
  asyncHandler(async (req, res) => {
    await execute('UPDATE messages SET is_read = 1 WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  })
);

app.delete(
  '/api/admin/messages/:id',
  requireAuth,
  asyncHandler(async (req, res) => {
    await execute('DELETE FROM messages WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  })
);

app.post('/api/admin/upload', requireAuth, (req, res) => {
  upload.single('file')(req, res, async (err) => {
    if (err instanceof multer.MulterError) {
      return res.status(400).json({ error: `Upload error: ${err.message}` });
    }
    if (err) {
      return res.status(400).json({ error: err.message || 'File upload failed' });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const ext = path.extname(req.file.originalname).toLowerCase();
    const filename = `upload-${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;

    try {
      if (process.env.BLOB_READ_WRITE_TOKEN) {
        const blob = await put(`uploads/${filename}`, req.file.buffer, {
          access: 'public',
          contentType: req.file.mimetype
        });
        return res.json({ url: blob.url, filename });
      }

      if (process.env.VERCEL) {
        return res.status(500).json({
          error: 'BLOB_READ_WRITE_TOKEN belum aktif. Buat Blob Storage di dashboard Vercel terlebih dahulu.'
        });
      }

      fs.mkdirSync(uploadDir, { recursive: true });
      fs.writeFileSync(path.join(uploadDir, filename), req.file.buffer);
      return res.json({ url: `/uploads/${filename}`, filename });
    } catch (uploadErr) {
      console.error('Upload storage error:', uploadErr);
      return res.status(500).json({ error: uploadErr.message || 'Gagal menyimpan file upload' });
    }
  });
});

app.put(
  '/api/admin/change-password',
  requireAuth,
  asyncHandler(async (req, res) => {
    const { currentPassword, newPassword } = req.body;
    const admin = await queryOne('SELECT * FROM admins WHERE id = ?', [req.admin.id]);
    if (!admin || !bcrypt.compareSync(currentPassword, admin.password_hash)) {
      return res.status(400).json({ error: 'Incorrect current password' });
    }
    const hash = bcrypt.hashSync(newPassword, 10);
    await execute('UPDATE admins SET password_hash = ? WHERE id = ?', [hash, req.admin.id]);
    res.json({ success: true, message: 'Password updated successfully' });
  })
);

app.get(
  '/api/admin/faqs',
  requireAuth,
  asyncHandler(async (req, res) => {
    const faqs = await queryAll('SELECT * FROM faqs ORDER BY sort_order ASC, id ASC');
    res.json(faqs);
  })
);

app.post(
  '/api/admin/faqs',
  requireAuth,
  asyncHandler(async (req, res) => {
    const { question, answer, sort_order } = req.body;
    if (!question || !answer) {
      return res.status(400).json({ error: 'Pertanyaan dan jawaban wajib diisi' });
    }
    const result = await execute('INSERT INTO faqs (question, answer, sort_order) VALUES (?, ?, ?)', [
      question.trim(),
      answer.trim(),
      sort_order || 0
    ]);
    res.json({ success: true, id: result.lastInsertRowid });
  })
);

app.put(
  '/api/admin/faqs/:id',
  requireAuth,
  asyncHandler(async (req, res) => {
    const { question, answer, sort_order } = req.body;
    await execute('UPDATE faqs SET question = ?, answer = ?, sort_order = ? WHERE id = ?', [
      question.trim(),
      answer.trim(),
      sort_order || 0,
      req.params.id
    ]);
    res.json({ success: true });
  })
);

app.delete(
  '/api/admin/faqs/:id',
  requireAuth,
  asyncHandler(async (req, res) => {
    await execute('DELETE FROM faqs WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  })
);

app.get(
  '/api/admin/testimonials',
  requireAuth,
  asyncHandler(async (req, res) => {
    const testimonials = await queryAll('SELECT * FROM testimonials ORDER BY sort_order ASC, id DESC');
    res.json(testimonials);
  })
);

app.post(
  '/api/admin/testimonials',
  requireAuth,
  asyncHandler(async (req, res) => {
    const { quote, author, role_company, sort_order } = req.body;
    if (!quote || !author) {
      return res.status(400).json({ error: 'Nama dan ulasan wajib diisi' });
    }
    const result = await execute(
      'INSERT INTO testimonials (quote, author, role_company, sort_order) VALUES (?, ?, ?, ?)',
      [quote.trim(), author.trim(), role_company || '', sort_order || 0]
    );
    res.json({ success: true, id: result.lastInsertRowid });
  })
);

app.delete(
  '/api/admin/testimonials/:id',
  requireAuth,
  asyncHandler(async (req, res) => {
    await execute('DELETE FROM testimonials WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  })
);

export default app;

