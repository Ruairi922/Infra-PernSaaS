import fs from 'fs';
import { q } from '../db.js';

const file = process.argv[2];
if (!file) throw new Error('Usage: node run-sql.js <path>');
const sql = fs.readFileSync(file, 'utf8');
const run = async () => {
  console.log('Running', file);
  await q(sql);
  console.log('Done');
  process.exit(0);
};
run();
