const mongoose = require('mongoose');

const milestoneSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  tasks: [{ type: String }],
  resources: [{ type: String }],
  deadline: { type: Date },
  order: { type: Number, required: true },
});

const roadmapSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  careers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Career' }],
  interests: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Interest' }],
  weaknesses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Weakness' }],
  difficulty: { type: String, enum: ['beginner', 'intermediate', 'advanced'], required: true },
  milestones: [milestoneSchema],
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  isCustom: { type: Boolean, default: false },
  endorsements: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Roadmap', roadmapSchema);
