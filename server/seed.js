require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Aircraft = require('./models/Aircraft');
const Crew = require('./models/Crew');
const Flight = require('./models/Flight');

const airports = {
  DEL: 'Delhi', BOM: 'Mumbai', BLR: 'Bengaluru', HYD: 'Hyderabad', CCU: 'Kolkata', JLR: 'Jabalpur',
};

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Promise.all([User.deleteMany(), Aircraft.deleteMany(), Crew.deleteMany(), Flight.deleteMany()]);

  await User.create([
    { name: 'Admin', email: 'admin@airline.com', password: 'admin123', role: 'admin' },
    { name: 'Staff', email: 'staff@airline.com', password: 'staff123', role: 'staff' },
    { name: 'Demo Passenger', email: 'user@airline.com', password: 'user123', role: 'passenger' },
  ]);

  const planes = await Aircraft.create([
    { registration: 'VT-AIR', model: 'Airbus A320', rows: 25, seatsPerRow: 6, businessRows: 3 },
    { registration: 'VT-SKY', model: 'Boeing 737-800', rows: 28, seatsPerRow: 6, businessRows: 4 },
    { registration: 'VT-JET', model: 'ATR 72', rows: 18, seatsPerRow: 4, businessRows: 0 },
  ]);

  const crew = await Crew.create([
    { name: 'Capt. Arjun Mehta', role: 'Pilot', licenseNo: 'ATPL-1021', experienceYears: 14 },
    { name: 'F/O Riya Sharma', role: 'Co-Pilot', licenseNo: 'CPL-3342', experienceYears: 5 },
    { name: 'Neha Verma', role: 'Cabin Crew', experienceYears: 4 },
    { name: 'Karan Singh', role: 'Cabin Crew', experienceYears: 2 },
  ]);

  const routes = [['DEL', 'BOM', 5200, 12500], ['BOM', 'DEL', 5100, 12200], ['DEL', 'BLR', 6100, 14000],
    ['BLR', 'HYD', 2800, 7000], ['DEL', 'JLR', 4300, 9800], ['BOM', 'CCU', 6500, 15000], ['HYD', 'DEL', 5600, 13000]];

  const flights = [];
  for (let d = 1; d <= 10; d++) {
    routes.forEach(([from, to, eco, biz], i) => {
      const dep = new Date(); dep.setDate(dep.getDate() + d); dep.setHours(5 + ((i * 3 + d) % 16), (i % 2) * 30, 0, 0);
      const arr = new Date(dep.getTime() + (90 + (i % 3) * 30) * 60000);
      flights.push({
        flightNumber: `AI${100 + i * 7 + d}`, from: { code: from, city: airports[from] }, to: { code: to, city: airports[to] },
        departure: dep, arrival: arr, aircraft: planes[i % 3]._id, crew: crew.map(c => c._id),
        economyPrice: eco, businessPrice: biz, gate: `G${(i % 9) + 1}`,
      });
    });
  }
  await Flight.create(flights);
  console.log('Seeded. Logins: admin@airline.com/admin123, staff@airline.com/staff123, user@airline.com/user123');
  process.exit();
})();
