import { Router } from 'express';
import { requireAuth } from '../middleware/requireAuth.js';
export const user = Router();
user.get('/me', requireAuth, (req, res) => res.json({ user: req.user }));
