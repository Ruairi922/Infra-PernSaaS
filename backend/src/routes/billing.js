import express from 'express';
import { Router } from 'express';
import { requireAuth } from '../middleware/requireAuth.js';
import { stripe } from '../services/stripe.js';
import { env } from '../env.js';

export const billing = Router();

billing.post('/billing/checkout/subscription', requireAuth, async (req, res) => {
  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    line_items: [{ price: env.priceMonthly, quantity: 1 }],
    success_url: `${env.appBaseUrl}/account?success=true`,
    cancel_url: `${env.appBaseUrl}/pricing?canceled=true`,
    customer_email: req.user.email,
  });
  res.json({ url: session.url });
});

billing.post('/billing/checkout/oneoff', requireAuth, async (req, res) => {
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: [{ price: env.priceOneoff, quantity: 1 }],
    success_url: `${env.appBaseUrl}/account?success=true`,
    cancel_url: `${env.appBaseUrl}/pricing?canceled=true`,
    customer_email: req.user.email,
  });
  res.json({ url: session.url });
});

billing.post('/billing/webhook', express.raw({ type: 'application/json' }), (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, env.stripeWebhookSecret);
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }
  console.log('[stripe-event]', event.type);
  res.json({ received: true });
});
