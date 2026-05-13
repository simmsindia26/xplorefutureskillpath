const mongoose = require('mongoose');

const enrollmentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  roadmapId: { type: mongoose.Schema.Types.ObjectId, ref: 'Roadmap', required: true },
  enrolledAt: { type: Date, default: Date.now },
  status: { type: String, enum: ['active', 'completed', 'dropped'], default: 'active' },
}, { timestamps: true });

enrollmentSchema.index({ userId: 1, roadmapId: 1 }, { unique: true });

module.exports = mongoose.model('Enrollment', enrollmentSchema);
