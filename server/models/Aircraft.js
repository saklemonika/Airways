const mongoose = require('mongoose');
module.exports = mongoose.model('Aircraft', new mongoose.Schema({
  registration: { type: String, required: true, unique: true, uppercase: true }, // VT-ABC
  model: { type: String, required: true },           // Airbus A320
  rows: { type: Number, default: 20 },
  seatsPerRow: { type: Number, default: 6 },         // A-F
  businessRows: { type: Number, default: 3 },        // first N rows = business
  status: { type: String, enum: ['active', 'maintenance', 'retired'], default: 'active' },
}, { timestamps: true }));
