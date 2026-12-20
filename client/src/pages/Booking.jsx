import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api, { errMsg } from '../api';
import SeatMap from '../components/SeatMap';
import { time, day, inr } from '../components/FlightCard';

export default function Booking() {
  const { id } = useParams();
  const [flight, setFlight] = useState(null);
  const [pax, setPax] = useState([]);              // [{seat, class, name, age, gender}]
  const [err, setErr] = useState('');
  const [done, setDone] = useState(null);

  useEffect(() => { api.get(`/flights/${id}`).then((r) => setFlight(r.data)).catch((e) => setErr(errMsg(e))); }, [id]);
  if (err && !flight) return <p className="page err">{err}</p>;
  if (!flight) return <p className="page">Loading…</p>;

  const toggle = (seat, cls) => {
    setPax((p) => p.find((x) => x.seat === seat) ? p.filter((x) => x.seat !== seat)
      : p.length >= 6 ? p : [...p, { seat, class: cls, name: '', age: '', gender: 'Male' }]);
  };
  const edit = (seat, k, v) => setPax((p) => p.map((x) => (x.seat === seat ? { ...x, [k]: v } : x)));
  const total = pax.reduce((s, p) => s + (p.class === 'business' ? flight.businessPrice : flight.economyPrice), 0);

  const confirm = async (e) => {
    e.preventDefault(); setErr('');
    try {
      const { data } = await api.post('/bookings', { flightId: id, passengers: pax.map((p) => ({ ...p, age: Number(p.age) })) });
      setDone(data);
    } catch (e) { setErr(errMsg(e)); api.get(`/flights/${id}`).then((r) => setFlight(r.data)); }
  };

  if (done) return (
    <div className="card auth">
      <h2>Booking confirmed</h2>
      <p>Your PNR</p><div className="pnr">{done.pnr}</div>
      <p>{flight.from.code} → {flight.to.code} · {day(flight.departure)} · {time(flight.departure)}</p>
      <p>Seats: {done.passengers.map((p) => p.seat).join(', ')} · Paid {inr(done.totalAmount)}</p>
      <Link className="btn" to="/my-bookings">View my trips</Link>
    </div>
  );

  return (
    <div className="page two-col">
      <div>
        <h2>{flight.from.city} → {flight.to.city}</h2>
        <p className="muted">{flight.flightNumber} · {day(flight.departure)} · {time(flight.departure)} · {flight.aircraft.model} · Gate {flight.gate || 'TBA'}</p>
        <SeatMap aircraft={flight.aircraft} booked={flight.bookedSeats} selected={pax.map((p) => p.seat)} onToggle={toggle} />
      </div>
      <form className="card" onSubmit={confirm}>
        <h3>Passengers (max 6)</h3>
        {pax.length === 0 && <p className="empty">Tap a seat to add a passenger.</p>}
        {pax.map((p) => (
          <fieldset key={p.seat}>
            <legend>Seat {p.seat} · {p.class}</legend>
            <input placeholder="Full name" required value={p.name} onChange={(e) => edit(p.seat, 'name', e.target.value)} />
            <div className="row">
              <input type="number" min="0" max="110" placeholder="Age" required value={p.age} onChange={(e) => edit(p.seat, 'age', e.target.value)} />
              <select value={p.gender} onChange={(e) => edit(p.seat, 'gender', e.target.value)}><option>Male</option><option>Female</option><option>Other</option></select>
            </div>
          </fieldset>
        ))}
        <div className="row between total"><span>Total</span><b>{inr(total)}</b></div>
        {err && <p className="err">{err}</p>}
        <button className="btn big" disabled={!pax.length}>Pay {inr(total)} &amp; confirm</button>
        <small className="hint">Payment is simulated in this demo. Plug in Razorpay/Stripe in bookingController.</small>
      </form>
    </div>
  );
}
