const nodemailer = require('nodemailer');
const config = require('../config');

const env = process.env;
let transport = null;

if (env.SMTP_HOST) {
  transport = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: Number(env.SMTP_PORT || 587),
    secure: env.SMTP_SECURE === 'true',
    auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: env.SMTP_PASS } : undefined,
  });
}

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// rows: [[label, value], ...]
async function notify(subject, rows, replyTo) {
  const text = rows.map(([k, v]) => `${k}: ${v ?? ''}`).join('\n');
  const html =
    `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">` +
    rows.map(([k, v]) => `<tr><td style="color:#555;border-bottom:1px solid #eee"><b>${esc(k)}</b></td><td style="border-bottom:1px solid #eee">${esc(v)}</td></tr>`).join('') +
    `</table>`;

  if (!transport || !config.notifyEmail) {
    console.log(`[mail disabled] ${subject}\n${text}\n`);
    return;
  }
  try {
    await transport.sendMail({
      from: env.MAIL_FROM || `"${config.siteName}" <no-reply@localhost>`,
      to: config.notifyEmail,
      replyTo,
      subject,
      text,
      html,
    });
  } catch (err) {
    // The submission is already saved in the database; don't fail the request.
    console.error('[mail error]', err.message);
  }
}

module.exports = { notify };
