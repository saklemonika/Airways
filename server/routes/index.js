const router = require('express').Router();
const { protect, authorize } = require('../middleware/auth');
const auth = require('../controllers/authController');
const flight = require('../controllers/flightController');
const booking = require('../controllers/bookingController');
const admin = require('../controllers/adminController');

// Auth
router.post('/auth/register', auth.register);
router.post('/auth/login', auth.login);
router.get('/auth/me', protect, auth.me);

// Flights (public search, admin/staff manage)
router.get('/flights', flight.search);
router.get('/flights/all', protect, authorize('admin', 'staff'), flight.listAll);
router.get('/flights/:id', flight.getOne);
router.post('/flights', protect, authorize('admin', 'staff'), flight.create);
router.put('/flights/:id', protect, authorize('admin', 'staff'), flight.update);
router.delete('/flights/:id', protect, authorize('admin'), flight.remove);

// Bookings
router.post('/bookings', protect, booking.create);
router.get('/bookings/mine', protect, booking.mine);
router.get('/bookings/all', protect, authorize('admin', 'staff'), booking.all);
router.get('/bookings/pnr/:pnr', booking.pnr);
router.put('/bookings/:id/cancel', protect, booking.cancel);
router.put('/bookings/:id/checkin', protect, booking.checkIn);

// Admin: aircraft, crew, stats, users
const staff = [protect, authorize('admin', 'staff')];
const adminOnly = [protect, authorize('admin')];
router.get('/admin/stats', ...staff, admin.stats);
router.get('/admin/aircraft', ...staff, admin.aircraft.list);
router.post('/admin/aircraft', ...adminOnly, admin.aircraft.create);
router.put('/admin/aircraft/:id', ...adminOnly, admin.aircraft.update);
router.delete('/admin/aircraft/:id', ...adminOnly, admin.aircraft.remove);
router.get('/admin/crew', ...staff, admin.crew.list);
router.post('/admin/crew', ...adminOnly, admin.crew.create);
router.put('/admin/crew/:id', ...adminOnly, admin.crew.update);
router.delete('/admin/crew/:id', ...adminOnly, admin.crew.remove);
router.get('/admin/users', ...adminOnly, admin.users);
router.put('/admin/users/:id/role', ...adminOnly, admin.setRole);

module.exports = router;
