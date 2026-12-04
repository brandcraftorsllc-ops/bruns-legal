// Small in-memory rate limiter (per IP). Suitable for a single Node process.
export default function rateLimit({ windowMs = 10 * 60 * 1000, max = 5 } = {}) {
  const hits = new Map();
  return (req, res, next) => {
    const now = Date.now();
    const key = req.ip || 'unknown';
    const entry = hits.get(key) || { count: 0, reset: now + windowMs };
    if (now > entry.reset) Object.assign(entry, { count: 0, reset: now + windowMs });
    entry.count += 1;
    hits.set(key, entry);
    if (hits.size > 5000) for (const [k, e] of hits) if (now > e.reset) hits.delete(k);
    if (entry.count > max) {
      return res.status(429).json({ ok: false, error: 'Too many requests. Please call the office instead.' });
    }
    return next();
  };
}
