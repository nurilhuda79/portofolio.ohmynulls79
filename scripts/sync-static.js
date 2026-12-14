import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const dbPath = path.join(root, 'data', 'portfolio.db');
const outPath = path.join(root, 'src', 'data', 'defaultSiteData.json');
const gitignorePath = path.join(root, '.gitignore');

if (!fs.existsSync(dbPath)) {
  console.error(`Database not found: ${dbPath}`);
  process.exit(1);
}

const db = new DatabaseSync(dbPath, { open: true, readOnly: true });

const content = {};
for (const row of db.prepare('SELECT key, value FROM site_content ORDER BY key ASC').all()) {
  content[row.key] = row.value;
}

const sections = db.prepare('SELECT * FROM sections ORDER BY sort_order ASC').all();
const projects = db
  .prepare('SELECT * FROM projects WHERE published = 1 ORDER BY sort_order ASC, id DESC')
  .all();
const designs = db
  .prepare('SELECT * FROM design_gallery WHERE published = 1 ORDER BY sort_order ASC, id DESC')
  .all();
const testimonials = db.prepare('SELECT * FROM testimonials ORDER BY sort_order ASC, id ASC').all();
const faqs = db.prepare('SELECT * FROM faqs ORDER BY sort_order ASC, id ASC').all();

const payload = { content, sections, projects, designs, testimonials, faqs };
const json = `${JSON.stringify(payload, null, 2)}\n`;

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, json, 'utf8');

const refs = [...new Set(json.match(/\/uploads\/[^"\\\s]+/g) || [])].sort();
const existingUploads = [];
const missingUploads = [];

for (const rel of refs) {
  const safeRel = rel.replace(/^\/+/, '');
  if (safeRel.includes('..')) continue;
  const fullPath = path.join(root, 'public', safeRel);
  if (fs.existsSync(fullPath)) {
    existingUploads.push(`!public/${safeRel}`);
  } else {
    missingUploads.push(rel);
  }
}

const block = [
  '# sync-uploads:start (auto-updated by npm run sync)',
  '!public/uploads/',
  'public/uploads/*',
  ...existingUploads,
  '# sync-uploads:end'
].join('\n');

const gitignore = fs.readFileSync(gitignorePath, 'utf8');
const markerPattern = /# sync-uploads:start[\s\S]*?# sync-uploads:end/;
const legacyPattern = /# Admin uploads[\s\S]*?(?=\n# OS \/ editor|$)/;

let updatedGitignore;
if (markerPattern.test(gitignore)) {
  updatedGitignore = gitignore.replace(markerPattern, block);
} else if (legacyPattern.test(gitignore)) {
  updatedGitignore = gitignore.replace(legacyPattern, block);
} else {
  updatedGitignore = `${gitignore.trimEnd()}\n\n${block}\n`;
}

fs.writeFileSync(gitignorePath, updatedGitignore, 'utf8');

console.log(
  `Synced src/data/defaultSiteData.json (${Object.keys(content).length} keys, ${projects.length} projects, ${designs.length} designs, ${existingUploads.length} uploads).`
);
if (missingUploads.length > 0) {
  console.warn('Warning: missing upload files referenced in DB:', missingUploads);
}

