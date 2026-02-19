const express = require('express');
const router = express.Router();
const Confession = require('../models/Confession');
const Comment = require('../models/Comment');
const Report = require('../models/Report');
const { detectSpam } = require('../utils/spamDetection');
const { sanitizeInput, containsToxicContent } = require('../utils/sanitize');
const { postLimiter, commentLimiter, likeLimiter, reportLimiter } = require('../utils/rateLimiter');
const { paginate } = require('../utils/pagination');

// Get all confessions with pagination
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const { skip } = paginate(page, limit);
    
    const confessions = await Confession.find({ status: 'approved' })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
    
    const total = await Confession.countDocuments({ status: 'approved' });
    
    res.json({ 
      confessions, 
      pagination: { 
        page, 
        limit, 
        total, 
        pages: Math.ceil(total / limit) 
      } 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create confession
router.post('/', postLimiter, async (req, res) => {
  try {
    let { content, anonymousId } = req.body;
    
    if (!content || content.trim().length === 0) {
      return res.status(400).json({ error: 'Content cannot be empty' });
    }
    
    if (!anonymousId || !anonymousId.startsWith('Ghost_')) {
      return res.status(400).json({ error: 'Invalid anonymous ID' });
    }
    
    // Sanitize input
    content = sanitizeInput(content);
    
    // Check for toxic content
    if (containsToxicContent(content)) {
      return res.status(400).json({ error: 'Content contains inappropriate language' });
    }
    
    // Spam detection
    const isSpam = detectSpam(content);
    const status = isSpam ? 'pending' : 'approved';
    
    const confession = await Confession.create({ content, anonymousId, status });
    
    if (status === 'approved') {
      req.io.emit('new_confession', confession);
    }
    
    res.status(201).json(confession);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Like confession
router.post('/:id/like', likeLimiter, async (req, res) => {
  try {
    const { anonymousId } = req.body;
    const confession = await Confession.findById(req.params.id);
    
    if (confession.likedBy.includes(anonymousId)) {
      confession.likes -= 1;
      confession.likedBy = confession.likedBy.filter(id => id !== anonymousId);
    } else {
      confession.likes += 1;
      confession.likedBy.push(anonymousId);
    }
    
    await confession.save();
    req.io.emit('like_updated', { id: confession._id, likes: confession.likes });
    res.json(confession);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get comments with limit
router.get('/:id/comments', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 5;
    const comments = await Comment.find({ confessionId: req.params.id })
      .sort({ createdAt: -1 })
      .limit(limit);
    res.json(comments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add comment
router.post('/:id/comments', commentLimiter, async (req, res) => {
  try {
    let { content, anonymousId } = req.body;
    
    if (!content || content.trim().length === 0) {
      return res.status(400).json({ error: 'Comment cannot be empty' });
    }
    
    if (!anonymousId || !anonymousId.startsWith('Ghost_')) {
      return res.status(400).json({ error: 'Invalid anonymous ID' });
    }
    
    // Sanitize input
    content = sanitizeInput(content);
    
    // Check for toxic content
    if (containsToxicContent(content)) {
      return res.status(400).json({ error: 'Comment contains inappropriate language' });
    }
    
    const comment = await Comment.create({ confessionId: req.params.id, content, anonymousId });
    req.io.emit('new_comment', { confessionId: req.params.id, comment });
    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Report confession
router.post('/:id/report', reportLimiter, async (req, res) => {
  try {
    const { reason, reportedBy } = req.body;
    await Report.create({ confessionId: req.params.id, reason, reportedBy });
    const confession = await Confession.findByIdAndUpdate(
      req.params.id, 
      { $inc: { reportCount: 1 } },
      { new: true }
    );
    
    // Auto-hide if too many reports
    if (confession.reportCount >= 5 && confession.status === 'approved') {
      confession.status = 'pending';
      await confession.save();
      req.io.emit('delete_post', req.params.id);
    }
    
    res.json({ message: 'Report submitted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete confession (admin)
router.delete('/:id', async (req, res) => {
  try {
    await Confession.findByIdAndDelete(req.params.id);
    await Comment.deleteMany({ confessionId: req.params.id });
    req.io.emit('delete_post', req.params.id);
    res.json({ message: 'Deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
