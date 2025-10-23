# Infra (PERN-SaaS)

Production-ready SaaS starter using **PostgreSQL, Express, React, Node**.  
Includes JWT auth, Stripe test integration, Notes module, health checks, and a clean React UI with protected routes.

## Monorepo
pern-saas/
├─ backend/ – Express API + Postgres + Stripe (test)  
└─ frontend/ – React + Vite + Tailwind

## Quickstart

### Backend
Create `backend/.env`:
PORT=5050
DATABASE_URL=postgres://USER:PASSWORD@HOST:PORT/DB
JWT_SECRET=REPLACE_ME_WITH_RANDOM_64_CHARS
STRIPE_SECRET_KEY=sk_test_dummy
STRIPE_WEBHOOK_SECRET=whsec_dummy
STRIPE_PRICE_MONTHLY=price_dummy
STRIPE_PRICE_ONEOFF=price_dummy

Then:
```bash
cd backend
npm install
npm run dev
Frontend
Create frontend/.env:
VITE_API_BASE=http://localhost:5050
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_dummy
Then:
cd frontend
npm install
npm run dev
Notes
Keep secrets in .env files (never commit them).
SQL bootstrap scripts are in backend/src/sql/.
Stripe runs in test mode by default.
MIT © Ruairí Mulhall
