const mongoose = require('mongoose');

const goalSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  career: { type: mongoose.Schema.Types.ObjectId, ref: 'Career', required: true },
  interests: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Interest' }],
  weaknesses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Weakness' }],
  experienceLevel: { type: String, enum: ['beginner', 'intermediate', 'advanced'], required: true },
  recommendedRoadmaps: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Roadmap' }],
}, { timestamps: true });

module.exports = mongoose.model('Goal', goalSchema);
