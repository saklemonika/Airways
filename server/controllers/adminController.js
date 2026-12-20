const Aircraft = require('../models/Aircraft');
const Crew = require('../models/Crew');
const Flight = require('../models/Flight');
const Booking = require('../models/Booking');
const User = require('../models/User');

// generic CRUD factory
const crud = (Model) => ({
  list: async (_q, res) => res.json(await Model.find().sort('-createdAt')),
  create: async (req, res) => { try { res.status(201).json(await Model.create(req.body)); } catch (e) { res.status(400).json({ message: e.message }); } },
  update: async (req, res) => { const d = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }); d ? res.json(d) : res.status(404).json({ message: 'Not found' }); },
  remove: async (req, res) => { await Model.findByIdAndDelete(req.params.id); res.json({ message: 'Deleted' }); },
});
exports.aircraft = crud(Aircraft);
exports.crew = crud(Crew);

exports.stats = async (_req, res) => {
  const [flights, aircraft, crew, passengers, bookings, revenueAgg] = await Promise.all([
    Flight.countDocuments(), Aircraft.countDocuments(), Crew.countDocuments(),
    User.countDocuments({ role: 'passenger' }), Booking.countDocuments({ status: 'confirmed' }),
    Booking.aggregate([{ $match: { status: 'confirmed' } }, { $group: { _id: null, total: { $sum: '$totalAmount' } } }]),
  ]);
  const topRoutes = await Booking.aggregate([
    { $match: { status: 'confirmed' } },
    { $lookup: { from: 'flights', localField: 'flight', foreignField: '_id', as: 'f' } },
    { $unwind: '$f' },
    { $group: { _id: { from: '$f.from.code', to: '$f.to.code' }, bookings: { $sum: 1 }, revenue: { $sum: '$totalAmount' } } },
    { $sort: { bookings: -1 } }, { $limit: 5 },
  ]);
  res.json({ flights, aircraft, crew, passengers, bookings, revenue: revenueAgg[0]?.total || 0, topRoutes });
};

exports.users = async (_q, res) => res.json(await User.find().sort('-createdAt'));
exports.setRole = async (req, res) => {
  const u = await User.findByIdAndUpdate(req.params.id, { role: req.body.role }, { new: true });
  res.json(u);
};
