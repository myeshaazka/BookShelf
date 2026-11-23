const { query } = require('../config/database');

/**
 * Mengambil detail buku lengkap dengan data favorit.
 * Dipakai untuk response GET/POST favorites agar frontend langsung
 * mendapatkan data buku yang siap ditampilkan.
 */
const BOOK_FAVORITE_SELECT = `
  SELECT
    f.id AS favorite_id,
    f.created_at AS favorited_at,
    b.id,
    b.title,
    b.author,
    b.category_id,
    b.description,
    b.cover_url,
    b.publisher,
    b.publication_year,
    b.isbn,
    b.rating::float AS rating,
    b.pages,
    b.is_featured,
    b.popularity,
    c.name AS category_name,
    TRUE AS is_favorite
  FROM favorites f
  JOIN books b ON b.id = f.book_id
  JOIN categories c ON c.id = b.category_id
`;

const findAll = async () => {
  const result = await query(`${BOOK_FAVORITE_SELECT} ORDER BY f.created_at DESC`);
  return result.rows;
};

const findOne = async (bookId) => {
  const result = await query(`${BOOK_FAVORITE_SELECT} WHERE f.book_id = $1`, [bookId]);
  return result.rows[0] || null;
};

const add = async (bookId) => {
  const inserted = await query(
    'INSERT INTO favorites (book_id) VALUES ($1) ON CONFLICT (book_id) DO NOTHING RETURNING id',
    [bookId]
  );

  const favorite = await findOne(bookId);
  return { favorite, created: inserted.rowCount > 0 };
};

const remove = async (bookId) => {
  const result = await query('DELETE FROM favorites WHERE book_id = $1 RETURNING id', [bookId]);
  return result.rowCount > 0;
};

const count = async () => {
  const result = await query('SELECT COUNT(*)::int AS total FROM favorites');
  return result.rows[0].total;
};

module.exports = { findAll, findOne, add, remove, count };
