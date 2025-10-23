import pkg from 'pg';
const { Pool } = pkg;
import { env } from './env.js';

export const pool = new Pool({ connectionString: env.databaseUrl });
export const q = (text, params) => pool.query(text, params);
