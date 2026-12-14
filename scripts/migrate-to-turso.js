import 'dotenv/config';
import { DatabaseSync } from 'node:sqlite';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { batch, client, ensureInitialized } from '../server/db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const localDbPath = path.join(__dirname, '..', 'data', 'portfolio.db');

if (!process.env.TURSO_DATABASE_URL) {
  console.error('TURSO_DATABASE_URL is not set in .env');
  process.exit(1);
}

if (!fs.existsSync(localDbPath)) {
  console.error(`Local database not found: ${localDbPath}`);
  process.exit(1);
}

await ensureInitialized();

const local = new DatabaseSync(localDbPath, { open: true, readOnly: true });

// Clear default seeded rows so local DB becomes exact source of truth
await batch([
  { sql: 'DELETE FROM admins', args: [] },
  { sql: 'DELETE FROM site_content', args: [] },
  { sql: 'DELETE FROM sections', args: [] },
  { sql: 'DELETE FROM projects', args: [] },
  { sql: 'DELETE FROM design_gallery', args: [] },
  { sql: 'DELETE FROM testimonials', args: [] },
  { sql: 'DELETE FROM faqs', args: [] },
  { sql: 'DELETE FROM messages', args: [] },
  { sql: 'DELETE FROM analytics_views', args: [] }
]);

const tables = [
  { name: 'admins', cols: ['id', 'username', 'password_hash', 'created_at'] },
  { name: 'site_content', cols: ['key', 'value'] },
  { name: 'sections', cols: ['id', 'section_key', 'title', 'is_enabled', 'sort_order'] },
  {
    name: 'projects',
    cols: [
      'id', 'slug', 'title', 'short_description', 'description', 'cover_image',
      'technologies', 'category', 'year', 'role', 'live_url', 'repository_url',
      'featured', 'published', 'sort_order', 'created_at', 'updated_at'
    ]
  },
  {
    name: 'design_gallery',
    cols: ['id', 'title', 'subtitle', 'alt', 'src', 'published', 'sort_order', 'created_at']
  },
  { name: 'testimonials', cols: ['id', 'quote', 'author', 'role_company', 'sort_order'] },
  { name: 'faqs', cols: ['id', 'question', 'answer', 'sort_order', 'created_at'] },
  { name: 'messages', cols: ['id', 'name', 'email', 'message', 'is_read', 'created_at'] },
  { name: 'analytics_views', cols: ['id', 'path', 'referrer', 'user_agent', 'created_at'] }
];

const summary = {};
for (const table of tables) {
  const rows = local.prepare(`SELECT ${table.cols.join(', ')} FROM ${table.name}`).all();
  if (rows.length > 0) {
    const placeholders = table.cols.map(() => '?').join(', ');
    const sql = `INSERT INTO ${table.name} (${table.cols.join(', ')}) VALUES (${placeholders})`;
    const chunkSize = 100;
    for (let i = 0; i < rows.length; i += chunkSize) {
      const chunk = rows.slice(i, i + chunkSize);
      await batch(
        chunk.map((row) => ({
          sql,
          args: table.cols.map((c) => (row[c] === undefined ? null : row[c]))
        }))
      );
    }
  }
  const check = await client.execute(`SELECT COUNT(*) as count FROM ${table.name}`);
  summary[table.name] = Number(check.rows[0]?.count || 0);
}

console.log('Migrated local SQLite database to Turso:', summary);
process.exit(0);

