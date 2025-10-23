import jwt from 'jsonwebtoken';
import { env } from '../env.js';

export const signToken = (payload) =>
  jwt.sign(payload, env.jwtSecret, { expiresIn: env.jwtExpiresIn });

export const setAuthCookie = (res, token) => {
  res.cookie('session', token, {
    httpOnly: true,
    secure: env.cookieSecure,
    sameSite: 'lax',
    domain: env.cookieDomain,
    path: '/',
  });
};

export const getUserFromReq = (req) => {
  const raw = req.cookies?.session;
  if (!raw) return null;
  try { return jwt.verify(raw, env.jwtSecret); } catch { return null; }
};
