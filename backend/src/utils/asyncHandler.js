/**
 * Membungkus handler async agar error otomatis diteruskan ke errorHandler.
 */
const asyncHandler = (handler) => (req, res, next) => {
  Promise.resolve(handler(req, res, next)).catch(next);
};

module.exports = asyncHandler;
