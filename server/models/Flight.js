const mongoose = require('mongoose');
const flightSchema = new mongoose.Schema({
  flightNumber: { type: String, required: true, uppercase: true },
  from: { code: { type: String, required: true, uppercase: true }, city: { type: String, required: true } },
  to:   { code: { type: String, required: true, uppercase: true }, city: { type: String, required: true } },
  departure: { type: Date, required: true },
  arrival: { type: Date, required: true },
  aircraft: { type: mongoose.Schema.Types.ObjectId, ref: 'Aircraft', required: true },
  crew: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Crew' }],
  economyPrice: { type: Number, required: true },
  businessPrice: { type: Number, required: true },
  bookedSeats: [String],                       // ["1A","2B"]
  status: { type: String, enum: ['scheduled', 'delayed', 'departed', 'arrived', 'cancelled'], default: 'scheduled' },
  gate: String,
}, { timestamps: true });
flightSchema.index({ 'from.code': 1, 'to.code': 1, departure: 1 });
module.exports = mongoose.model('Flight', flightSchema);
