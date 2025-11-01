// backend/src/routes/billingWebhook.js
import { Router } from 'express';
import Stripe from 'stripe';
import { env } from '../env.js';
import { pool } from '../db.js'; // <-- import your pg pool/connection

export const webhookRouter = Router();
const stripe = new Stripe(env.stripeSecret, { apiVersion: '2024-06-20' });

// NOTE: Mounted with express.raw({ type: 'application/json' })
webhookRouter.post('/', async (req, res, next) => {
  const sig = req.headers['stripe-signature'];

  try {
    const event = stripe.webhooks.constructEvent(req.body, sig, env.stripeWebhookSecret);

    // ✅ --- Begin idempotent processing ---
    await pool.query('BEGIN');

    const existing = await pool.query(
      'SELECT 1 FROM stripe_events WHERE id = $1',
      [event.id]
    );

    if (existing.rowCount === 0) {
      switch (event.type) {
        case 'checkout.session.completed':
          // example: mark user as pro in your users table
          const session = event.data.object;
          const email = session.customer_email;

          await pool.query(
            'UPDATE users SET plan = $1 WHERE email = $2',
            ['pro', email]
          );
          break;

        // handle other event types as needed
        default:
          break;
      }

      await pool.query(
        'INSERT INTO stripe_events (id, type) VALUES ($1, $2)',
        [event.id, event.type]
      );
    }

    await pool.query('COMMIT');
    // ✅ --- End idempotent processing ---

    res.json({ received: true });
  } catch (err) {
    await pool.query('ROLLBACK').catch(() => {});
    err.status = 400;
    next(err);
  }
});
