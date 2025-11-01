// src/server.js
import 'dotenv/config';
import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';

import { env } from './env.js';
import { health } from './routes/health.js';
import { auth } from './routes/auth.js';
import { user } from './routes/user.js';
import { notes } from './routes/notes.js';

// Keep your existing billing routes, but split webhook handler
import { billing } from './routes/billing.js';
import { webhookRouter } from './routes/billingWebhook.js';

import { notFound, errorHandler } from './util/error.js';

const app = express();
app.set('trust proxy', 1);

// --- Stripe webhook MUST be before JSON ---
app.use('/billing/webhook', express.raw({ type: 'application/json' }), webhookRouter);

// JSON for everything else
app.use(express.json({ limit: '1mb' }));

// Security + perf
app.use(helmet());
app.use(compression());
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

// Strict CORS (supports CSV of origins)
const allowed = env.appBaseUrls;
app.use(cors({
  origin(origin, cb) {
    if (!origin) return cb(null, true);           // curl / SSR
    if (allowed.includes(origin)) return cb(null, true);
    return cb(new Error(`CORS blocked: ${origin}`));
  },
  credentials: true,
}));

// Cookies
app.use(cookieParser(env.cookieSecret));

// Rate limit sensitive surfaces
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 300, standardHeaders: true });
app.use(['/auth', '/billing'], limiter);

// Routes
app.use(health);
app.use(auth);
app.use(user);
app.use(notes);
app.use(billing);

// Root
app.get('/', (_req, res) => res.json({ name: 'PERN SaaS API', ok: true }));

// 404 + error
app.use(notFound);
app.use(errorHandler);

// Start
const port = Number(new URL(env.apiBaseUrl).port || 5050);
const server = app.listen(port, () => console.log(`API on ${env.apiBaseUrl}`));

// Graceful shutdown
function shutdown(sig) {
  console.log(`${sig} received. Closing...`);
  server.close(() => process.exit(0));
}
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
