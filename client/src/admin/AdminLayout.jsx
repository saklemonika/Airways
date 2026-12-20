import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../AuthContext';

export default function AdminLayout() {
  const { user } = useAuth();
  return (
    <div className="admin">
      <aside>
        <NavLink end to="/admin">Dashboard</NavLink>
        <NavLink to="/admin/flights">Flights</NavLink>
        <NavLink to="/admin/aircraft">Aircraft</NavLink>
        <NavLink to="/admin/crew">Crew</NavLink>
        <NavLink to="/admin/bookings">Bookings</NavLink>
        {user.role === 'admin' && <NavLink to="/admin/users">Users</NavLink>}
      </aside>
      <section><Outlet /></section>
    </div>
  );
}
