const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  roadmapId: { type: mongoose.Schema.Types.ObjectId, ref: 'Roadmap', required: true },
  completedMilestones: [{ type: mongoose.Schema.Types.ObjectId }],
  evidence: [{
    milestoneId: { type: mongoose.Schema.Types.ObjectId },
    type: { type: String, enum: ['link', 'document'] },
    url: { type: String },
    uploadedAt: { type: Date, default: Date.now },
  }],
  progressPercentage: { type: Number, default: 0 },
}, { timestamps: true });

progressSchema.index({ userId: 1, roadmapId: 1 }, { unique: true });

module.exports = mongoose.model('Progress', progressSchema);
