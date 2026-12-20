import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const isStaff = user && ['admin', 'staff'].includes(user.role);
  return (
    <header className="nav">
      <Link to="/" className="brand">Skyline<span>Airways</span></Link>
      <nav>
        <NavLink to="/flights">Flights</NavLink>
        <NavLink to="/pnr">PNR status</NavLink>
        {user && <NavLink to="/my-bookings">My trips</NavLink>}
        {isStaff && <NavLink to="/admin">Operations</NavLink>}
      </nav>
      <div className="nav-user">
        {user ? (
          <>
            <span>{user.name} <small>({user.role})</small></span>
            <button className="btn ghost" onClick={() => { logout(); nav('/'); }}>Log out</button>
          </>
        ) : (
          <>
            <Link className="btn ghost" to="/login">Log in</Link>
            <Link className="btn" to="/register">Sign up</Link>
          </>
        )}
      </div>
    </header>
  );
}
