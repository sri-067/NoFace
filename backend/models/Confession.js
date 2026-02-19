const mongoose = require('mongoose');

const confessionSchema = new mongoose.Schema({
  content: { type: String, required: true, maxlength: 1000 },
  anonymousId: { type: String, required: true },
  likes: { type: Number, default: 0 },
  likedBy: [{ type: String }],
  status: { type: String, enum: ['approved', 'pending', 'rejected'], default: 'approved' },
  reportCount: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Confession', confessionSchema);
