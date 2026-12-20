import { useState } from 'react';
import api, { errMsg } from '../api';
import { time, day } from '../components/FlightCard';

export default function PnrStatus() {
  const [pnr, setPnr] = useState('');
  const [b, setB] = useState(null);
  const [err, setErr] = useState('');
  const find = async (e) => {
    e.preventDefault(); setErr(''); setB(null);
    try { setB((await api.get(`/bookings/pnr/${pnr.trim()}`)).data); } catch (e) { setErr(errMsg(e)); }
  };
  return (
    <div className="page narrow">
      <h2>PNR status</h2>
      <form className="row" onSubmit={find}>
        <input placeholder="e.g. K3XQ9A" value={pnr} onChange={(e) => setPnr(e.target.value)} required />
        <button className="btn">Check</button>
      </form>
      {err && <p className="err">{err}</p>}
      {b && (
        <div className="card">
          <div className="pnr small">{b.pnr}</div>
          <p><b>{b.flight.from.city} → {b.flight.to.city}</b> · {b.flight.flightNumber}</p>
          <p>{day(b.flight.departure)} · {time(b.flight.departure)} · Flight {b.flight.status}</p>
          <p>Booking {b.status} · Gate {b.flight.gate || 'TBA'}</p>
          <ul>{b.passengers.map((p) => <li key={p.seat}>{p.name} — seat {p.seat} ({p.class})</li>)}</ul>
        </div>
      )}
    </div>
  );
}
