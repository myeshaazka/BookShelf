const { query } = require('../config/database');

const BASE_SELECT = `
  SELECT
    c.id,
    c.name,
    c.description,
    c.created_at,
    COUNT(b.id)::int AS book_count
  FROM categories c
  LEFT JOIN books b ON b.category_id = c.id
`;

const findAll = async () => {
  const result = await query(`${BASE_SELECT} GROUP BY c.id ORDER BY c.id ASC`);
  return result.rows;
};

const findById = async (id) => {
  const result = await query(
    `${BASE_SELECT} WHERE c.id = $1 GROUP BY c.id`,
    [id]
  );
  return result.rows[0] || null;
};

const findByName = async (name) => {
  const result = await query(
    'SELECT * FROM categories WHERE LOWER(name) = LOWER($1)',
    [name]
  );
  return result.rows[0] || null;
};

const create = async ({ name, description }) => {
  const result = await query(
    'INSERT INTO categories (name, description) VALUES ($1, $2) RETURNING id',
    [name, description || null]
  );
  return findById(result.rows[0].id);
};

const count = async () => {
  const result = await query('SELECT COUNT(*)::int AS total FROM categories');
  return result.rows[0].total;
};

module.exports = { findAll, findById, findByName, create, count };
