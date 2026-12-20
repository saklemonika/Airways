const mongoose = require('mongoose');
const bookingSchema = new mongoose.Schema({
  pnr: { type: String, unique: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  flight: { type: mongoose.Schema.Types.ObjectId, ref: 'Flight', required: true },
  passengers: [{
    name: { type: String, required: true },
    age: { type: Number, required: true },
    gender: { type: String, enum: ['Male', 'Female', 'Other'] },
    seat: { type: String, required: true },
    class: { type: String, enum: ['economy', 'business'], default: 'economy' },
  }],
  totalAmount: { type: Number, required: true },
  paymentStatus: { type: String, enum: ['pending', 'paid', 'refunded'], default: 'paid' },
  status: { type: String, enum: ['confirmed', 'cancelled'], default: 'confirmed' },
  checkedIn: { type: Boolean, default: false },
}, { timestamps: true });

bookingSchema.pre('save', function (next) {
  if (!this.pnr) this.pnr = Math.random().toString(36).substring(2, 8).toUpperCase();
  next();
});
module.exports = mongoose.model('Booking', bookingSchema);
