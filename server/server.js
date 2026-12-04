// Express server: /api/contact in development (Vite proxies /api here) and
// a full static host for the production build (`npm run build && npm start`).
import 'dotenv/config';
import express from 'express';
import compression from 'compression';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import contactRouter from './routes/contact.js';
import { smtpConfigured } from './lib/contact.js';
import { legacyRedirects } from '../src/data/navigation.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, '../dist');
const PORT = Number(process.env.PORT || 3001);

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(compression());
app.use((req, res, next) => {
  res.set({
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'X-Frame-Options': 'SAMEORIGIN',
  });
  next();
});

// Old URLs from the original site (same list as vercel.json).
for (const { from, to } of legacyRedirects) app.get(from, (req, res) => res.redirect(301, to));

app.use('/api', contactRouter);
app.use('/api', (req, res) => res.status(404).json({ ok: false, error: 'Not found' }));

if (fs.existsSync(DIST)) {
  app.use('/assets', express.static(path.join(DIST, 'assets'), { immutable: true, maxAge: '1y' }));
  app.use('/images', express.static(path.join(DIST, 'images'), { maxAge: '30d' }));
  app.use(express.static(DIST, { index: false, redirect: false, maxAge: '1h' }));
  // Clean URLs: /about -> dist/about/index.html (no trailing-slash redirect).
  app.get(/.*/, (req, res, next) => {
    const file = path.join(DIST, path.normalize(req.path), 'index.html');
    // Reject path traversal; only serve files that exist inside dist/.
    if (!file.startsWith(DIST + path.sep) || !fs.existsSync(file)) return next();
    res.set('Cache-Control', 'no-cache');
    return res.sendFile(file);
  });
  // Unknown paths: serve the SPA 404 page with a real 404 status.
  app.use((req, res) => res.status(404).sendFile(path.join(DIST, '404.html')));
}

app.use((err, req, res, _next) => {
  console.error('[server]', err);
  res.status(err.status || 500).json({ ok: false, error: 'Server error' });
});

app.listen(PORT, () => {
  console.log(`API/server listening on http://localhost:${PORT}`);
  if (!smtpConfigured()) console.warn('SMTP not configured: contact form submissions will return an error. See .env.example');
});
