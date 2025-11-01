// src/routes/billing.js
import { Router } from 'express';
import { requireAuth } from '../middleware/requireAuth.js';
import { stripe } from '../services/stripe.js';
import { env } from '../env.js';

export const billing = Router();

billing.post('/billing/checkout/subscription', requireAuth, async (req, res, next) => {
  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      line_items: [{ price: env.priceMonthly, quantity: 1 }],
      success_url: `${env.appBaseUrls[0]}/account?success=true`,
      cancel_url: `${env.appBaseUrls[0]}/pricing?canceled=true`,
      customer_email: req.user.email,
    });
    res.json({ url: session.url });
  } catch (err) {
    next(err);
  }
});

billing.post('/billing/checkout/oneoff', requireAuth, async (req, res, next) => {
  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [{ price: env.priceOneoff, quantity: 1 }],
      success_url: `${env.appBaseUrls[0]}/account?success=true`,
      cancel_url: `${env.appBaseUrls[0]}/pricing?canceled=true`,
      customer_email: req.user.email,
    });
    res.json({ url: session.url });
  } catch (err) {
    next(err);
  }
});
