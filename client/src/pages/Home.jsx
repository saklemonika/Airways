import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export const AIRPORTS = [
  ['DEL', 'Delhi'], ['BOM', 'Mumbai'], ['BLR', 'Bengaluru'], ['HYD', 'Hyderabad'], ['CCU', 'Kolkata'], ['JLR', 'Jabalpur'],
];

export default function Home() {
  const nav = useNavigate();
  const [f, setF] = useState({ from: 'DEL', to: 'BOM', date: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const swap = () => setF({ ...f, from: f.to, to: f.from });
  const go = (e) => { e.preventDefault(); nav(`/flights?${new URLSearchParams(f)}`); };

  return (
    <>
      <section className="hero">
        <h1>Where are you flying next?</h1>
        <p>Pick a route, choose your exact seat, get your PNR in seconds.</p>
        <form className="search" onSubmit={go}>
          <label>From
            <select value={f.from} onChange={set('from')}>{AIRPORTS.map(([c, n]) => <option key={c} value={c}>{n} ({c})</option>)}</select>
          </label>
          <button type="button" className="swap" onClick={swap} aria-label="Swap airports">⇄</button>
          <label>To
            <select value={f.to} onChange={set('to')}>{AIRPORTS.map(([c, n]) => <option key={c} value={c}>{n} ({c})</option>)}</select>
          </label>
          <label>Date
            <input type="date" value={f.date} min={new Date().toISOString().slice(0, 10)} onChange={set('date')} />
          </label>
          <button className="btn big">Search flights</button>
        </form>
      </section>
      <section className="tiles">
        <Link to="/flights" className="tile"><h3>All departures</h3><p>See every upcoming flight across the network.</p></Link>
        <Link to="/pnr" className="tile"><h3>Check PNR status</h3><p>Look up a booking with just your 6-letter PNR.</p></Link>
        <Link to="/my-bookings" className="tile"><h3>Manage trips</h3><p>Web check-in opens 48 hours before departure.</p></Link>
      </section>
    </>
  );
}
