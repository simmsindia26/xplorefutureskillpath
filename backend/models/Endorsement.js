const mongoose = require('mongoose');

const endorsementSchema = new mongoose.Schema({
  fromUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  toUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  roadmapId: { type: mongoose.Schema.Types.ObjectId, ref: 'Roadmap', required: true },
  milestoneId: { type: mongoose.Schema.Types.ObjectId, required: true },
  message: { type: String, maxlength: 500 },
}, { timestamps: true });

endorsementSchema.index({ fromUserId: 1, toUserId: 1, milestoneId: 1 }, { unique: true });

module.exports = mongoose.model('Endorsement', endorsementSchema);
