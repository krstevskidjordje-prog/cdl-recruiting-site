const path = require('node:path');
const fs = require('node:fs');
const { DatabaseSync } = require('node:sqlite');
const seed = require('./seed');

const dataDir = process.env.DATA_DIR || path.join(__dirname, '..', 'data');
fs.mkdirSync(dataDir, { recursive: true });

const db = new DatabaseSync(path.join(dataDir, 'site.db'));
db.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');

db.exec(`
CREATE TABLE IF NOT EXISTS jobs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  job_type TEXT NOT NULL CHECK (job_type IN ('cpm','ltp')),
  route_type TEXT NOT NULL,
  equipment TEXT NOT NULL,
  home_time TEXT NOT NULL,
  hiring_area TEXT NOT NULL,            -- human label, e.g. "Texas, Oklahoma & Arkansas"
  hiring_states TEXT NOT NULL DEFAULT 'ALL', -- 'ALL' or comma list: TX,OK,AR
  pay_min REAL,
  pay_max REAL,
  pay_unit TEXT NOT NULL DEFAULT 'mile',
  pay_note TEXT DEFAULT '',
  experience_min TEXT NOT NULL DEFAULT '',
  sap_friendly INTEGER NOT NULL DEFAULT 0,
  highlights TEXT DEFAULT '',           -- one per line
  requirements TEXT DEFAULT '',         -- one per line
  description TEXT DEFAULT '',          -- markdown
  featured INTEGER NOT NULL DEFAULT 0,
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS applications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  contact_method TEXT NOT NULL,
  state TEXT NOT NULL,
  experience TEXT NOT NULL,
  sap_status TEXT NOT NULL,
  job_pref TEXT NOT NULL,
  job_id INTEGER REFERENCES jobs(id) ON DELETE SET NULL,
  tcpa_consent INTEGER NOT NULL DEFAULT 0,
  consent_text TEXT,
  utm_source TEXT, utm_medium TEXT, utm_campaign TEXT, utm_content TEXT, utm_term TEXT,
  landing_path TEXT,
  referrer TEXT,
  ip TEXT,
  user_agent TEXT,
  status TEXT NOT NULL DEFAULT 'new',
  notes TEXT DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS company_leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  company TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  drivers_needed TEXT,
  message TEXT,
  ip TEXT,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  excerpt TEXT DEFAULT '',
  body TEXT DEFAULT '',                 -- markdown
  category TEXT DEFAULT 'Driver Tips',
  author TEXT DEFAULT '',
  cover_image TEXT DEFAULT '',
  meta_title TEXT DEFAULT '',
  meta_description TEXT DEFAULT '',
  published INTEGER NOT NULL DEFAULT 0,
  published_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS testimonials (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  role TEXT DEFAULT '',
  audience TEXT NOT NULL DEFAULT 'driver' CHECK (audience IN ('driver','company')),
  quote TEXT DEFAULT '',
  media_type TEXT NOT NULL DEFAULT 'none' CHECK (media_type IN ('none','image','video')),
  media_url TEXT DEFAULT '',            -- uploaded file path, or a YouTube link
  poster_url TEXT DEFAULT '',
  rating INTEGER DEFAULT 5,
  featured INTEGER NOT NULL DEFAULT 0,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_jobs_active ON jobs(active, featured);
CREATE INDEX IF NOT EXISTS idx_posts_pub ON posts(published, published_at);
CREATE INDEX IF NOT EXISTS idx_apps_created ON applications(created_at);
`);

// Lightweight migrations for databases created by earlier versions.
const hasColumn = (t, c) => db.prepare(`PRAGMA table_info(${t})`).all().some((r) => r.name === c);
if (!hasColumn('company_leads', 'service')) db.exec("ALTER TABLE company_leads ADD COLUMN service TEXT DEFAULT ''");
if (!hasColumn('company_leads', 'fleet_size')) db.exec("ALTER TABLE company_leads ADD COLUMN fleet_size TEXT DEFAULT ''");
if (!hasColumn('company_leads', 'hiring_area')) db.exec("ALTER TABLE company_leads ADD COLUMN hiring_area TEXT DEFAULT ''");
if (!hasColumn('applications', 'jobs_interested')) db.exec("ALTER TABLE applications ADD COLUMN jobs_interested TEXT DEFAULT ''");
if (!hasColumn('applications', 'jobs_viewed')) db.exec("ALTER TABLE applications ADD COLUMN jobs_viewed TEXT DEFAULT ''");
if (!hasColumn('applications', 'applied_from')) db.exec("ALTER TABLE applications ADD COLUMN applied_from TEXT DEFAULT ''");
if (!hasColumn('jobs', 'top_pay_note')) {
  db.exec("ALTER TABLE jobs ADD COLUMN top_pay_note TEXT DEFAULT ''");
  seed.fillTopPay(db);
}
db.exec(`CREATE TABLE IF NOT EXISTS job_alerts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  contact TEXT NOT NULL,
  channel TEXT NOT NULL,            -- 'email' or 'text'
  job_pref TEXT NOT NULL DEFAULT 'both',
  state TEXT DEFAULT '',
  consent INTEGER NOT NULL DEFAULT 0,
  active INTEGER NOT NULL DEFAULT 1,
  ip TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
)`);

const count = (t) => db.prepare(`SELECT COUNT(*) AS n FROM ${t}`).get().n;

if (count('jobs') === 0 && count('posts') === 0 && count('testimonials') === 0) {
  seed(db);
}

module.exports = db;
