const path = require('node:path');
const fs = require('node:fs');
const crypto = require('node:crypto');
const express = require('express');
const multer = require('multer');
const rateLimit = require('express-rate-limit');
const db = require('../lib/db');
const C = require('../lib/constants');
const { slugify, csvCell } = require('../lib/helpers');

const router = express.Router();
const env = process.env;

// ---------- Uploads (testimonial media, blog covers) ----------
const uploadDir = path.join(__dirname, '..', 'public', 'uploads');
fs.mkdirSync(uploadDir, { recursive: true });
const ALLOWED = {
  'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp', 'image/avif': '.avif',
  'video/mp4': '.mp4', 'video/webm': '.webm', 'video/quicktime': '.mov',
};
const upload = multer({
  storage: multer.diskStorage({
    destination: uploadDir,
    filename: (req, file, cb) => cb(null, Date.now() + '-' + crypto.randomBytes(6).toString('hex') + ALLOWED[file.mimetype]),
  }),
  limits: { fileSize: 250 * 1024 * 1024 },
  fileFilter: (req, file, cb) => cb(null, !!ALLOWED[file.mimetype]),
});

// ---------- Auth ----------
const sha = (s) => crypto.createHash('sha256').update(String(s)).digest();
const safeEqual = (a, b) => crypto.timingSafeEqual(sha(a), sha(b));

const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: 'draft-7', legacyHeaders: false });

router.use((req, res, next) => {
  res.locals.layout = 'admin';
  res.locals.flash = req.session.flash;
  delete req.session.flash;
  next();
});

router.get('/login', (req, res) => {
  if (req.session.admin) return res.redirect('/admin');
  res.render('admin/login', { title: 'Admin sign in', error: null, configured: !!env.ADMIN_PASSWORD });
});

router.post('/login', loginLimiter, (req, res) => {
  const ok = env.ADMIN_PASSWORD &&
    safeEqual(req.body.username || '', env.ADMIN_USER || 'admin') &&
    safeEqual(req.body.password || '', env.ADMIN_PASSWORD);
  if (!ok) {
    return res.status(401).render('admin/login', { title: 'Admin sign in', error: 'Wrong username or password.', configured: !!env.ADMIN_PASSWORD });
  }
  req.session.admin = true;
  req.session.csrf = crypto.randomBytes(18).toString('hex');
  res.redirect('/admin');
});

router.use((req, res, next) => {
  if (!req.session.admin) return res.redirect('/admin/login');
  next();
});

// CSRF check for every state-changing admin request (runs after multer for multipart forms).
const csrf = (req, res, next) => {
  if (req.method === 'POST' && (!req.body || req.body._csrf !== req.session.csrf)) {
    return res.status(403).send('Form expired. Go back, refresh the page and try again.');
  }
  next();
};
router.use((req, res, next) => (req.is('multipart/form-data') ? next() : csrf(req, res, next)));

const flash = (req, msg) => { req.session.flash = msg; };
const str = (v, max = 500) => String(v ?? '').trim().slice(0, max);

router.post('/logout', (req, res) => { req.session = null; res.redirect('/admin/login'); });

// ---------- Dashboard ----------
router.get('/', (req, res) => {
  const n = (sql) => db.prepare(sql).get().n;
  res.render('admin/dashboard', {
    title: 'Dashboard',
    counts: {
      newApps: n("SELECT COUNT(*) n FROM applications WHERE status = 'new'"),
      apps7: n("SELECT COUNT(*) n FROM applications WHERE created_at >= datetime('now','-7 days')"),
      leads: n("SELECT COUNT(*) n FROM company_leads WHERE status = 'new'"),
      alerts: n('SELECT COUNT(*) n FROM job_alerts WHERE active = 1'),
      jobs: n('SELECT COUNT(*) n FROM jobs WHERE active = 1'),
      posts: n('SELECT COUNT(*) n FROM posts WHERE published = 1'),
    },
    recent: db.prepare('SELECT a.*, j.title AS job_title FROM applications a LEFT JOIN jobs j ON j.id = a.job_id ORDER BY a.id DESC LIMIT 8').all(),
    sources: db.prepare("SELECT COALESCE(NULLIF(utm_source,''),'direct') AS src, COUNT(*) n FROM applications WHERE created_at >= datetime('now','-30 days') GROUP BY src ORDER BY n DESC LIMIT 6").all(),
    pages: db.prepare(`SELECT CASE WHEN applied_from LIKE '/jobs/%' THEN 'A job page' WHEN applied_from = '/jobs' THEN 'Jobs board' WHEN applied_from IN ('', '/apply') THEN 'Ads landing page (direct)' WHEN applied_from = '/' THEN 'Home page' WHEN applied_from LIKE '/cdl-jobs%' THEN 'State job pages' ELSE applied_from END AS page, COUNT(*) n FROM applications WHERE created_at >= datetime('now','-30 days') GROUP BY page ORDER BY n DESC LIMIT 8`).all(),
  });
});

// ---------- Applications ----------
const APP_STATUSES = ['new', 'contacted', 'submitted', 'hired', 'not a fit'];

function appQuery(q) {
  const where = [];
  const params = {};
  if (APP_STATUSES.includes(q.status)) { where.push('a.status = :status'); params.status = q.status; }
  if (q.sap && C.SAP_STATUS.some(([k]) => k === q.sap)) { where.push('a.sap_status = :sap'); params.sap = q.sap; }
  if (q.pref && C.JOB_PREF.some(([k]) => k === q.pref)) { where.push('a.job_pref = :pref'); params.pref = q.pref; }
  if (q.q) { where.push("(a.first_name || ' ' || a.last_name LIKE :q OR a.email LIKE :q OR a.phone LIKE :q)"); params.q = '%' + str(q.q, 80) + '%'; }
  return {
    sql: `SELECT a.*, j.title AS job_title FROM applications a LEFT JOIN jobs j ON j.id = a.job_id ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY a.id DESC`,
    params,
  };
}

router.get('/applications', (req, res) => {
  const { sql, params } = appQuery(req.query);
  res.render('admin/applications', { title: 'Driver applications', apps: db.prepare(sql + ' LIMIT 500').all(params), q: req.query, statuses: APP_STATUSES });
});

router.get('/applications.csv', (req, res) => {
  const { sql, params } = appQuery(req.query);
  const rows = db.prepare(sql).all(params);
  const cols = ['id', 'created_at', 'first_name', 'last_name', 'phone', 'email', 'contact_method', 'state', 'experience', 'sap_status', 'job_pref', 'job_title', 'jobs_interested', 'jobs_viewed', 'applied_from', 'tcpa_consent', 'status', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'notes'];
  const csv = [cols.join(','), ...rows.map((r) => cols.map((c) => csvCell(r[c])).join(','))].join('\n');
  res.attachment(`applications-${new Date().toISOString().slice(0, 10)}.csv`).type('text/csv').send(csv);
});

router.get('/applications/:id', (req, res, next) => {
  const app = db.prepare('SELECT a.*, j.title AS job_title, j.slug AS job_slug FROM applications a LEFT JOIN jobs j ON j.id = a.job_id WHERE a.id = ?').get(req.params.id);
  if (!app) return next();
  const titles = (ids) => (ids ? db.prepare(`SELECT id, slug, title, active, top_pay_note, experience_min FROM jobs WHERE id IN (${ids.split(',').map(Number).filter(Boolean).join(',') || 0})`).all() : []);
  res.render('admin/application', { title: `${app.first_name} ${app.last_name}`, app, interested: titles(app.jobs_interested), viewed: titles(app.jobs_viewed), statuses: APP_STATUSES });
});

router.post('/applications/:id', (req, res) => {
  const status = APP_STATUSES.includes(req.body.status) ? req.body.status : 'new';
  db.prepare('UPDATE applications SET status = ?, notes = ? WHERE id = ?').run(status, str(req.body.notes, 5000), req.params.id);
  flash(req, 'Application updated.');
  res.redirect('/admin/applications/' + req.params.id);
});

router.post('/applications/:id/delete', (req, res) => {
  db.prepare('DELETE FROM applications WHERE id = ?').run(req.params.id);
  flash(req, 'Application deleted.');
  res.redirect('/admin/applications');
});

// ---------- Company leads ----------
router.get('/leads', (req, res) => {
  res.render('admin/leads', { title: 'Carrier inquiries', leads: db.prepare('SELECT * FROM company_leads ORDER BY id DESC LIMIT 500').all() });
});

router.post('/leads/:id', (req, res) => {
  const status = ['new', 'contacted', 'closed'].includes(req.body.status) ? req.body.status : 'new';
  db.prepare('UPDATE company_leads SET status = ? WHERE id = ?').run(status, req.params.id);
  res.redirect('/admin/leads#lead-' + req.params.id);
});

// ---------- Job alert signups ----------
router.get('/alerts', (req, res) => {
  res.render('admin/alerts', { title: 'Job alerts', alerts: db.prepare('SELECT * FROM job_alerts ORDER BY id DESC LIMIT 1000').all() });
});

router.get('/alerts.csv', (req, res) => {
  const rows = db.prepare('SELECT * FROM job_alerts WHERE active = 1 ORDER BY id DESC').all();
  const cols = ['id', 'created_at', 'contact', 'channel', 'job_pref', 'state', 'consent'];
  res.attachment('job-alerts.csv').type('text/csv').send([cols.join(','), ...rows.map((r) => cols.map((c) => csvCell(r[c])).join(','))].join('\n'));
});

router.post('/alerts/:id/toggle', (req, res) => {
  db.prepare('UPDATE job_alerts SET active = 1 - active WHERE id = ?').run(req.params.id);
  res.redirect('/admin/alerts');
});

// ---------- Jobs ----------
const uniqueSlug = (table, base, id) => {
  let slug = base || 'item';
  for (let i = 2; db.prepare(`SELECT id FROM ${table} WHERE slug = ? AND id != ?`).get(slug, id || 0); i++) slug = `${base}-${i}`;
  return slug;
};

function jobFromBody(b, id) {
  const num = (v) => (v === '' || v == null || isNaN(Number(v)) ? null : Number(v));
  const states = str(b.hiring_states, 400).toUpperCase().replace(/\s+/g, '');
  return {
    title: str(b.title, 140) || 'Untitled job',
    slug: uniqueSlug('jobs', slugify(b.slug || b.title), id),
    job_type: b.job_type === 'ltp' ? 'ltp' : 'cpm',
    route_type: C.ROUTE_TYPES.includes(b.route_type) ? b.route_type : 'OTR',
    equipment: C.EQUIPMENT.includes(b.equipment) ? b.equipment : 'Dry Van',
    home_time: str(b.home_time, 80),
    hiring_area: str(b.hiring_area, 120) || 'Nationwide',
    hiring_states: !states || states === 'ALL' ? 'ALL' : states.split(',').filter((s) => C.STATES.some(([k]) => k === s)).join(',') || 'ALL',
    pay_min: num(b.pay_min),
    pay_max: num(b.pay_max),
    pay_unit: C.PAY_UNITS.some(([k]) => k === b.pay_unit) ? b.pay_unit : 'mile',
    pay_note: str(b.pay_note, 120),
    top_pay_note: str(b.top_pay_note, 200),
    experience_min: str(b.experience_min, 60),
    sap_friendly: b.sap_friendly ? 1 : 0,
    highlights: str(b.highlights, 3000),
    requirements: str(b.requirements, 3000),
    description: str(b.description, 20000),
    featured: b.featured ? 1 : 0,
    active: b.active ? 1 : 0,
  };
}

const JOB_COLS = ['title', 'slug', 'job_type', 'route_type', 'equipment', 'home_time', 'hiring_area', 'hiring_states', 'pay_min', 'pay_max', 'pay_unit', 'pay_note', 'top_pay_note', 'experience_min', 'sap_friendly', 'highlights', 'requirements', 'description', 'featured', 'active'];

router.get('/jobs', (req, res) => {
  const jobs = db.prepare('SELECT j.*, (SELECT COUNT(*) FROM applications a WHERE a.job_id = j.id) AS apps FROM jobs j ORDER BY j.active DESC, j.featured DESC, j.created_at DESC').all();
  res.render('admin/jobs', { title: 'Jobs', jobs });
});

router.get('/jobs/new', (req, res) => {
  res.render('admin/job-form', { title: 'New job', job: { active: 1, job_type: 'cpm', pay_unit: 'mile', hiring_states: 'ALL', hiring_area: 'Nationwide' } });
});

router.get('/jobs/:id/edit', (req, res, next) => {
  const job = db.prepare('SELECT * FROM jobs WHERE id = ?').get(req.params.id);
  if (!job) return next();
  res.render('admin/job-form', { title: 'Edit job', job });
});

router.post('/jobs', (req, res) => {
  const j = jobFromBody(req.body);
  db.prepare(`INSERT INTO jobs (${JOB_COLS.join(',')}) VALUES (${JOB_COLS.map((c) => ':' + c).join(',')})`).run(j);
  flash(req, `Job "${j.title}" created.`);
  res.redirect('/admin/jobs');
});

router.post('/jobs/:id', (req, res) => {
  const j = jobFromBody(req.body, Number(req.params.id));
  db.prepare(`UPDATE jobs SET ${JOB_COLS.map((c) => `${c} = :${c}`).join(', ')}, updated_at = datetime('now') WHERE id = :id`).run({ ...j, id: Number(req.params.id) });
  flash(req, `Job "${j.title}" saved.`);
  res.redirect('/admin/jobs');
});

router.post('/jobs/:id/toggle', (req, res) => {
  db.prepare("UPDATE jobs SET active = 1 - active, updated_at = datetime('now') WHERE id = ?").run(req.params.id);
  res.redirect('/admin/jobs');
});

router.post('/jobs/:id/delete', (req, res) => {
  db.prepare('DELETE FROM jobs WHERE id = ?').run(req.params.id);
  flash(req, 'Job deleted.');
  res.redirect('/admin/jobs');
});

// ---------- Blog posts ----------
const POST_COLS = ['title', 'slug', 'excerpt', 'body', 'category', 'author', 'cover_image', 'meta_title', 'meta_description', 'published', 'published_at'];

function postFromBody(b, file, id, existing = {}) {
  const published = b.published ? 1 : 0;
  return {
    title: str(b.title, 160) || 'Untitled post',
    slug: uniqueSlug('posts', slugify(b.slug || b.title), id),
    excerpt: str(b.excerpt, 400),
    body: str(b.body, 100000),
    category: str(b.category, 60) || 'Driver Tips',
    author: str(b.author, 80),
    cover_image: file ? '/uploads/' + file.filename : b.remove_cover ? '' : existing.cover_image || '',
    meta_title: str(b.meta_title, 70),
    meta_description: str(b.meta_description, 170),
    published,
    published_at: published ? (/^\d{4}-\d{2}-\d{2}$/.test(b.published_at) ? b.published_at : existing.published_at || new Date().toISOString().slice(0, 10)) : (b.published_at || null),
  };
}

router.get('/posts', (req, res) => {
  res.render('admin/posts', { title: 'Blog posts', posts: db.prepare('SELECT * FROM posts ORDER BY COALESCE(published_at, created_at) DESC').all() });
});

router.get('/posts/new', (req, res) => {
  res.render('admin/post-form', { title: 'New post', post: { category: 'Driver Tips', published_at: new Date().toISOString().slice(0, 10) } });
});

router.get('/posts/:id/edit', (req, res, next) => {
  const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(req.params.id);
  if (!post) return next();
  res.render('admin/post-form', { title: 'Edit post', post });
});

router.post('/posts', upload.single('cover'), csrf, (req, res) => {
  const p = postFromBody(req.body, req.file);
  db.prepare(`INSERT INTO posts (${POST_COLS.join(',')}) VALUES (${POST_COLS.map((c) => ':' + c).join(',')})`).run(p);
  flash(req, `Post "${p.title}" ${p.published ? 'published' : 'saved as draft'}.`);
  res.redirect('/admin/posts');
});

router.post('/posts/:id', upload.single('cover'), csrf, (req, res, next) => {
  const existing = db.prepare('SELECT * FROM posts WHERE id = ?').get(req.params.id);
  if (!existing) return next();
  const p = postFromBody(req.body, req.file, existing.id, existing);
  db.prepare(`UPDATE posts SET ${POST_COLS.map((c) => `${c} = :${c}`).join(', ')}, updated_at = datetime('now') WHERE id = :id`).run({ ...p, id: existing.id });
  flash(req, `Post "${p.title}" saved.`);
  res.redirect('/admin/posts');
});

router.post('/posts/:id/delete', (req, res) => {
  db.prepare('DELETE FROM posts WHERE id = ?').run(req.params.id);
  flash(req, 'Post deleted.');
  res.redirect('/admin/posts');
});

// ---------- Testimonials ----------
const T_COLS = ['name', 'role', 'audience', 'quote', 'media_type', 'media_url', 'poster_url', 'rating', 'featured', 'sort_order'];

function testimonialFromBody(b, files = {}, existing = {}) {
  const media = files.media?.[0];
  const poster = files.poster?.[0];
  let media_url = media ? '/uploads/' + media.filename : str(b.media_link, 300) || (b.remove_media ? '' : existing.media_url || '');
  if (b.remove_media && !media && !b.media_link) media_url = '';
  let media_type = ['none', 'image', 'video'].includes(b.media_type) ? b.media_type : 'none';
  if (media) media_type = media.mimetype.startsWith('video/') ? 'video' : 'image';
  else if (b.media_link && /youtu/.test(b.media_link)) media_type = 'video';
  return {
    name: str(b.name, 100) || 'Anonymous',
    role: str(b.role, 120),
    audience: b.audience === 'company' ? 'company' : 'driver',
    quote: str(b.quote, 1200),
    media_type,
    media_url,
    poster_url: poster ? '/uploads/' + poster.filename : existing.poster_url || '',
    rating: Math.min(5, Math.max(1, Number(b.rating) || 5)),
    featured: b.featured ? 1 : 0,
    sort_order: Number(b.sort_order) || 0,
  };
}

const tUpload = upload.fields([{ name: 'media', maxCount: 1 }, { name: 'poster', maxCount: 1 }]);

router.get('/testimonials', (req, res) => {
  res.render('admin/testimonials', { title: 'Testimonials', items: db.prepare('SELECT * FROM testimonials ORDER BY featured DESC, sort_order, id').all() });
});

router.get('/testimonials/new', (req, res) => {
  res.render('admin/testimonial-form', { title: 'New testimonial', t: { audience: 'driver', media_type: 'none', rating: 5 } });
});

router.get('/testimonials/:id/edit', (req, res, next) => {
  const t = db.prepare('SELECT * FROM testimonials WHERE id = ?').get(req.params.id);
  if (!t) return next();
  res.render('admin/testimonial-form', { title: 'Edit testimonial', t });
});

router.post('/testimonials', tUpload, csrf, (req, res) => {
  const t = testimonialFromBody(req.body, req.files);
  db.prepare(`INSERT INTO testimonials (${T_COLS.join(',')}) VALUES (${T_COLS.map((c) => ':' + c).join(',')})`).run(t);
  flash(req, 'Testimonial added.');
  res.redirect('/admin/testimonials');
});

router.post('/testimonials/:id', tUpload, csrf, (req, res, next) => {
  const existing = db.prepare('SELECT * FROM testimonials WHERE id = ?').get(req.params.id);
  if (!existing) return next();
  const t = testimonialFromBody(req.body, req.files, existing);
  db.prepare(`UPDATE testimonials SET ${T_COLS.map((c) => `${c} = :${c}`).join(', ')} WHERE id = :id`).run({ ...t, id: existing.id });
  flash(req, 'Testimonial saved.');
  res.redirect('/admin/testimonials');
});

router.post('/testimonials/:id/delete', (req, res) => {
  db.prepare('DELETE FROM testimonials WHERE id = ?').run(req.params.id);
  flash(req, 'Testimonial deleted.');
  res.redirect('/admin/testimonials');
});

module.exports = router;
