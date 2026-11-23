const bookModel = require('../models/bookModel');
const categoryModel = require('../models/categoryModel');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { parseId, validateBookPayload } = require('../utils/validators');

/**
 * Membaca query string daftar buku: category, q, featured, sort, limit, offset.
 */
const parseListQuery = (req) => {
  const sort = req.query.sort ? String(req.query.sort) : 'title';
  if (!bookModel.SORT_OPTIONS[sort]) {
    throw new ApiError(
      400,
      `Invalid sort value. Allowed values: ${Object.keys(bookModel.SORT_OPTIONS).join(', ')}.`
    );
  }

  let limit = Number(req.query.limit === undefined ? 100 : req.query.limit);
  if (!Number.isInteger(limit) || limit < 1) {
    throw new ApiError(400, 'limit must be a positive integer.');
  }
  limit = Math.min(limit, 100);

  let offset = Number(req.query.offset === undefined ? 0 : req.query.offset);
  if (!Number.isInteger(offset) || offset < 0) {
    throw new ApiError(400, 'offset must be a non-negative integer.');
  }

  let categoryId = null;
  if (req.query.category !== undefined && req.query.category !== '') {
    categoryId = parseId(req.query.category);
    if (!categoryId) throw new ApiError(400, 'category must be a positive integer.');
  }

  let featured = null;
  if (req.query.featured !== undefined && req.query.featured !== '') {
    const value = String(req.query.featured).toLowerCase();
    if (!['true', 'false'].includes(value)) {
      throw new ApiError(400, 'featured must be either true or false.');
    }
    featured = value === 'true';
  }

  const search = req.query.q && String(req.query.q).trim().length > 0 ? String(req.query.q).trim() : null;

  return { categoryId, search, featured, sort, limit, offset };
};

/**
 * GET /api/books
 */
const getBooks = asyncHandler(async (req, res) => {
  const options = parseListQuery(req);
  const { books, total } = await bookModel.findAll(options);

  res.json({
    success: true,
    message: 'Books retrieved successfully',
    data: books,
    meta: { total, limit: options.limit, offset: options.offset },
  });
});

/**
 * GET /api/books/search?q=keyword
 */
const searchBooks = asyncHandler(async (req, res) => {
  const keyword = req.query.q ? String(req.query.q).trim() : '';

  if (!keyword) {
    throw new ApiError(400, 'Query parameter q is required for search.');
  }

  let limit = Number(req.query.limit === undefined ? 100 : req.query.limit);
  if (!Number.isInteger(limit) || limit < 1) limit = 100;
  limit = Math.min(limit, 100);

  const { books, total } = await bookModel.findAll({ search: keyword, limit, sort: 'title' });

  res.json({
    success: true,
    message: 'Books retrieved successfully',
    data: books,
    meta: { total, query: keyword },
  });
});

/**
 * GET /api/books/:id
 */
const getBookById = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  if (!id) throw new ApiError(400, 'Invalid book id.');

  const book = await bookModel.findById(id);
  if (!book) throw new ApiError(404, 'Book not found');

  res.json({ success: true, message: 'Book retrieved successfully', data: book });
});

/**
 * POST /api/books
 */
const createBook = asyncHandler(async (req, res) => {
  const { errors, values } = validateBookPayload(req.body, false);
  if (errors.length > 0) throw new ApiError(400, 'Validation failed', errors);

  const category = await categoryModel.findById(values.category_id);
  if (!category) throw new ApiError(400, 'Category not found. Provide a valid category_id.');

  const book = await bookModel.create(values);

  res.status(201).json({
    success: true,
    message: 'Book created successfully',
    data: book,
  });
});

/**
 * PUT /api/books/:id
 */
const updateBook = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  if (!id) throw new ApiError(400, 'Invalid book id.');

  const existing = await bookModel.findById(id);
  if (!existing) throw new ApiError(404, 'Book not found');

  const { errors, values } = validateBookPayload(req.body, true);
  if (errors.length > 0) throw new ApiError(400, 'Validation failed', errors);

  if (Object.keys(values).length === 0) {
    throw new ApiError(400, 'No valid fields to update.');
  }

  if (values.category_id) {
    const category = await categoryModel.findById(values.category_id);
    if (!category) throw new ApiError(400, 'Category not found. Provide a valid category_id.');
  }

  const book = await bookModel.update(id, values);

  res.json({ success: true, message: 'Book updated successfully', data: book });
});

/**
 * DELETE /api/books/:id
 */
const deleteBook = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  if (!id) throw new ApiError(400, 'Invalid book id.');

  const deleted = await bookModel.remove(id);
  if (!deleted) throw new ApiError(404, 'Book not found');

  res.json({ success: true, message: 'Book deleted successfully', data: { id } });
});

module.exports = { getBooks, getBookById, searchBooks, createBook, updateBook, deleteBook };
