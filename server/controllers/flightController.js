const Flight = require('../models/Flight');

// GET /api/flights?from=DEL&to=BOM&date=2026-12-20
exports.search = async (req, res) => {
  const { from, to, date } = req.query;
  const q = { status: { $ne: 'cancelled' } };
  if (from) q['from.code'] = from.toUpperCase();
  if (to) q['to.code'] = to.toUpperCase();
  if (date) {
    const start = new Date(date); start.setHours(0, 0, 0, 0);
    const end = new Date(start); end.setDate(end.getDate() + 1);
    q.departure = { $gte: start, $lt: end };
  } else q.departure = { $gte: new Date() };
  const flights = await Flight.find(q).populate('aircraft', 'model rows seatsPerRow').sort('departure');
  res.json(flights);
};

exports.getOne = async (req, res) => {
  const f = await Flight.findById(req.params.id).populate('aircraft').populate('crew');
  if (!f) return res.status(404).json({ message: 'Flight not found' });
  res.json(f);
};

exports.create = async (req, res) => {
  try { res.status(201).json(await Flight.create(req.body)); }
  catch (e) { res.status(400).json({ message: e.message }); }
};

exports.update = async (req, res) => {
  const f = await Flight.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!f) return res.status(404).json({ message: 'Flight not found' });
  res.json(f);
};

exports.remove = async (req, res) => {
  await Flight.findByIdAndDelete(req.params.id);
  res.json({ message: 'Flight deleted' });
};

exports.listAll = async (req, res) => {
  res.json(await Flight.find().populate('aircraft', 'model registration').sort('-departure'));
};
