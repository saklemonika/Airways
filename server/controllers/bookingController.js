const Booking = require('../models/Booking');
const Flight = require('../models/Flight');

exports.create = async (req, res) => {
  try {
    const { flightId, passengers } = req.body;
    if (!passengers?.length) return res.status(400).json({ message: 'Add at least one passenger' });

    const flight = await Flight.findById(flightId);
    if (!flight || flight.status === 'cancelled') return res.status(404).json({ message: 'Flight unavailable' });
    if (new Date(flight.departure) < new Date()) return res.status(400).json({ message: 'Flight already departed' });

    const seats = passengers.map(p => p.seat);
    if (new Set(seats).size !== seats.length) return res.status(400).json({ message: 'Duplicate seats selected' });

    // Atomic seat lock: only succeeds if none of the seats are already booked
    const locked = await Flight.findOneAndUpdate(
      { _id: flightId, bookedSeats: { $not: { $elemMatch: { $in: seats } } } },
      { $push: { bookedSeats: { $each: seats } } },
      { new: true }
    );
    if (!locked) return res.status(409).json({ message: 'One or more seats were just taken. Pick other seats.' });

    let total = 0;
    const list = passengers.map(p => {
      const cls = p.class === 'business' ? 'business' : 'economy';
      total += cls === 'business' ? flight.businessPrice : flight.economyPrice;
      return { ...p, class: cls };
    });

    const booking = await Booking.create({
      user: req.user._id, flight: flightId, passengers: list, totalAmount: total, paymentStatus: 'paid',
    });
    res.status(201).json(await booking.populate('flight'));
  } catch (e) { res.status(400).json({ message: e.message }); }
};

exports.mine = async (req, res) => {
  res.json(await Booking.find({ user: req.user._id }).populate('flight').sort('-createdAt'));
};

exports.cancel = async (req, res) => {
  const b = await Booking.findById(req.params.id).populate('flight');
  if (!b) return res.status(404).json({ message: 'Booking not found' });
  const isOwner = b.user.toString() === req.user._id.toString();
  if (!isOwner && req.user.role === 'passenger') return res.status(403).json({ message: 'Access denied' });
  if (b.status === 'cancelled') return res.status(400).json({ message: 'Already cancelled' });
  if (new Date(b.flight.departure) < new Date()) return res.status(400).json({ message: 'Flight already departed' });

  b.status = 'cancelled';
  b.paymentStatus = 'refunded';
  await b.save();
  await Flight.findByIdAndUpdate(b.flight._id, { $pull: { bookedSeats: { $in: b.passengers.map(p => p.seat) } } });
  res.json(b);
};

exports.checkIn = async (req, res) => {
  const b = await Booking.findOne({ _id: req.params.id, user: req.user._id }).populate('flight');
  if (!b || b.status !== 'confirmed') return res.status(404).json({ message: 'Booking not found' });
  const hrs = (new Date(b.flight.departure) - new Date()) / 36e5;
  if (hrs > 48 || hrs < 1) return res.status(400).json({ message: 'Web check-in opens 48h and closes 1h before departure' });
  b.checkedIn = true;
  await b.save();
  res.json(b);
};

exports.pnr = async (req, res) => {
  const b = await Booking.findOne({ pnr: req.params.pnr.toUpperCase() }).populate('flight').populate('user', 'name email');
  if (!b) return res.status(404).json({ message: 'PNR not found' });
  res.json(b);
};

// staff/admin
exports.all = async (req, res) => {
  res.json(await Booking.find().populate('flight', 'flightNumber from to departure').populate('user', 'name email').sort('-createdAt'));
};
