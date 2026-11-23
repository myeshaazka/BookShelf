const ApiError = require('../utils/ApiError');

/**
 * Handler untuk route yang tidak dikenal.
 */
const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} not found`,
  });
};

/**
 * Error handler terpusat.
 * Response selalu konsisten: { success, message, errors? }
 */
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);

  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error';
  let errors = err.errors;

  if (!(err instanceof ApiError)) {
    errors = undefined;

    if (err.type === 'entity.parse.failed') {
      statusCode = 400;
      message = 'Invalid JSON body.';
    } else if (err.type === 'entity.too.large') {
      statusCode = 413;
      message = 'Request body is too large.';
    } else if (err.code === '23505') {
      statusCode = 409;
      message = 'Data already exists (duplicate value).';
    } else if (err.code === '23503') {
      statusCode = 400;
      message = 'Related data not found.';
    } else if (err.code === '23514') {
      statusCode = 400;
      message = 'Data violates a database constraint.';
    } else if (err.code === '22P02') {
      statusCode = 400;
      message = 'Invalid data format.';
    } else if (
      ['ECONNREFUSED', 'ENOTFOUND', 'ETIMEDOUT', 'EHOSTUNREACH', 'ECONNRESET', '28P01', '3D000', '08006', '08001'].includes(
        err.code
      ) ||
      /password|connection|database/i.test(err.message || '')
    ) {
      statusCode = 503;
      message = 'Database connection failed. Check DATABASE_URL in backend/.env.';
    } else {
      statusCode = 500;
      message = 'Internal server error';
    }
  }

  if (statusCode >= 500) {
    // Log teknis hanya di server, tidak dikirim ke client.
    console.error(`[error] ${req.method} ${req.originalUrl}: ${err.message}`);
  }

  const body = { success: false, message };
  if (Array.isArray(errors) && errors.length > 0) body.errors = errors;

  res.status(statusCode).json(body);
};

module.exports = { notFoundHandler, errorHandler };
