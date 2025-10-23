import { Router } from 'express';
import { q } from '../db.js';
import { requireAuth } from '../middleware/requireAuth.js';
import { z } from 'zod';

const schema = z.object({ title: z.string().min(1), body: z.string().optional() });
export const notes = Router();

// List notes
notes.get('/notes', requireAuth, async (req, res) => {
  const { id } = req.user;
  const { rows } = await q('SELECT * FROM notes WHERE user_id=$1 ORDER BY created_at DESC', [id]);
  res.json({ notes: rows });
});

// Create note
notes.post('/notes', requireAuth, async (req, res) => {
  const p = schema.safeParse(req.body);
  if (!p.success) return res.status(400).json({ error: p.error.flatten() });
  const { id } = req.user;
  const { title, body } = p.data;
  const { rows } = await q(
    'INSERT INTO notes(user_id, title, body) VALUES($1,$2,$3) RETURNING *',
    [id, title, body || null]
  );
  res.json({ note: rows[0] });
});

// Delete note
notes.delete('/notes/:id', requireAuth, async (req, res) => {
  const { id } = req.user;
  const nid = req.params.id;
  await q('DELETE FROM notes WHERE id=$1 AND user_id=$2', [nid, id]);
  res.json({ ok: true });
});

// Update note
notes.put('/notes/:id', requireAuth, async (req, res) => {
  const { id } = req.user;
  const nid = req.params.id;

  const p = schema
    .partial()
    .refine(
      (d) => d.title?.trim() || d.body !== undefined,
      { message: 'Provide title and/or body' }
    )
    .safeParse(req.body);

  if (!p.success) return res.status(400).json({ error: p.error.flatten() });

  const title = p.data.title ?? null;
  const body = p.data.body ?? null;

  const { rows } = await q(
    `UPDATE notes
       SET title = COALESCE($1, title),
           body  = COALESCE($2, body)
     WHERE id=$3 AND user_id=$4
     RETURNING *`,
    [title, body, nid, id]
  );

  if (!rows[0]) return res.status(404).json({ error: 'Not found' });
  res.json({ note: rows[0] });
});

