const express = require('express');
const rateLimit = require('express-rate-limit');
const db = require('../lib/db');
const config = require('../config');
const C = require('../lib/constants');
const { notify } = require('../lib/mailer');
const FAQS = require('../lib/faqs');

// State slug helpers for /cdl-jobs/<state> pages
const stateSlug = (name) => name.toLowerCase().replace(/[^a-z]+/g, '-');
const STATE_BY_SLUG = Object.fromEntries(C.STATES.map(([code, name]) => [stateSlug(name), { code, name, slug: stateSlug(name) }]));
const STATE_BY_CODE = Object.fromEntries(C.STATES.map(([code, name]) => [code, { code, name, slug: stateSlug(name) }]));
// States that at least one active job names explicitly (nationwide jobs show on every state page,
// but a state only gets its own page when it has a job of its own, so pages are never empty copies).
const statesWithJobs = () => {
  const set = new Set();
  db.prepare("SELECT hiring_states FROM jobs WHERE active = 1 AND hiring_states != 'ALL'").all()
    .forEach((r) => r.hiring_states.split(',').forEach((s) => s && set.add(s)));
  return [...set].map((c) => STATE_BY_CODE[c]).filter(Boolean).sort((a, b) => a.name.localeCompare(b.name));
};
const jobsInState = (code) => db.prepare(`SELECT * FROM jobs WHERE active = 1 AND (hiring_states = 'ALL' OR (',' || hiring_states || ',') LIKE ?)
  ORDER BY (hiring_states = 'ALL') ASC, featured DESC, created_at DESC`).all(`%,${code},%`);
const orgJsonLd = () => ({
  '@context': 'https://schema.org', '@type': 'EmploymentAgency',
  name: config.siteName, url: config.siteUrl, telephone: config.phone, email: config.email,
  logo: config.siteUrl + '/img/favicon.svg', image: config.siteUrl + '/img/og-default.png',
  areaServed: { '@type': 'Country', name: 'United States' },
  sameAs: Object.values(config.socials),
});
const { formatPay, lines, md } = require('../lib/helpers');

const router = express.Router();

// Result of a job-alert signup, shown next to the signup form
router.use((req, res, next) => {
  res.locals.alertStatus = ['ok', 'invalid', 'consent'].includes(req.query.alert) ? req.query.alert : '';
  next();
});

const formLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: 'Too many submissions from this device. Please call us instead.',
});

const TCPA_TEXT = () =>
  `By checking this box, I agree to receive calls and text messages, including by automated means, from ${config.siteName} at the number I provided about job opportunities. Consent is not a condition of applying. Message and data rates may apply; message frequency varies. Reply STOP to opt out or HELP for help.`;

const featuredTestimonials = (n = 3) =>
  db.prepare('SELECT * FROM testimonials WHERE featured = 1 ORDER BY sort_order, id LIMIT ?').all(n);

// ---------- Home ----------
router.get('/', (req, res) => {
  const jobs = db.prepare('SELECT * FROM jobs WHERE active = 1 ORDER BY featured DESC, created_at DESC LIMIT 3').all();
  const jobCount = db.prepare('SELECT COUNT(*) AS n FROM jobs WHERE active = 1').get().n;
  const equipmentCounts = Object.fromEntries(
    db.prepare('SELECT equipment, COUNT(*) AS n FROM jobs WHERE active = 1 GROUP BY equipment').all().map((r) => [r.equipment, r.n])
  );
  // Hero badges come from real active jobs, never invented averages.
  const active = db.prepare('SELECT * FROM jobs WHERE active = 1 ORDER BY featured DESC, created_at DESC').all();
  const homeJob = active.find((j) => /home (weekly|daily|weekends)/i.test(j.home_time)) || active[0];
  const sapCount = active.filter((j) => j.sap_friendly).length;
  const heroChips = [
    { icon: 'truck', big: active.length + ' open ' + (active.length === 1 ? 'position' : 'positions'), small: 'Company & lease purchase' },
    homeJob && { icon: 'home', big: homeJob.home_time, small: homeJob.route_type + ' ' + homeJob.equipment.toLowerCase() + ' · ' + homeJob.hiring_states.split(',').slice(0, 3).join(', ').replace('ALL', 'Nationwide') },
    sapCount && { icon: 'refresh', big: sapCount + ' SAP-friendly ' + (sapCount === 1 ? 'job' : 'jobs'), small: 'Carriers that say yes' },
  ].filter(Boolean);
  res.render('home', {
    title: `${config.siteName} | CDL-A Driver Recruiting for Drivers & Carriers`,
    description: 'Free CDL-A job matching for truck drivers and pre-screened drivers for carriers. Company (CPM) and lease-purchase jobs nationwide, including SAP-friendly carriers.',
    jobs, jobCount, equipmentCounts, heroChips, faqs: FAQS, testimonials: featuredTestimonials(3),
    jsonLd: [
      orgJsonLd(),
      {
        '@context': 'https://schema.org', '@type': 'FAQPage',
        mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  });
});

// ---------- Ads landing page + driver application ----------
function renderApply(res, { values = {}, errors = {}, status = 200 } = {}) {
  const job = values.job_id ? db.prepare('SELECT * FROM jobs WHERE id = ? AND active = 1').get(values.job_id) : null;
  res.status(status).render('apply', {
    title: 'Apply Now: CDL-A Driver Jobs | ' + config.siteName,
    description: 'CDL-A drivers: tell us what you want and get matched with company and lease-purchase jobs. Free for drivers. Takes about 60 seconds.',
    values, errors, job, tcpaText: TCPA_TEXT(), testimonials: featuredTestimonials(3), faqs: FAQS,
    hiring: db.prepare('SELECT * FROM jobs WHERE active = 1 ORDER BY featured DESC, created_at DESC LIMIT 3').all(),
  });
}

router.get('/apply', (req, res) => {
  const values = {};
  if (['cpm', 'ltp', 'both'].includes(req.query.type)) values.job_pref = req.query.type;
  if (req.query.job && /^\d+$/.test(req.query.job)) values.job_id = req.query.job;
  if (STATE_BY_CODE[String(req.query.state || '').toUpperCase()]) values.state = String(req.query.state).toUpperCase();
  renderApply(res, { values });
});

const keys = (list) => list.map(([k]) => k);
const clean = (v, max = 200) => String(v ?? '').trim().slice(0, max);

// "3,7,12" -> "3,7,12" (positive ints, unique, max 12). Used for jobs a driver saved or viewed.
const idList = (s) => [...new Set(String(s || '').split(',').map((x) => parseInt(x, 10)).filter((n) => n > 0))].slice(0, 12).join(',');
const jobTitles = (ids) => (ids ? db.prepare(`SELECT id, title FROM jobs WHERE id IN (${ids})`).all() : []);

function validateApplication(body) {
  const v = {
    first_name: clean(body.first_name, 60),
    last_name: clean(body.last_name, 60),
    phone: clean(body.phone, 30),
    email: clean(body.email, 120).toLowerCase(),
    contact_method: clean(body.contact_method, 10),
    state: clean(body.state, 2).toUpperCase(),
    experience: clean(body.experience, 10),
    sap_status: clean(body.sap_status, 12),
    job_pref: clean(body.job_pref, 6),
    job_id: /^\d+$/.test(body.job_id || '') ? Number(body.job_id) : null,
    tcpa_consent: body.tcpa_consent === 'yes' ? 1 : 0,
    jobs_interested: idList(body.jobs_interested),
    jobs_viewed: idList(body.jobs_viewed),
  };
  for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'landing_path', 'referrer', 'applied_from']) {
    v[k] = clean(body[k], 300);
  }
  const e = {};
  if (!v.first_name) e.first_name = 'Enter your first name.';
  if (!v.last_name) e.last_name = 'Enter your last name.';
  const digits = v.phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 11) e.phone = 'Enter a 10-digit phone number.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) e.email = 'Enter a valid email address.';
  if (!keys(C.CONTACT_METHODS).includes(v.contact_method)) e.contact_method = 'Choose how we should contact you.';
  if (!C.STATES.some(([k]) => k === v.state)) e.state = 'Choose your state.';
  if (!keys(C.EXPERIENCE).includes(v.experience)) e.experience = 'Choose your experience.';
  if (!keys(C.SAP_STATUS).includes(v.sap_status)) e.sap_status = 'Choose your SAP status.';
  if (!keys(C.JOB_PREF).includes(v.job_pref)) e.job_pref = 'Choose a job type.';
  if (v.contact_method === 'text' && !v.tcpa_consent) e.tcpa_consent = 'To contact you by text, please check the consent box.';
  return { v, e };
}

router.post('/apply', formLimiter, async (req, res) => {
  if (req.body.website) return res.redirect(303, '/thank-you'); // honeypot
  const { v, e } = validateApplication(req.body);
  if (Object.keys(e).length) return renderApply(res, { values: v, errors: e, status: 422 });

  const info = db.prepare(`INSERT INTO applications
    (first_name,last_name,phone,email,contact_method,state,experience,sap_status,job_pref,job_id,tcpa_consent,consent_text,
     jobs_interested,jobs_viewed,applied_from,utm_source,utm_medium,utm_campaign,utm_content,utm_term,landing_path,referrer,ip,user_agent)
    VALUES (:first_name,:last_name,:phone,:email,:contact_method,:state,:experience,:sap_status,:job_pref,:job_id,:tcpa_consent,:consent_text,
     :jobs_interested,:jobs_viewed,:applied_from,:utm_source,:utm_medium,:utm_campaign,:utm_content,:utm_term,:landing_path,:referrer,:ip,:user_agent)`).run({
    ...v,
    consent_text: v.tcpa_consent ? TCPA_TEXT() : null,
    ip: req.ip,
    user_agent: clean(req.get('user-agent'), 300),
  });

  const job = v.job_id ? db.prepare('SELECT title FROM jobs WHERE id = ?').get(v.job_id) : null;
  notify(`New driver application: ${v.first_name} ${v.last_name} (${v.state})`, [
    ['Name', `${v.first_name} ${v.last_name}`],
    ['Phone', v.phone],
    ['Email', v.email],
    ['Preferred contact', C.label(C.CONTACT_METHODS, v.contact_method)],
    ['State', v.state],
    ['Experience', C.label(C.EXPERIENCE, v.experience)],
    ['SAP status', C.label(C.SAP_STATUS, v.sap_status)],
    ['Job type', C.label(C.JOB_PREF, v.job_pref)],
    ['Applied from job page', job ? job.title : 'General application'],
    ['Interested in', jobTitles(v.jobs_interested).map((j) => j.title).join('; ') || 'None saved'],
    ['Applied from', v.applied_from || '/apply (direct)'],
    ['Also viewed', jobTitles(v.jobs_viewed).map((j) => j.title).join('; ') || 'None'],
    ['Text/call consent', v.tcpa_consent ? 'Yes' : 'No'],
    ['Source', [v.utm_source, v.utm_medium, v.utm_campaign].filter(Boolean).join(' / ') || 'Direct'],
    ['Admin link', `${config.siteUrl}/admin/applications/${info.lastInsertRowid}`],
  ], v.email);

  res.redirect(303, '/thank-you');
});

router.get('/thank-you', (req, res) => {
  res.render('thank-you', { title: "Thanks, you're in | " + config.siteName, isCompany: req.query.from === 'company' });
});

// ---------- About ----------
router.get('/about', (req, res) => {
  res.render('about', {
    title: 'About Us | ' + config.siteName,
    description: `${config.siteName} is a CDL-A driver recruiting team that matches drivers with carriers that keep their promises. Free for drivers, nationwide.`,
  });
});

// ---------- Job board ----------
router.get('/jobs', (req, res) => {
  const f = {
    type: ['cpm', 'ltp'].includes(req.query.type) ? req.query.type : '',
    route: C.ROUTE_TYPES.includes(req.query.route) ? req.query.route : '',
    equipment: C.EQUIPMENT.includes(req.query.equipment) ? req.query.equipment : '',
    state: C.STATES.some(([k]) => k === req.query.state) ? req.query.state : '',
    sap: req.query.sap === '1' ? '1' : '',
    q: String(req.query.q || '').trim().slice(0, 80),
  };
  const where = ['active = 1'];
  const params = {};
  if (f.type) { where.push('job_type = :type'); params.type = f.type; }
  if (f.route) { where.push('route_type = :route'); params.route = f.route; }
  if (f.equipment) { where.push('equipment = :equipment'); params.equipment = f.equipment; }
  if (f.state) { where.push(`(hiring_states = 'ALL' OR (',' || hiring_states || ',') LIKE :statelike)`); params.statelike = `%,${f.state},%`; }
  if (f.sap) where.push('sap_friendly = 1');
  if (f.q) { where.push('(title LIKE :q OR hiring_area LIKE :q OR equipment LIKE :q OR highlights LIKE :q)'); params.q = `%${f.q}%`; }

  const jobs = db.prepare(`SELECT * FROM jobs WHERE ${where.join(' AND ')} ORDER BY featured DESC, created_at DESC`).all(params);
  const anyFilter = Object.values(f).some(Boolean);
  res.render('jobs', {
    title: 'CDL-A Truck Driving Jobs: Company & Lease Purchase | ' + config.siteName,
    description: 'Browse CDL-A truck driving jobs nationwide: OTR, regional, dedicated and local. Company CPM and lease-purchase roles, including SAP-friendly carriers.',
    jobs, f, anyFilter, stateLinks: statesWithJobs(),
  });
});

router.get('/jobs/:slug', (req, res, next) => {
  const job = db.prepare('SELECT * FROM jobs WHERE slug = ? AND active = 1').get(req.params.slug);
  if (!job) return next();
  const related = db.prepare('SELECT * FROM jobs WHERE active = 1 AND id != ? ORDER BY (job_type = ?) DESC, featured DESC LIMIT 3').all(job.id, job.job_type);

  const states = job.hiring_states === 'ALL' ? [] : job.hiring_states.split(',');
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'JobPosting',
    title: job.title,
    description: md(job.description + '\n\n' + lines(job.highlights).map((l) => '- ' + l).join('\n')),
    datePosted: job.created_at.slice(0, 10),
    validThrough: new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10),
    employmentType: job.job_type === 'ltp' ? 'CONTRACTOR' : 'FULL_TIME',
    hiringOrganization: { '@type': 'Organization', name: config.siteName, sameAs: config.siteUrl },
    ...(states.length
      ? { jobLocation: states.map((s) => ({ '@type': 'Place', address: { '@type': 'PostalAddress', addressRegion: s, addressCountry: 'US' } })) }
      : { jobLocationType: 'TELECOMMUTE', applicantLocationRequirements: { '@type': 'Country', name: 'USA' } }),
  };
  if (['week', 'year'].includes(job.pay_unit) && job.pay_min) {
    jsonLd.baseSalary = {
      '@type': 'MonetaryAmount', currency: 'USD',
      value: { '@type': 'QuantitativeValue', minValue: job.pay_min, maxValue: job.pay_max || job.pay_min, unitText: job.pay_unit.toUpperCase() },
    };
  }

  res.render('job', {
    title: `${job.title}, ${job.hiring_area} | ${config.siteName}`,
    description: `${job.title}: ${formatPay(job).amount} ${formatPay(job).unit}, ${job.home_time.toLowerCase()}, ${job.route_type} ${job.equipment}. ${job.hiring_area === 'Nationwide' ? 'Hiring nationwide' : 'Hiring in ' + job.hiring_area}. Apply in 60 seconds.`,
    job, related, jsonLd, values: { job_id: job.id }, errors: {}, tcpaText: TCPA_TEXT(),
  });
});

// ---------- Blog ----------
router.get('/blog', (req, res) => {
  const category = String(req.query.category || '').slice(0, 60);
  const categories = db.prepare('SELECT category, COUNT(*) AS n FROM posts WHERE published = 1 GROUP BY category ORDER BY n DESC').all();
  const posts = category
    ? db.prepare('SELECT * FROM posts WHERE published = 1 AND category = ? ORDER BY published_at DESC').all(category)
    : db.prepare('SELECT * FROM posts WHERE published = 1 ORDER BY published_at DESC').all();
  res.render('blog', {
    title: (category ? category + ' | ' : '') + 'Trucking Career Blog | ' + config.siteName,
    description: 'Weekly guides for CDL-A drivers: pay, lease purchase, SAP return-to-duty, home time and finding a better trucking job.',
    posts, categories, category,
  });
});

router.get('/blog/:slug', (req, res, next) => {
  const post = db.prepare('SELECT * FROM posts WHERE slug = ? AND published = 1').get(req.params.slug);
  if (!post) return next();
  const related = db.prepare('SELECT * FROM posts WHERE published = 1 AND id != ? ORDER BY (category = ?) DESC, published_at DESC LIMIT 2').all(post.id, post.category);
  res.render('post', {
    title: (post.meta_title || post.title) + ' | ' + config.siteName,
    description: post.meta_description || post.excerpt,
    post, related,
    jsonLd: {
      '@context': 'https://schema.org', '@type': 'BlogPosting',
      headline: post.title, description: post.meta_description || post.excerpt,
      datePublished: post.published_at, dateModified: post.updated_at,
      author: { '@type': 'Organization', name: post.author || config.siteName },
      publisher: { '@type': 'Organization', name: config.siteName },
      mainEntityOfPage: config.siteUrl + '/blog/' + post.slug,
      ...(post.cover_image ? { image: config.siteUrl + post.cover_image } : {}),
    },
  });
});

// ---------- Testimonials ----------
router.get('/testimonials', (req, res) => {
  const all = db.prepare('SELECT * FROM testimonials ORDER BY featured DESC, sort_order, id').all();
  res.render('testimonials', {
    title: 'Driver & Carrier Testimonials | ' + config.siteName,
    description: `Real stories from CDL-A drivers and carriers who work with ${config.siteName}.`,
    testimonials: all,
  });
});

// ---------- For companies ----------
function renderCompanies(res, { values = {}, errors = {}, status = 200 } = {}) {
  res.status(status).render('companies', {
    title: 'Hire CDL-A Drivers | ' + config.siteName,
    description: 'Pre-screened CDL-A company and lease-purchase drivers for carriers nationwide. Tell us how many seats you need to fill.',
    values, errors, faqs: FAQS, testimonials: db.prepare("SELECT * FROM testimonials WHERE audience = 'company' ORDER BY sort_order LIMIT 2").all(),
  });
}

router.get('/companies', (req, res) => renderCompanies(res));

router.post('/companies', formLimiter, (req, res) => {
  if (req.body.website) return res.redirect(303, '/thank-you?from=company');
  const v = {
    company: clean(req.body.company, 120),
    contact_name: clean(req.body.contact_name, 120),
    email: clean(req.body.email, 120).toLowerCase(),
    phone: clean(req.body.phone, 30),
    drivers_needed: C.DRIVERS_NEEDED.includes(req.body.drivers_needed) ? req.body.drivers_needed : '',
    service: C.SERVICES.includes(req.body.service) ? req.body.service : '',
    fleet_size: C.FLEET_SIZES.includes(req.body.fleet_size) ? req.body.fleet_size : '',
    hiring_area: clean(req.body.hiring_area, 120),
    message: clean(req.body.message, 2000),
  };
  const e = {};
  if (!v.company) e.company = 'Enter your company name.';
  if (!v.contact_name) e.contact_name = 'Enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) e.email = 'Enter a valid email address.';
  if (v.phone.replace(/\D/g, '').length < 10) e.phone = 'Enter a 10-digit phone number.';
  if (Object.keys(e).length) return renderCompanies(res, { values: v, errors: e, status: 422 });

  const info = db.prepare('INSERT INTO company_leads (company,contact_name,email,phone,drivers_needed,service,fleet_size,hiring_area,message,ip) VALUES (:company,:contact_name,:email,:phone,:drivers_needed,:service,:fleet_size,:hiring_area,:message,:ip)')
    .run({ ...v, ip: req.ip });
  notify(`New carrier inquiry: ${v.company}`, [
    ['Company', v.company], ['Contact', v.contact_name], ['Email', v.email], ['Phone', v.phone],
    ['Service needed', v.service || 'Not specified'], ['Fleet size', v.fleet_size || 'Not specified'], ['Hiring area', v.hiring_area || 'Not specified'], ['Drivers needed', v.drivers_needed || 'Not specified'], ['Message', v.message],
    ['Admin link', `${config.siteUrl}/admin/leads#lead-${info.lastInsertRowid}`],
  ], v.email);
  res.redirect(303, '/thank-you?from=company');
});

// ---------- Driver guides (SAP, lease purchase) ----------
router.get('/sap-drivers', (req, res) => {
  const jobs = db.prepare('SELECT * FROM jobs WHERE active = 1 AND sap_friendly = 1 ORDER BY featured DESC, created_at DESC').all();
  res.render('sap-drivers', {
    title: 'SAP-Friendly CDL-A Jobs & Return-to-Duty Guide | ' + config.siteName,
    description: 'Completed or finishing the DOT SAP program? See SAP-friendly CDL-A jobs and how return-to-duty works. Free help from real recruiters.',
    jobs, g: require('../lib/guides'),
    jsonLd: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: require('../lib/guides').sapFaq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  });
});

router.get('/lease-purchase', (req, res) => {
  const jobs = db.prepare("SELECT * FROM jobs WHERE active = 1 AND job_type = 'ltp' ORDER BY featured DESC, created_at DESC").all();
  res.render('lease-purchase', {
    title: 'Lease Purchase vs Company Driver: An Honest Guide | ' + config.siteName,
    description: 'How CDL-A lease-purchase programs really work, what to check before you sign, and how they compare with company (CPM) jobs. Plus current lease-purchase openings.',
    jobs, g: require('../lib/guides'),
    jsonLd: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: require('../lib/guides').ltpFaq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  });
});

// ---------- State job pages ----------
router.get('/cdl-jobs', (req, res) => {
  const states = statesWithJobs().map((s) => ({ ...s, count: jobsInState(s.code).length }));
  res.render('state-index', {
    title: 'CDL-A Truck Driving Jobs by State | ' + config.siteName,
    description: 'Find CDL-A company and lease-purchase truck driving jobs by state, plus nationwide OTR openings you can run from anywhere.',
    states, nationwide: db.prepare("SELECT COUNT(*) n FROM jobs WHERE active = 1 AND hiring_states = 'ALL'").get().n,
  });
});

router.get('/cdl-jobs/:state', (req, res, next) => {
  const st = STATE_BY_SLUG[req.params.state];
  if (!st) return next();
  const has = statesWithJobs().some((s) => s.code === st.code);
  const jobs = jobsInState(st.code);
  const local = jobs.filter((j) => j.hiring_states !== 'ALL');
  const routes = [...new Set(local.map((j) => j.route_type))];
  const equipment = [...new Set(local.map((j) => j.equipment))];
  res.render('state-jobs', {
    title: `CDL-A Truck Driving Jobs in ${st.name} | ${config.siteName}`,
    description: `${local.length ? local.length + ' CDL-A job' + (local.length === 1 ? '' : 's') + ' hiring in ' + st.name : 'CDL-A jobs open to ' + st.name + ' drivers'}${jobs.length > local.length ? ', plus nationwide OTR openings' : ''}. Company and lease-purchase roles with pay and home time listed. Apply in 60 seconds.`,
    noindex: !has, st, jobs, local, routes, equipment, otherStates: statesWithJobs().filter((s) => s.code !== st.code),
    jsonLd: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Jobs', item: config.siteUrl + '/jobs' },
      { '@type': 'ListItem', position: 2, name: 'By state', item: config.siteUrl + '/cdl-jobs' },
      { '@type': 'ListItem', position: 3, name: st.name, item: config.siteUrl + '/cdl-jobs/' + st.slug },
    ] },
  });
});

// ---------- Job alerts ----------
router.post('/job-alerts', formLimiter, (req, res) => {
  const back = /^\/[\w\-/]*$/.test(req.body.back || '') ? req.body.back : '/jobs';
  if (req.body.website) return res.redirect(303, back + '?alert=ok#job-alert');
  const contact = clean(req.body.contact, 120);
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contact);
  const isPhone = contact.replace(/\D/g, '').length >= 10;
  if (!isEmail && !isPhone) return res.redirect(303, back + '?alert=invalid#job-alert');
  const v = {
    contact, channel: isEmail ? 'email' : 'text',
    job_pref: ['cpm', 'ltp', 'both'].includes(req.body.job_pref) ? req.body.job_pref : 'both',
    state: STATE_BY_CODE[String(req.body.state || '').toUpperCase()] ? String(req.body.state).toUpperCase() : '',
    consent: req.body.consent === 'yes' ? 1 : 0,
  };
  if (v.channel === 'text' && !v.consent) return res.redirect(303, back + '?alert=consent#job-alert');
  db.prepare('INSERT INTO job_alerts (contact, channel, job_pref, state, consent, ip) VALUES (:contact,:channel,:job_pref,:state,:consent,:ip)').run({ ...v, ip: req.ip });
  notify('New job alert signup', [['Contact', v.contact], ['Channel', v.channel], ['Job type', C.label(C.JOB_PREF, v.job_pref)], ['State', v.state || 'Any']]);
  res.redirect(303, back + '?alert=ok#job-alert');
});

// ---------- Legal ----------
router.get('/privacy', (req, res) => res.render('legal', { title: 'Privacy Policy | ' + config.siteName, doc: 'privacy', tcpaText: TCPA_TEXT() }));
router.get('/terms', (req, res) => res.render('legal', { title: 'Terms of Use | ' + config.siteName, doc: 'terms', tcpaText: TCPA_TEXT() }));

// ---------- SEO ----------
router.get('/robots.txt', (req, res) => {
  res.type('text/plain').send(`User-agent: *\nDisallow: /admin\nDisallow: /thank-you\nSitemap: ${config.siteUrl}/sitemap.xml\n`);
});

router.get('/sitemap.xml', (req, res) => {
  const u = (loc, lastmod) => `<url><loc>${config.siteUrl}${loc}</loc>${lastmod ? `<lastmod>${String(lastmod).slice(0, 10)}</lastmod>` : ''}</url>`;
  const pages = ['/', '/apply', '/about', '/jobs', '/cdl-jobs', '/sap-drivers', '/lease-purchase', '/blog', '/testimonials', '/companies', '/privacy', '/terms'].map((p) => u(p));
  const states = statesWithJobs().map((s) => u('/cdl-jobs/' + s.slug));
  const jobs = db.prepare('SELECT slug, updated_at FROM jobs WHERE active = 1').all().map((j) => u('/jobs/' + j.slug, j.updated_at));
  const posts = db.prepare('SELECT slug, updated_at FROM posts WHERE published = 1').all().map((p) => u('/blog/' + p.slug, p.updated_at));
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[...pages, ...states, ...jobs, ...posts].join('')}</urlset>`);
});

module.exports = router;
