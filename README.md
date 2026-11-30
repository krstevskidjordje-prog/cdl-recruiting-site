# CDL-A Driver Recruiting Site

The site is server-rendered with **Node.js + Express + EJS**, uses **plain CSS and JavaScript** (no front-end framework), and stores data in **SQLite** through Node's built-in `node:sqlite`, so there is no native module to compile.

## Pages

| URL | Purpose |
| --- | --- |
| `/apply` | **Ads landing page.** Driver-only, no main nav, two-step application form, sticky mobile CTA. Point Meta, Reddit and Google ads here. |
| `/` | Home page: hero, driver/carrier split, stats, how it works, featured jobs, CPM vs. lease purchase, SAP section, testimonials, carrier teaser, blog. |
| `/about` | Story, values, team (placeholders). |
| `/jobs`, `/jobs/:slug` | Job board with filters (job type, route, equipment, state, SAP-friendly, search), plus a detail page with its own apply form and Google for Jobs structured data. |
| `/blog`, `/blog/:slug` | SEO blog with categories, per-post SEO title/description, and article structured data. |
| `/testimonials` | Photo and video testimonials, filterable by driver or carrier. |
| `/companies` | "Hire drivers" page with a simple carrier contact form. |
| `/privacy`, `/terms` | **Templates.** Have an attorney review them before launch. |
| `/thank-you` | Fires the `Lead` conversion for Meta, Reddit and Google. |
| `/admin` | Password-protected admin panel. |

`/sitemap.xml` and `/robots.txt` are generated automatically.

## Driver application

The form has two steps:

- **Step 1:** job type (Company CPM / Lease purchase / Both), CDL-A experience, state, and SAP status (Never / Completed / Currently in SAP).
- **Step 2:** name, phone, email, best way to reach them, and the TCPA call/text consent checkbox. Consent is required if the driver chooses "Text message".

Each application is **saved to the database and emailed** to `NOTIFY_EMAIL`. Ad attribution (UTM tags, plus `fbclid`, `gclid` and `rdt_cid`), the landing page and the referrer are stored with each application. You can view, filter, add notes to and export (CSV) applications in the admin panel.

Tip: tag every ad link, e.g. `/apply?utm_source=facebook&utm_medium=paid&utm_campaign=regional_dryvan`.

## Admin panel (`/admin`)

- **Applications:** filter by status, SAP status and job type; add notes; export CSV.
- **Carrier inquiries:** leads from the "Hire drivers" form.
- **Jobs:** add, edit, hide or publish, feature on the home page, mark SAP-friendly.
- **Blog posts:** Markdown editor, cover image upload, SEO fields, drafts.
- **Testimonials:** upload a photo or video (MP4), or paste a YouTube link; feature on the home and landing pages.

## Run locally

```bash
npm install
cp .env.example .env    # then set ADMIN_PASSWORD and SESSION_SECRET at minimum
npm run dev             # http://localhost:3000
```

Requires Node.js 22.13 or newer.

On first start, the database is created in `./data/site.db` and seeded with **sample jobs, blog posts and testimonials**. Replace them from the admin panel.

## Deploy on your server

1. Install Node.js 22 LTS. Copy the project and run `npm ci --omit=dev`.
2. Create `.env` from `.env.example`. Set `NODE_ENV=production`, a long random `SESSION_SECRET`, `ADMIN_PASSWORD`, `SITE_URL`, and SMTP settings.
3. Run it with a process manager, e.g. `pm2 start npm --name site -- start` or a systemd unit.
4. Put Nginx or Caddy in front for HTTPS, then set `COOKIE_SECURE=true` and `TRUST_PROXY=1`.
5. **Back up `data/` and `public/uploads/`.** They hold every application, job, post and uploaded video.

## Before launch: placeholders to replace

- [ ] Brand name, logo, phone, emails, social links: `.env` (`SITE_NAME`, `PHONE`, ...)
- [ ] Stats (1,200+ placed, etc.): `config.js`, under `stats`. **These are invented; use your real numbers.**
- [ ] Office hours in the footer: `views/partials/footer.ejs`
- [ ] Photos and videos: every grey "road" box marked *placeholder*. Search the views for `partials/ph`.
- [ ] About page story and team: `views/about.ejs`
- [ ] Sample jobs, posts and testimonials: delete or edit them in `/admin`
- [ ] Privacy Policy and Terms (attorney review), including the TCPA consent wording in `routes/public.js`
- [ ] Pixel IDs: `META_PIXEL_ID`, `REDDIT_PIXEL_ID`, `GOOGLE_TAG_ID`, `GOOGLE_ADS_SEND_TO`
- [ ] Social share image: add `public/img/og-default.png` (1200×630)

## Color palettes

Palettes are swappable themes defined in `public/css/styles.css`:

| Name | Colors | How to view |
| --- | --- | --- |
| `navy-orange` (default, palette 1) | #17365D navy · #F28C28 orange · #FFFFFF · #E9EEF2 · #263238 text | `/` |
| `blue` (first draft) | #1D5EE8 blue on warm off-white | `/?palette=blue` |

Add `?palette=NAME` to any URL to preview a palette; it sticks for that browser session. Set the live palette with `PALETTE=` in `.env`. To add a palette, copy the `:root[data-palette="navy-orange"]` blocks (light and both dark blocks), rename them, and add the name to `palettes` in `config.js`.

Accessibility note: white text on #F28C28 fails contrast, so orange buttons use navy text, and orange-colored text uses a darker orange (#B85A0A).

## Design system

All colors live as CSS variables at the top of `public/css/styles.css`. The brand blue is `--accent`. Light mode uses a warm off-white (`--bg`), and dark mode is a deep navy. Visitors get their device's theme by default, and the toggle remembers their choice.

Decorative elements break up the off-white: a dot grid, dashed lane lines, a dashed route curve, blue diagonal stripes, and navy "highway" bands.

Fonts are Barlow (headings) and Inter (body), loaded from Google Fonts.
