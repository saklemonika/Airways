# Skyline Airways – Airline Management System (MERN)

## Features
**Passenger:** register/login (JWT) · search flights (route + date) · interactive seat map (economy/business) · multi-passenger booking · PNR · web check-in (48h–1h window) · cancel + refund · public PNR status
**Staff:** dashboard, view flights/bookings/aircraft/crew, schedule flights, update status (delayed/cancelled…), cancel bookings
**Admin:** everything above + aircraft fleet CRUD, crew roster CRUD, delete flights, user role management
**Backend safety:** bcrypt passwords, role-based middleware, atomic seat locking (no double booking)

## Setup
Prerequisites: Node 18+, MongoDB running locally (or Atlas URI in `server/.env`)

```bash
# 1. Backend
cd server
npm install
npm run seed      # creates demo data + users
npm run dev       # http://localhost:5000

# 2. Frontend (new terminal)
cd client
npm install
npm run dev       # http://localhost:5173
```

## Demo logins
| Role | Email | Password |
|---|---|---|
| Admin | admin@airline.com | admin123 |
| Staff | staff@airline.com | staff123 |
| Passenger | user@airline.com | user123 |

## API summary
| Method | Route | Access |
|---|---|---|
| POST | /api/auth/register, /api/auth/login | public |
| GET | /api/flights?from=&to=&date= | public |
| POST/PUT | /api/flights | staff/admin |
| DELETE | /api/flights/:id | admin |
| POST | /api/bookings | logged in |
| GET | /api/bookings/mine · /pnr/:pnr | logged in / public |
| PUT | /api/bookings/:id/cancel · /checkin | owner (cancel also staff) |
| GET | /api/admin/stats, /aircraft, /crew | staff/admin |
| POST/PUT/DELETE | /api/admin/aircraft, /crew | admin |

## Ideas to extend
Razorpay/Stripe payments · email/SMS tickets (Nodemailer) · PDF boarding pass · baggage & meals add-ons · round-trip search · loyalty points.

# Airways