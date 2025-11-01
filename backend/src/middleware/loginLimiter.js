// src/middleware/loginLimiter.js
const attempts = new Map(); // { ipOrUser: { count, until } }
export function loginLimiter(req, res, next) {
  const key = req.body?.email || req.ip;
  const now = Date.now();
  const entry = attempts.get(key) || { count: 0, until: 0 };
  if (now < entry.until) return res.status(429).json({ error: 'Too many attempts. Try later.' });
  entry.count++;
  if (entry.count > 7) { entry.until = now + 15*60*1000; entry.count = 0; }
  attempts.set(key, entry);
  next();
}
