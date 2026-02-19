const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  confessionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Confession', required: true },
  content: { type: String, required: true, maxlength: 500 },
  anonymousId: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Comment', commentSchema);
