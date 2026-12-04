// Contact-form handler shared by the Express server (server/server.js)
// and the Vercel serverless function (api/contact.js).
import nodemailer from 'nodemailer';
import { validateInquiry } from '../../src/utils/validateInquiry.js';
import { cityOptions, matterTypes } from '../../src/data/site.js';

const MIN_FILL_MS = 2500; // submissions faster than this are treated as bots

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
// Strip control characters (incl. CR/LF, which would allow header injection).
const clean = (s) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
const oneLine = (s) => clean(s).replace(/[\r\n]+/g, ' ');

export function smtpConfigured(env = process.env) {
  return Boolean(env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASS && env.CONTACT_TO && env.CONTACT_FROM);
}

let transporter;
function getTransporter(env) {
  if (!transporter) {
    const port = Number(env.SMTP_PORT || 587);
    transporter = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port,
      secure: env.SMTP_SECURE ? env.SMTP_SECURE === 'true' : port === 465,
      auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
    });
  }
  return transporter;
}

/**
 * @returns {Promise<{status:number, body:{ok:boolean, error?:string}}>}
 */
export async function handleContact(payload, { env = process.env, log = console } = {}) {
  if (!payload || typeof payload !== 'object') {
    return { status: 400, body: { ok: false, error: 'Invalid request.' } };
  }

  // Spam checks: honeypot field filled, or the form was submitted implausibly fast.
  // Respond with success so bots get no signal, but send nothing.
  const elapsed = Number(payload.elapsed);
  if ((typeof payload.company === 'string' && payload.company.trim()) || (Number.isFinite(elapsed) && elapsed < MIN_FILL_MS)) {
    log.warn?.('[contact] spam submission dropped');
    return { status: 200, body: { ok: true } };
  }

  const result = validateInquiry(payload, { cities: cityOptions, matters: matterTypes });
  if (!result.ok) return { status: 422, body: { ok: false, error: result.error } };

  if (!smtpConfigured(env)) {
    log.error('[contact] SMTP is not configured; see .env.example. Inquiry was NOT delivered.');
    return { status: 503, body: { ok: false, error: 'Your request could not be sent. Please call the office instead.' } };
  }

  const v = Object.fromEntries(Object.entries(result.values).map(([k, val]) => [k, k === 'message' ? clean(val) : oneLine(val)]));
  const rows = [
    ['Name', v.name],
    ['Phone', v.phone],
    ['Email', v.email],
    ['City', v.city || '—'],
    ['Type of Matter', v.matter_type || '—'],
  ];
  const text = `${rows.map(([k, val]) => `${k}: ${val}`).join('\n')}\n\nMessage:\n${v.message}\n`;
  const html = `<table cellpadding="4">${rows
    .map(([k, val]) => `<tr><td><strong>${k}</strong></td><td>${escapeHtml(val)}</td></tr>`)
    .join('')}</table><p><strong>Message</strong></p><p style="white-space:pre-wrap">${escapeHtml(v.message)}</p>`;

  try {
    await getTransporter(env).sendMail({
      from: env.CONTACT_FROM,
      to: env.CONTACT_TO,
      replyTo: `"${v.name.replace(/"/g, '')}" <${v.email}>`,
      subject: `New consultation request — ${v.matter_type || 'General'}${v.city ? ` (${v.city})` : ''}`,
      text,
      html,
    });
    return { status: 200, body: { ok: true } };
  } catch (err) {
    log.error('[contact] email delivery failed:', err?.message || err);
    return { status: 502, body: { ok: false, error: 'Your request could not be sent. Please call the office instead.' } };
  }
}
