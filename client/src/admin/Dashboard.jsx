import { useEffect, useState } from 'react';
import api from '../api';
import { inr } from '../components/FlightCard';

export default function Dashboard() {
  const [s, setS] = useState(null);
  useEffect(() => { api.get('/admin/stats').then((r) => setS(r.data)); }, []);
  if (!s) return <p>Loading…</p>;
  const cards = [['Revenue', inr(s.revenue)], ['Confirmed bookings', s.bookings], ['Flights', s.flights],
    ['Aircraft', s.aircraft], ['Crew', s.crew], ['Passengers', s.passengers]];
  return (
    <>
      <h2>Operations overview</h2>
      <div className="stats">{cards.map(([k, v]) => <div className="stat" key={k}><b>{v}</b><span>{k}</span></div>)}</div>
      <h3>Busiest routes</h3>
      <table>
        <thead><tr><th>Route</th><th>Bookings</th><th>Revenue</th></tr></thead>
        <tbody>
          {s.topRoutes.map((r) => <tr key={r._id.from + r._id.to}><td>{r._id.from} → {r._id.to}</td><td>{r.bookings}</td><td>{inr(r.revenue)}</td></tr>)}
          {!s.topRoutes.length && <tr><td colSpan="3">No bookings yet.</td></tr>}
        </tbody>
      </table>
    </>
  );
}
