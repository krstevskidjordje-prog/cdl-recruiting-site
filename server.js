try { process.loadEnvFile(); } catch { /* no .env file: use real env vars */ }

const path = require('node:path');
const crypto = require('node:crypto');
const express = require('express');
const helmet = require('helmet');
const cookieSession = require('cookie-session');

const config = require('./config');
const helpers = require('./lib/helpers');
const constants = require('./lib/constants');

const env = process.env;
const isProd = env.NODE_ENV === 'production';

if (!env.SESSION_SECRET && isProd) {
  console.error('SESSION_SECRET must be set in production.');
  process.exit(1);
}

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
if (env.TRUST_PROXY) app.set('trust proxy', Number(env.TRUST_PROXY) || 1);
app.disable('x-powered-by');

// CSP is off so ad pixels (Meta, Reddit, Google) can load their own scripts.
app.use(helmet({ contentSecurityPolicy: false, crossOriginEmbedderPolicy: false }));
app.use(express.static(path.join(__dirname, 'public'), { maxAge: isProd ? '7d' : 0 }));
app.use(express.urlencoded({ extended: false, limit: '300kb' }));
app.use(
  cookieSession({
    name: 'sid',
    keys: [env.SESSION_SECRET || 'dev-only-secret-change-me'],
    httpOnly: true,
    sameSite: 'lax',
    secure: env.COOKIE_SECURE === 'true',
    maxAge: 8 * 60 * 60 * 1000,
  })
);

// Values every template can use.
app.use((req, res, next) => {
  if (!req.session.csrf) req.session.csrf = crypto.randomBytes(18).toString('hex');
  // ?palette=blue lets you compare drafts; the choice sticks for your browser session.
  if (config.palettes.includes(req.query.palette)) req.session.palette = req.query.palette;
  const palette = config.palettes.includes(req.session.palette) ? req.session.palette : config.palette;
  Object.assign(res.locals, helpers, constants, {
    config,
    palette,
    path: req.path,
    canonical: config.siteUrl + req.path,
    csrf: req.session.csrf,
    isAdmin: !!req.session.admin,
    year: new Date().getFullYear(),
    title: '',
    description: '',
    jsonLd: null,
    ogImage: config.siteUrl + '/img/og-default.png',
  });
  next();
});

app.use('/admin', require('./routes/admin'));
app.use('/', require('./routes/public'));

app.use((req, res) => {
  res.status(404).render('404', { title: 'Page not found' });
});

app.use((err, req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).render('404', {
    title: 'Something went wrong',
    errorMessage: isProd ? 'Please try again in a moment.' : err.message,
  });
});

const port = Number(env.PORT || 3000);
app.listen(port, () => console.log(`${config.siteName} running on http://localhost:${port}`));
