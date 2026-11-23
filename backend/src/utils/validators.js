/**
 * Validasi sederhana tanpa library tambahan, agar mudah dipahami mahasiswa.
 */

const parseId = (value) => {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
};

const isNonEmptyString = (value) => typeof value === 'string' && value.trim().length > 0;

const toOptionalString = (value) => {
  if (value === undefined || value === null) return null;
  const text = String(value).trim();
  return text.length > 0 ? text : null;
};

const toNumber = (value) => {
  if (value === '' || value === null || value === undefined) return null;
  const num = Number(value);
  return Number.isFinite(num) ? num : null;
};

const BOOK_FIELDS = [
  'title',
  'author',
  'category_id',
  'description',
  'cover_url',
  'publisher',
  'publication_year',
  'isbn',
  'rating',
  'pages',
  'is_featured',
  'popularity',
];

/**
 * Validasi payload buku.
 * @param {object} body
 * @param {boolean} partial true untuk PUT (field boleh sebagian)
 * @returns {{ errors: string[], values: object }}
 */
const validateBookPayload = (body, partial = false) => {
  const errors = [];
  const values = {};

  if (!partial || body.title !== undefined) {
    if (!isNonEmptyString(body.title)) errors.push('Title is required.');
    else values.title = body.title.trim();
  }

  if (!partial || body.author !== undefined) {
    if (!isNonEmptyString(body.author)) errors.push('Author is required.');
    else values.author = body.author.trim();
  }

  if (!partial || body.category_id !== undefined) {
    const categoryId = parseId(body.category_id);
    if (!categoryId) errors.push('category_id must be a positive integer.');
    else values.category_id = categoryId;
  }

  if (!partial || body.description !== undefined) {
    if (!isNonEmptyString(body.description)) errors.push('Description is required.');
    else values.description = body.description.trim();
  }

  if (body.rating !== undefined) {
    const rating = toNumber(body.rating);
    if (rating === null || rating < 0 || rating > 5) errors.push('Rating must be a number between 0 and 5.');
    else values.rating = rating;
  }

  if (body.publication_year !== undefined) {
    const year = toNumber(body.publication_year);
    if (year === null || !Number.isInteger(year) || year < 1000 || year > 2100) {
      errors.push('publication_year must be an integer between 1000 and 2100.');
    } else {
      values.publication_year = year;
    }
  }

  if (body.pages !== undefined) {
    const pages = toNumber(body.pages);
    if (pages === null || !Number.isInteger(pages) || pages <= 0) errors.push('pages must be a positive integer.');
    else values.pages = pages;
  }

  if (body.popularity !== undefined) {
    const popularity = toNumber(body.popularity);
    if (popularity === null || popularity < 0) errors.push('popularity must be a positive number.');
    else values.popularity = Math.round(popularity);
  }

  if (body.is_featured !== undefined) {
    values.is_featured = body.is_featured === true || body.is_featured === 'true';
  }

  ['cover_url', 'publisher', 'isbn'].forEach((field) => {
    if (body[field] !== undefined) values[field] = toOptionalString(body[field]);
  });

  return { errors, values };
};

const validateCategoryPayload = (body, partial = false) => {
  const errors = [];
  const values = {};

  if (!partial || body.name !== undefined) {
    if (!isNonEmptyString(body.name)) errors.push('Category name is required.');
    else values.name = body.name.trim();
  }

  if (body.description !== undefined) {
    values.description = toOptionalString(body.description);
  }

  return { errors, values };
};

module.exports = {
  BOOK_FIELDS,
  parseId,
  isNonEmptyString,
  toOptionalString,
  validateBookPayload,
  validateCategoryPayload,
};
