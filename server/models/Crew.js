const mongoose = require('mongoose');
module.exports = mongoose.model('Crew', new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, enum: ['Pilot', 'Co-Pilot', 'Cabin Crew', 'Engineer'], required: true },
  licenseNo: String,
  experienceYears: { type: Number, default: 0 },
  available: { type: Boolean, default: true },
}, { timestamps: true }));
