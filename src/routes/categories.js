const express = require('express');
const { body, validationResult, param } = require('express-validator');
const Category = require('../models/Category');

const router = express.Router();

// Middleware to handle validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Get all categories
router.get('/', async (req, res) => {
  try {
    const categories = await Category.find({ isActive: true }).sort({ name: 1 });
    res.json({
      success: true,
      data: categories
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create category
router.post('/',
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('description').optional().trim(),
  body('color').optional().trim().matches(/^#[0-9A-F]{6}$/i).withMessage('Valid hex color required'),
  handleValidationErrors,
  async (req, res) => {
    try {
      const { name, description, icon, color } = req.body;
      
      // Check if category already exists
      const existingCategory = await Category.findOne({ name });
      if (existingCategory) {
        return res.status(409).json({ error: 'Category already exists' });
      }
      
      const category = new Category({
        name,
        description: description || '',
        icon: icon || '📋',
        color: color || '#6366f1'
      });
      
      await category.save();
      
      res.status(201).json({
        success: true,
        data: category,
        message: 'Category created successfully'
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

// Get category by ID
router.get('/:id',
  param('id').isMongoId().withMessage('Invalid category ID'),
  handleValidationErrors,
  async (req, res) => {
    try {
      const category = await Category.findById(req.params.id);
      
      if (!category) {
        return res.status(404).json({ error: 'Category not found' });
      }
      
      res.json({
        success: true,
        data: category
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

// Update category
router.put('/:id',
  param('id').isMongoId().withMessage('Invalid category ID'),
  body('name').optional().trim(),
  body('description').optional().trim(),
  body('color').optional().trim().matches(/^#[0-9A-F]{6}$/i).withMessage('Valid hex color required'),
  handleValidationErrors,
  async (req, res) => {
    try {
      const { name, description, icon, color, isActive } = req.body;
      
      const category = await Category.findById(req.params.id);
      if (!category) {
        return res.status(404).json({ error: 'Category not found' });
      }
      
      if (name) category.name = name;
      if (description !== undefined) category.description = description;
      if (icon) category.icon = icon;
      if (color) category.color = color;
      if (isActive !== undefined) category.isActive = isActive;
      
      category.updatedAt = new Date();
      await category.save();
      
      res.json({
        success: true,
        data: category,
        message: 'Category updated successfully'
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

// Delete category
router.delete('/:id',
  param('id').isMongoId().withMessage('Invalid category ID'),
  handleValidationErrors,
  async (req, res) => {
    try {
      const category = await Category.findByIdAndDelete(req.params.id);
      
      if (!category) {
        return res.status(404).json({ error: 'Category not found' });
      }
      
      res.json({
        success: true,
        message: 'Category deleted successfully'
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

module.exports = router;
