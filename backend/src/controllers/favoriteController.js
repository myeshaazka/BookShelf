const favoriteModel = require('../models/favoriteModel');
const bookModel = require('../models/bookModel');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { parseId } = require('../utils/validators');

/**
 * GET /api/favorites
 */
const getFavorites = asyncHandler(async (req, res) => {
  const favorites = await favoriteModel.findAll();

  res.json({
    success: true,
    message: 'Favorites retrieved successfully',
    data: favorites,
    meta: { total: favorites.length },
  });
});

/**
 * POST /api/favorites
 * Body: { "book_id": 1 }
 */
const addFavorite = asyncHandler(async (req, res) => {
  const bookId = parseId(req.body.book_id);
  if (!bookId) throw new ApiError(400, 'book_id must be a positive integer.');

  const book = await bookModel.findById(bookId);
  if (!book) throw new ApiError(404, 'Book not found');

  const { favorite, created } = await favoriteModel.add(bookId);

  res.status(created ? 201 : 200).json({
    success: true,
    message: created ? 'Book added to favorites' : 'Book is already in favorites',
    data: favorite,
  });
});

/**
 * DELETE /api/favorites/:bookId
 */
const removeFavorite = asyncHandler(async (req, res) => {
  const bookId = parseId(req.params.bookId);
  if (!bookId) throw new ApiError(400, 'Invalid book id.');

  const removed = await favoriteModel.remove(bookId);
  if (!removed) throw new ApiError(404, 'Book is not in favorites');

  res.json({
    success: true,
    message: 'Book removed from favorites',
    data: { book_id: bookId },
  });
});

module.exports = { getFavorites, addFavorite, removeFavorite };
