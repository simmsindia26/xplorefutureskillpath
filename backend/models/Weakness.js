const mongoose = require('mongoose');

const weaknessSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  category: { type: String, required: true, trim: true },
}, { timestamps: true });

module.exports = mongoose.model('Weakness', weaknessSchema);
