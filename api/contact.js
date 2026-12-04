// Vercel serverless function: POST /api/contact
import { handleContact } from '../server/lib/contact.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }
  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = null; }
  }
  const { status, body: out } = await handleContact(body);
  return res.status(status).json(out);
}
