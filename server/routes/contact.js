import { Router } from 'express';
import express from 'express';
import rateLimit from '../middleware/rateLimit.js';
import { handleContact } from '../lib/contact.js';

const router = Router();
router.post('/contact', express.json({ limit: '20kb' }), rateLimit(), async (req, res) => {
  const { status, body } = await handleContact(req.body);
  res.status(status).json(body);
});
export default router;
