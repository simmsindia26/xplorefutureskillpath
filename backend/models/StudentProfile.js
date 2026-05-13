const mongoose = require('mongoose');

const studentProfileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },

  currentStream: {
    type: String,
    enum: ['Science', 'Commerce', 'Arts', 'Diploma', 'Vocational'],
    required: true,
  },

  marks: {
    type: Number,
    required: true,
  },

  subjects: [String],

  skills: [String],

  budgetRange: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
  },

  state: String,

  reservationCategory: {
    type: String,
    enum: ['General', 'OBC', 'SC', 'ST', 'EWS'],
  },

  entranceExams: [String],

}, { timestamps: true });

module.exports = mongoose.model('StudentProfile', studentProfileSchema);