import { Router } from 'express';
import { z } from 'zod';
import argon2 from 'argon2';
import { createUser, findUserByEmail } from '../services/userService.js';
import { setAuthCookie, signToken } from '../middleware/auth.js';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().min(1).optional()
});

export const auth = Router();

auth.post('/auth/register', async (req, res) => {
  const parse = schema.safeParse(req.body);
  if (!parse.success) return res.status(400).json({ error: parse.error.flatten() });
  const { email, password, name } = parse.data;
  const existing = await findUserByEmail(email);
  if (existing) return res.status(409).json({ error: 'Email already registered' });
  const hash = await argon2.hash(password);
  const user = await createUser({ email, password_hash: hash, name: name || null });
  const token = signToken({ id: user.id, email: user.email });
  setAuthCookie(res, token);
  res.json({ user });
});

auth.post('/auth/login', async (req, res) => {
  const { email, password } = req.body || {};
  const user = await findUserByEmail(email || '');
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  const ok = await argon2.verify(user.password_hash, password || '');
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
  const token = signToken({ id: user.id, email: user.email });
  setAuthCookie(res, token);
  res.json({ user: { id: user.id, email: user.email, name: user.name } });
});

auth.post('/auth/logout', (req, res) => {
  res.clearCookie('session', { path: '/' });
  res.json({ ok: true });
});
