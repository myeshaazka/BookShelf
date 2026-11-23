const categoryModel = require('../models/categoryModel');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { parseId, validateCategoryPayload } = require('../utils/validators');

/**
 * GET /api/categories
 */
const getCategories = asyncHandler(async (req, res) => {
  const categories = await categoryModel.findAll();

  res.json({
    success: true,
    message: 'Categories retrieved successfully',
    data: categories,
    meta: { total: categories.length },
  });
});

/**
 * GET /api/categories/:id
 */
const getCategoryById = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  if (!id) throw new ApiError(400, 'Invalid category id.');

  const category = await categoryModel.findById(id);
  if (!category) throw new ApiError(404, 'Category not found');

  res.json({ success: true, message: 'Category retrieved successfully', data: category });
});

/**
 * POST /api/categories
 */
const createCategory = asyncHandler(async (req, res) => {
  const { errors, values } = validateCategoryPayload(req.body, false);
  if (errors.length > 0) throw new ApiError(400, 'Validation failed', errors);

  const existing = await categoryModel.findByName(values.name);
  if (existing) throw new ApiError(409, 'Category already exists.');

  const category = await categoryModel.create(values);

  res.status(201).json({
    success: true,
    message: 'Category created successfully',
    data: category,
  });
});

module.exports = { getCategories, getCategoryById, createCategory };
