/**
 * Script setup database BookShelf.
 * Menjalankan database/schema.sql lalu database/seed.sql.
 *
 * Pemakaian (dari folder backend):
 *   npm run db:setup
 */
const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');
require('dotenv').config();

async function main() {
  if (!process.env.DATABASE_URL || process.env.DATABASE_URL.includes('USER:PASSWORD')) {
    console.error('\n[ERROR] DATABASE_URL belum diisi dengan benar.');
    console.error('Buka file backend/.env lalu isi connection string dari Neon Database.\n');
    process.exit(1);
  }

  const schemaPath = path.resolve(__dirname, '../../database/schema.sql');
  const seedPath = path.resolve(__dirname, '../../database/seed.sql');
  const schemaSql = fs.readFileSync(schemaPath, 'utf8');
  const seedSql = fs.readFileSync(seedPath, 'utf8');

  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.DATABASE_SSL === 'false' ? false : { rejectUnauthorized: false },
  });

  try {
    console.log('Menjalankan schema.sql ...');
    await pool.query(schemaSql);
    console.log('Schema berhasil dibuat.');

    console.log('Menjalankan seed.sql ...');
    await pool.query(seedSql);
    console.log('Seed data berhasil dimasukkan.');

    const books = await pool.query('SELECT COUNT(*)::int AS total FROM books');
    const categories = await pool.query('SELECT COUNT(*)::int AS total FROM categories');
    console.log(`Selesai: ${categories.rows[0].total} kategori, ${books.rows[0].total} buku.`);
  } catch (error) {
    console.error('\n[ERROR] Setup database gagal:', error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

main();
