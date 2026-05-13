
const mongoose = require('mongoose');

const careerSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  description: { type: String, required: true },
  icon: { type: String, default: '' },

  eligibleStreams: [String],

  minimumMarks: {
    type: Number,
    default: 0,
  },

  requiredSubjects: [String],

  entranceExams: [String],

  budgetRange: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium',
  },

  stateQuotas: [String],

  reservationCategories: [String],

  universityRules: [
    {
      university: String,
      rule: String,
    },
  ],

  streamSwitchAllowed: {
    type: Boolean,
    default: false,
  },

  alternativeStreams: [String],

}, { timestamps: true });

module.exports = mongoose.model('Career', careerSchema);