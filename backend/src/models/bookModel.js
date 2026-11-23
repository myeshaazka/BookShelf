const { query } = require('../config/database');

const BOOK_COLUMNS = `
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
  b.created_at,
  b.updated_at,
  c.name AS category_name,
  (f.id IS NOT NULL) AS is_favorite
`;

const BASE_SELECT = `
  SELECT ${BOOK_COLUMNS}
  FROM books b
  JOIN categories c ON c.id = b.category_id
  LEFT JOIN favorites f ON f.book_id = b.id
`;

const SORT_OPTIONS = {
  popular: 'b.popularity DESC, b.rating DESC',
  rating: 'b.rating DESC, b.popularity DESC',
  newest: 'b.created_at DESC',
  title: 'b.title ASC',
};

/**
 * Ambil daftar buku dengan filter, pencarian, sorting, dan pagination.
 */
const findAll = async ({
  categoryId = null,
  search = null,
  featured = null,
  sort = 'title',
  limit = 100,
  offset = 0,
} = {}) => {
  const conditions = [];
  const values = [];

  if (categoryId) {
    values.push(categoryId);
    conditions.push(`b.category_id = $${values.length}`);
  }

  if (search) {
    values.push(`%${search}%`);
    conditions.push(`(b.title ILIKE $${values.length} OR b.author ILIKE $${values.length})`);
  }

  if (featured !== null) {
    values.push(featured);
    conditions.push(`b.is_featured = $${values.length}`);
  }

  const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const orderBy = SORT_OPTIONS[sort] || SORT_OPTIONS.title;

  values.push(limit);
  const limitIndex = values.length;
  values.push(offset);
  const offsetIndex = values.length;

  const sql = `
    SELECT ${BOOK_COLUMNS}, COUNT(*) OVER() AS total_count
    FROM books b
    JOIN categories c ON c.id = b.category_id
    LEFT JOIN favorites f ON f.book_id = b.id
    ${whereClause}
    ORDER BY ${orderBy}
    LIMIT $${limitIndex} OFFSET $${offsetIndex}
  `;

  const result = await query(sql, values);
  const total = result.rows.length > 0 ? Number(result.rows[0].total_count) : 0;
  const books = result.rows.map(({ total_count, ...book }) => book);

  return { books, total };
};

const findById = async (id) => {
  const result = await query(`${BASE_SELECT} WHERE b.id = $1`, [id]);
  return result.rows[0] || null;
};

const create = async (data) => {
  const fields = Object.keys(data).filter((key) => data[key] !== undefined);
  const values = fields.map((field) => data[field]);
  const placeholders = fields.map((_, index) => `$${index + 1}`);

  const result = await query(
    `INSERT INTO books (${fields.join(', ')}) VALUES (${placeholders.join(', ')}) RETURNING id`,
    values
  );

  return findById(result.rows[0].id);
};

const update = async (id, data) => {
  const fields = Object.keys(data).filter((key) => data[key] !== undefined);
  if (fields.length === 0) return findById(id);

  const values = fields.map((field) => data[field]);
  const assignments = fields.map((field, index) => `${field} = $${index + 1}`);
  values.push(id);

  await query(
    `UPDATE books SET ${assignments.join(', ')}, updated_at = NOW() WHERE id = $${values.length}`,
    values
  );

  return findById(id);
};

const remove = async (id) => {
  const result = await query('DELETE FROM books WHERE id = $1 RETURNING id', [id]);
  return result.rowCount > 0;
};

const count = async () => {
  const result = await query('SELECT COUNT(*)::int AS total FROM books');
  return result.rows[0].total;
};

module.exports = { findAll, findById, create, update, remove, count, SORT_OPTIONS };
