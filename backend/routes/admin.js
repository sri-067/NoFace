const express = require('express');
const router = express.Router();
const Confession = require('../models/Confession');
const Report = require('../models/Report');
const { authMiddleware } = require('../utils/auth');

// Protect all admin routes
router.use(authMiddleware);

// Get all confessions (admin)
router.get('/confessions', async (req, res) => {
  try {
    const filter = req.query.filter || 'all';
    let query = {};
    
    if (filter === 'reported') {
      query.reportCount = { $gt: 0 };
    } else if (filter === 'pending') {
      query.status = 'pending';
    }
    
    const confessions = await Confession.find(query).sort({ createdAt: -1 }).limit(100);
    res.json(confessions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Ban user (soft ban)
router.post('/ban/:anonymousId', async (req, res) => {
  try {
    await Confession.updateMany({ anonymousId: req.params.anonymousId }, { status: 'rejected' });
    res.json({ message: 'User banned' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get pending confessions
router.get('/pending', async (req, res) => {
  try {
    const confessions = await Confession.find({ status: 'pending' }).sort({ createdAt: -1 });
    res.json(confessions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get reported confessions
router.get('/reports', async (req, res) => {
  try {
    const reports = await Report.find().populate('confessionId').sort({ createdAt: -1 });
    res.json(reports);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Approve confession
router.patch('/confessions/:id/approve', async (req, res) => {
  try {
    const confession = await Confession.findByIdAndUpdate(req.params.id, { status: 'approved' }, { new: true });
    req.io.emit('new_confession', confession);
    res.json(confession);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Reject confession
router.patch('/confessions/:id/reject', async (req, res) => {
  try {
    await Confession.findByIdAndUpdate(req.params.id, { status: 'rejected' });
    res.json({ message: 'Rejected' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Analytics
router.get('/analytics', async (req, res) => {
  try {
    const totalPosts = await Confession.countDocuments();
    const pendingPosts = await Confession.countDocuments({ status: 'pending' });
    const totalReports = await Report.countDocuments();
    const mostLiked = await Confession.find({ status: 'approved' }).sort({ likes: -1 }).limit(5);
    
    res.json({ totalPosts, pendingPosts, totalReports, mostLiked });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete report (ignore)
router.delete('/reports/:id', async (req, res) => {
  try {
    await Report.findByIdAndDelete(req.params.id);
    res.json({ message: 'Report ignored' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
