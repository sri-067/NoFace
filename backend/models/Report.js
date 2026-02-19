const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  confessionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Confession', required: true },
  reason: { type: String, required: true },
  reportedBy: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Report', reportSchema);
