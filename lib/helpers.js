const { marked } = require('marked');
const fs = require('fs');
const path = require('path');

marked.setOptions({ gfm: true, breaks: false });

const slugify = (s) =>
  String(s || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);

const money = (n, digits = 2) =>
  n >= 100
    ? '$' + Math.round(n).toLocaleString('en-US')
    : '$' + Number(n).toFixed(digits);

// "$0.68–$0.74" + "per mile", or "68–72%" + "of linehaul"
function formatPay(job) {
  const { pay_min: min, pay_max: max, pay_unit: unit } = job;
  if (min == null && max == null) return { amount: 'Competitive', unit: '' };
  const range = (fmt) => (max && max !== min ? `${fmt(min)}–${fmt(max)}` : fmt(min ?? max));
  switch (unit) {
    case 'percent':
      return { amount: range((n) => `${Math.round(n)}%`), unit: 'of linehaul' };
    case 'week':
      return { amount: range((n) => money(n)), unit: 'per week' };
    case 'year':
      return { amount: range((n) => money(n)), unit: 'per year' };
    default:
      return { amount: range((n) => money(n)), unit: 'per mile' };
  }
}

const lines = (s) => String(s || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

const md = (s) => marked.parse(String(s || ''));

const formatDate = (s) => {
  if (!s) return '';
  const d = new Date(String(s).length <= 10 ? s + 'T12:00:00' : s.replace(' ', 'T') + 'Z');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

// "Posted today", "Posted 3 days ago", "Posted 2 weeks ago"
const ago = (s) => {
  if (!s) return '';
  const days = Math.floor((Date.now() - new Date(String(s).replace(' ', 'T') + 'Z').getTime()) / 864e5);
  if (days <= 0) return 'Posted today';
  if (days === 1) return 'Posted yesterday';
  if (days < 14) return `Posted ${days} days ago`;
  if (days < 60) return `Posted ${Math.floor(days / 7)} weeks ago`;
  return 'Posted ' + formatDate(s);
};

const readingTime = (s) => Math.max(1, Math.round(String(s || '').split(/\s+/).length / 220));

// Inline SVG icon from the sprite in views/partials/icons.ejs
const icon = (name, cls = '') =>
  `<svg class="icon ${cls}" aria-hidden="true" focusable="false"><use href="#i-${name}"></use></svg>`;

// YouTube link -> embed URL; returns '' for anything else.
function youtubeEmbed(url) {
  const m = String(url || '').match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([\w-]{11})/);
  return m ? `https://www.youtube-nocookie.com/embed/${m[1]}` : '';
}

const csvCell = (v) => {
  const s = v == null ? '' : String(v);
  const safe = /^[=+\-@\t\r]/.test(s) ? "'" + s : s; // block spreadsheet formula injection
  return /[",\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
};

// Photo slots: drop a file named <slot>.jpg / .webp / .png into public/img/photos and it replaces the placeholder.
const PHOTO_DIR = path.join(__dirname, '..', 'public', 'img', 'photos');
const photoFile = (slot) => {
  for (const ext of ['webp', 'jpg', 'jpeg', 'png']) {
    if (fs.existsSync(path.join(PHOTO_DIR, `${slot}.${ext}`))) return `/img/photos/${slot}.${ext}`;
  }
  return null;
};

module.exports = { photoFile, slugify, formatPay, lines, md, formatDate, ago, readingTime, icon, youtubeEmbed, csvCell };
