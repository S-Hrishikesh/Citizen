const express = require('express');
const Issue = require('../models/Issue');
const User = require('../models/User');
const Category = require('../models/Category');

const router = express.Router();

// Get overall statistics
router.get('/overview', async (req, res) => {
  try {
    const totalIssues = await Issue.countDocuments();
    const openIssues = await Issue.countDocuments({ status: 'OPEN' });
    const inProgressIssues = await Issue.countDocuments({ status: 'IN_PROGRESS' });
    const resolvedIssues = await Issue.countDocuments({ status: 'RESOLVED' });
    const closedIssues = await Issue.countDocuments({ status: 'CLOSED' });
    
    const totalUsers = await User.countDocuments({ isActive: true, role: 'CITIZEN' });
    const totalOfficials = await User.countDocuments({ isActive: true, role: 'OFFICIAL' });
    
    const resolutionRate = totalIssues > 0 
      ? ((resolvedIssues + closedIssues) / totalIssues * 100).toFixed(2)
      : 0;
    
    res.json({
      success: true,
      data: {
        issues: {
          total: totalIssues,
          open: openIssues,
          inProgress: inProgressIssues,
          resolved: resolvedIssues,
          closed: closedIssues
        },
        users: {
          totalCitizens: totalUsers,
          totalOfficials: totalOfficials
        },
        metrics: {
          resolutionRate: `${resolutionRate}%`
        }
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get statistics by category
router.get('/by-category', async (req, res) => {
  try {
    const categoryStats = await Category.find({ isActive: true })
      .select('name totalIssues resolvedIssues icon color');
    
    const enrichedStats = categoryStats.map(cat => ({
      ...cat.toObject(),
      resolutionRate: cat.totalIssues > 0 
        ? ((cat.resolvedIssues / cat.totalIssues) * 100).toFixed(2)
        : 0
    }));
    
    res.json({
      success: true,
      data: enrichedStats
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get statistics by status
router.get('/by-status', async (req, res) => {
  try {
    const statuses = ['OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED', 'ARCHIVED'];
    const stats = {};
    
    for (const status of statuses) {
      stats[status] = await Issue.countDocuments({ status });
    }
    
    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get statistics by priority
router.get('/by-priority', async (req, res) => {
  try {
    const priorities = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];
    const stats = {};
    
    for (const priority of priorities) {
      stats[priority] = await Issue.countDocuments({ priority });
    }
    
    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get top contributors
router.get('/top-contributors', async (req, res) => {
  try {
    const topContributors = await User.find({ isActive: true, role: 'CITIZEN' })
      .select('name email issuesReported issuesResolved profilePicture')
      .sort({ issuesReported: -1 })
      .limit(10);
    
    res.json({
      success: true,
      data: topContributors
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get issues trend (issues created per day for last 30 days)
router.get('/trend/issues', async (req, res) => {
  try {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    const trendData = await Issue.aggregate([
      {
        $match: { createdAt: { $gte: thirtyDaysAgo } }
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ]);
    
    res.json({
      success: true,
      data: trendData
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get resolution time statistics
router.get('/resolution-time', async (req, res) => {
  try {
    const resolvedIssues = await Issue.find({ status: 'RESOLVED', resolvedAt: { $exists: true } });
    
    if (resolvedIssues.length === 0) {
      return res.json({
        success: true,
        data: {
          averageTimeToResolve: 0,
          medianTimeToResolve: 0,
          totalResolved: 0
        }
      });
    }
    
    const resolutionTimes = resolvedIssues.map(issue => {
      const timeDiff = new Date(issue.resolvedAt) - new Date(issue.createdAt);
      return timeDiff / (1000 * 60 * 60 * 24); // Convert to days
    });
    
    resolutionTimes.sort((a, b) => a - b);
    
    const average = resolutionTimes.reduce((sum, time) => sum + time, 0) / resolutionTimes.length;
    const median = resolutionTimes.length % 2 === 0
      ? (resolutionTimes[resolutionTimes.length / 2 - 1] + resolutionTimes[resolutionTimes.length / 2]) / 2
      : resolutionTimes[Math.floor(resolutionTimes.length / 2)];
    
    res.json({
      success: true,
      data: {
        averageTimeToResolve: average.toFixed(2),
        medianTimeToResolve: median.toFixed(2),
        totalResolved: resolvedIssues.length
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
