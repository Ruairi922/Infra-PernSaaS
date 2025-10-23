import { q } from '../db.js';
export async function findUserByEmail(email) {
  return (await q('SELECT * FROM users WHERE email=$1', [email])).rows[0];
}
export async function createUser({ email, password_hash, name }) {
  return (await q(
    'INSERT INTO users(email, password_hash, name) VALUES($1,$2,$3) RETURNING id, email, name, created_at',
    [email, password_hash, name]
  )).rows[0];
}
