import pkg from 'pg';
import config from '../config/index.js';

const { Pool } = pkg;

if (!config.databaseUrl) {
  console.warn('Warning: DATABASE_URL is not set. DB connections will fail until configured.');
}

const pool = new Pool({ connectionString: config.databaseUrl });

pool.on('error', (err) => {
  console.error('Unexpected client error from Postgres pool', err);
});

async function query(text, params) {
  const start = Date.now();
  const res = await pool.query(text, params);
  const duration = Date.now() - start;
  // small logging for debugging
  // console.debug('Executed query', { text, duration, rows: res.rowCount });
  return res;
}

export default {
  query,
  pool,
};
