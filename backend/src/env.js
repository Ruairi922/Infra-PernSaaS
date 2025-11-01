import 'dotenv/config';

const req = (k) => {
  const v = process.env[k];
  if (!v) throw new Error(`Missing env ${k}`);
  return v;
};

const parseOrigins = (csv) =>
  (csv || '').split(',').map(s => s.trim()).filter(Boolean);

export const env = {
  databaseUrl: req('DATABASE_URL'),

  jwtSecret: req('JWT_SECRET'),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',

  cookieSecure: process.env.COOKIE_SECURE === 'true',
  cookieDomain: process.env.COOKIE_DOMAIN || 'localhost',

  stripeSecret: req('STRIPE_SECRET_KEY'),
  stripeWebhookSecret: req('STRIPE_WEBHOOK_SECRET'),
  priceMonthly: req('STRIPE_PRICE_MONTHLY'),
  priceOneoff: req('STRIPE_PRICE_ONEOFF'),

  apiBaseUrl: req('API_BASE_URL'),
  appBaseUrls: parseOrigins(process.env.APP_BASE_URLS || process.env.APP_BASE_URL || 'http://localhost:5173'),
};
