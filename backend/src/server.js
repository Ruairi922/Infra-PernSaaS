import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import { env } from './env.js';
import { health } from './routes/health.js';
import { auth } from './routes/auth.js';
import { user } from './routes/user.js';
import { billing } from './routes/billing.js';
import { notes } from './routes/notes.js';

const app = express();

// JSON everywhere EXCEPT Stripe webhook (needs raw body)
app.use((req, res, next) => {
  if (req.path === '/billing/webhook') return next();
  express.json()(req, res, next);
});

app.use(cookieParser());
app.use(cors({ origin: env.appBaseUrl, credentials: true }));

app.use(health);
app.use(auth);
app.use(user);
app.use(billing);
app.use(notes);

app.get('/', (_req, res) => res.json({ name: 'PERN SaaS API', ok: true }));

const port = Number(new URL(env.apiBaseUrl).port || 5050);
app.listen(port, () => console.log(`API on ${env.apiBaseUrl}`));
