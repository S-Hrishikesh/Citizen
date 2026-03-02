const express = require('express');
const { body, validationResult, param } = require('express-validator');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

// Middleware to handle validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Register user
router.post('/register',
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('phone').optional().trim(),
  handleValidationErrors,
  async (req, res) => {
    try {
      const { name, email, password, phone, role } = req.body;
      
      // Check if user already exists
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(409).json({ error: 'Email already registered' });
      }
      
      const user = new User({
        name,
        email,
        password,
        phone: phone || '',
        role: role || 'CITIZEN'
      });
      
      await user.save();
      
      const token = jwt.sign(
        { userId: user._id, email: user.email, role: user.role },
        process.env.JWT_SECRET || 'your-secret-key',
        { expiresIn: '7d' }
      );
      
      res.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: user.toJSON(),
        token
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

// Login user
router.post('/login',
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
  handleValidationErrors,
  async (req, res) => {
    try {
      const { email, password } = req.body;
      
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }
      
      const isPasswordValid = await user.comparePassword(password);
      if (!isPasswordValid) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }
      
      if (!user.isActive) {
        return res.status(403).json({ error: 'Account is inactive' });
      }
      
      const token = jwt.sign(
        { userId: user._id, email: user.email, role: user.role },
        process.env.JWT_SECRET || 'your-secret-key',
        { expiresIn: '7d' }
      );
      
      res.json({
        success: true,
        message: 'Login successful',
        data: user.toJSON(),
        token
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

// Get all users
router.get('/', async (req, res) => {
  try {
    const users = await User.find({ isActive: true }).select('-password');
    res.json({
      success: true,
      data: users
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user by ID
router.get('/:id',
  param('id').isMongoId().withMessage('Invalid user ID'),
  handleValidationErrors,
  async (req, res) => {
    try {
      const user = await User.findById(req.params.id).select('-password');
      
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      
      res.json({
        success: true,
        data: user
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

// Update user
router.put('/:id',
  param('id').isMongoId().withMessage('Invalid user ID'),
  body('name').optional().trim(),
  body('phone').optional().trim(),
  body('address').optional().trim(),
  body('city').optional().trim(),
  handleValidationErrors,
  async (req, res) => {
    try {
      const { name, phone, address, city, profilePicture } = req.body;
      
      const user = await User.findById(req.params.id);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      
      if (name) user.name = name;
      if (phone) user.phone = phone;
      if (address) user.address = address;
      if (city) user.city = city;
      if (profilePicture) user.profilePicture = profilePicture;
      
      user.updatedAt = new Date();
      await user.save();
      
      res.json({
        success: true,
        data: user.toJSON(),
        message: 'User updated successfully'
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

// Change password
router.post('/:id/change-password',
  param('id').isMongoId().withMessage('Invalid user ID'),
  body('currentPassword').notEmpty().withMessage('Current password is required'),
  body('newPassword').isLength({ min: 6 }).withMessage('New password must be at least 6 characters'),
  handleValidationErrors,
  async (req, res) => {
    try {
      const user = await User.findById(req.params.id);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      
      const isPasswordValid = await user.comparePassword(req.body.currentPassword);
      if (!isPasswordValid) {
        return res.status(401).json({ error: 'Current password is incorrect' });
      }
      
      user.password = req.body.newPassword;
      await user.save();
      
      res.json({
        success: true,
        message: 'Password changed successfully'
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

module.exports = router;
