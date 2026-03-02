const express = require('express');
const { body, validationResult, param, query } = require('express-validator');
const Issue = require('../models/Issue');
const User = require('../models/User');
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

// Get all issues with filters
router.get('/',
  query('status').optional().isIn(['OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED', 'ARCHIVED']),
  query('category').optional(),
  query('priority').optional().isIn(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']),
  query('page').optional().isInt({ min: 1 }).toInt(),
  query('limit').optional().isInt({ min: 1, max: 100 }).toInt(),
  handleValidationErrors,
  async (req, res) => {
    try {
      const { status, category, priority, page = 1, limit = 20 } = req.query;
      
      const filter = {};
      if (status) filter.status = status;
      if (category) filter.category = category;
      if (priority) filter.priority = priority;
      
      const skip = (page - 1) * limit;
      
      const issues = await Issue.find(filter)
        .populate('category')
        .populate('reportedBy', 'name email phone')
        .populate('assignedTo', 'name email')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);
      
      const totalCount = await Issue.countDocuments(filter);
      
      res.json({
        success: true,
        data: issues,
        pagination: {
          page,
          limit,
          totalItems: totalCount,
          totalPages: Math.ceil(totalCount / limit)
        }
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

// Create a new issue
router.post('/',
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('category').notEmpty().withMessage('Category is required'),
  body('location').trim().notEmpty().withMessage('Location/Address is required'),
  body('reportedBy').notEmpty().withMessage('Reporter ID is required'),
  handleValidationErrors,
  async (req, res) => {
    try {
      const { title, description, category, location, reportedBy, priority } = req.body;
      
      // Verify category exists
      const categoryExists = await Category.findById(category);
      if (!categoryExists) {
        return res.status(404).json({ error: 'Category not found' });
      }
      
      // Verify user exists
      const userExists = await User.findById(reportedBy);
      if (!userExists) {
        return res.status(404).json({ error: 'User not found' });
      }
      
      const issue = new Issue({
        title,
        description,
        category,
        location,
        reportedBy,
        priority: priority || 'MEDIUM',
        statusHistory: [{
          status: 'OPEN',
          changedBy: reportedBy,
          notes: 'Issue created'
        }]
      });
      
      await issue.save();
      
      // Update category count
      await Category.findByIdAndUpdate(category, { $inc: { totalIssues: 1 } });
      
      // Update user count
      await User.findByIdAndUpdate(reportedBy, { $inc: { issuesReported: 1 } });
      
      const populatedIssue = await Issue.findById(issue._id)
        .populate('category')
        .populate('reportedBy', 'name email phone');
      
      res.status(201).json({
        success: true,
        data: populatedIssue,
        message: 'Issue created successfully'
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

// Get issue by ID
router.get('/:id',
  param('id').isMongoId().withMessage('Invalid issue ID'),
  handleValidationErrors,
  async (req, res) => {
    try {
      const issue = await Issue.findById(req.params.id)
        .populate('category')
        .populate('reportedBy', 'name email phone address city')
        .populate('assignedTo', 'name email department')
        .populate('comments.author', 'name email');
      
      if (!issue) {
        return res.status(404).json({ error: 'Issue not found' });
      }
      
      res.json({ success: true, data: issue });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

// Update issue
router.put('/:id',
  param('id').isMongoId().withMessage('Invalid issue ID'),
  handleValidationErrors,
  async (req, res) => {
    try {
      const { title, description, priority, status, assignedTo, location } = req.body;
      
      const issue = await Issue.findById(req.params.id);
      if (!issue) {
        return res.status(404).json({ error: 'Issue not found' });
      }
      
      // Handle status change
      if (status && status !== issue.status) {
        issue.statusHistory.push({
          status,
          changedBy: req.body.changedBy || issue.reportedBy,
          notes: req.body.statusNotes || ''
        });
        
        if (status === 'RESOLVED') {
          issue.resolvedAt = new Date();
          const category = await Category.findById(issue.category);
          await Category.findByIdAndUpdate(issue.category, { 
            $inc: { resolvedIssues: 1 } 
          });
          
          const assignee = issue.assignedTo;
          if (assignee) {
            await User.findByIdAndUpdate(assignee, { $inc: { issuesResolved: 1 } });
          }
        }
      }
      
      // Update fields
      if (title) issue.title = title;
      if (description) issue.description = description;
      if (priority) issue.priority = priority;
      if (status) issue.status = status;
      if (assignedTo) issue.assignedTo = assignedTo;
      if (location) issue.location = { ...issue.location, ...location };
      
      issue.updatedAt = new Date();
      await issue.save();
      
      const updatedIssue = await Issue.findById(req.params.id)
        .populate('category')
        .populate('reportedBy', 'name email')
        .populate('assignedTo', 'name email');
      
      res.json({ 
        success: true, 
        data: updatedIssue,
        message: 'Issue updated successfully'
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

// Add comment to issue
router.post('/:id/comments',
  param('id').isMongoId().withMessage('Invalid issue ID'),
  body('text').trim().notEmpty().withMessage('Comment text is required'),
  body('author').notEmpty().withMessage('Author ID is required'),
  handleValidationErrors,
  async (req, res) => {
    try {
      const issue = await Issue.findById(req.params.id);
      if (!issue) {
        return res.status(404).json({ error: 'Issue not found' });
      }
      
      issue.comments.push({
        text: req.body.text,
        author: req.body.author
      });
      
      await issue.save();
      
      const updatedIssue = await Issue.findById(req.params.id)
        .populate('comments.author', 'name email');
      
      res.status(201).json({
        success: true,
        data: updatedIssue,
        message: 'Comment added successfully'
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

// Delete issue
router.delete('/:id',
  param('id').isMongoId().withMessage('Invalid issue ID'),
  handleValidationErrors,
  async (req, res) => {
    try {
      const issue = await Issue.findByIdAndDelete(req.params.id);
      
      if (!issue) {
        return res.status(404).json({ error: 'Issue not found' });
      }
      
      // Update category count
      await Category.findByIdAndUpdate(issue.category, { $inc: { totalIssues: -1 } });
      
      res.json({ 
        success: true,
        message: 'Issue deleted successfully'
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

module.exports = router;
