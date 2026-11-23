const { Pool } = require('pg');
require('dotenv').config();

const connectionString = process.env.DATABASE_URL;
const isDatabaseConfigured = Boolean(
  connectionString && !connectionString.includes('USER:PASSWORD') && !connectionString.includes('USER@')
);

const pool = new Pool({
  connectionString,
  ssl: process.env.DATABASE_SSL === 'false' ? false : { rejectUnauthorized: false },
  // Bisa diturunkan ke 1 saat memakai PostgreSQL lokal/PGlite untuk pengujian.
  max: Number(process.env.DB_POOL_MAX) || 5,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
});

pool.on('error', (error) => {
  // Jangan pernah log connection string / password.
  console.error('[database] Koneksi idle bermasalah:', error.message);
});

/**
 * Helper query agar seluruh model memakai pool yang sama.
 */
const query = (text, params) => pool.query(text, params);

module.exports = { pool, query, isDatabaseConfigured };
