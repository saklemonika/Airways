import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Protected from './components/Protected';
import Home from './pages/Home';
import Flights from './pages/Flights';
import Login from './pages/Login';
import Register from './pages/Register';
import Booking from './pages/Booking';
import MyBookings from './pages/MyBookings';
import PnrStatus from './pages/PnrStatus';
import AdminLayout from './admin/AdminLayout';
import Dashboard from './admin/Dashboard';
import AdminFlights from './admin/AdminFlights';
import AdminAircraft from './admin/AdminAircraft';
import AdminCrew from './admin/AdminCrew';
import AdminBookings from './admin/AdminBookings';
import AdminUsers from './admin/AdminUsers';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/flights" element={<Flights />} />
          <Route path="/pnr" element={<PnrStatus />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/book/:id" element={<Protected><Booking /></Protected>} />
          <Route path="/my-bookings" element={<Protected><MyBookings /></Protected>} />
          <Route path="/admin" element={<Protected roles={['admin', 'staff']}><AdminLayout /></Protected>}>
            <Route index element={<Dashboard />} />
            <Route path="flights" element={<AdminFlights />} />
            <Route path="aircraft" element={<AdminAircraft />} />
            <Route path="crew" element={<AdminCrew />} />
            <Route path="bookings" element={<AdminBookings />} />
            <Route path="users" element={<Protected roles={['admin']}><AdminUsers /></Protected>} />
          </Route>
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </>
  );
}
