import { useEffect, useState } from 'react';
import api, { errMsg } from '../api';
import { AIRPORTS } from '../pages/Home';
import { time, day, inr } from '../components/FlightCard';

const blank = { flightNumber: '', from: 'DEL', to: 'BOM', departure: '', arrival: '', aircraft: '', economyPrice: 5000, businessPrice: 12000, gate: '' };

export default function AdminFlights() {
  const [flights, setFlights] = useState([]);
  const [aircraft, setAircraft] = useState([]);
  const [crew, setCrew] = useState([]);
  const [f, setF] = useState(blank);
  const [crewSel, setCrewSel] = useState([]);
  const [err, setErr] = useState('');

  const load = () => api.get('/flights/all').then((r) => setFlights(r.data));
  useEffect(() => {
    load();
    api.get('/admin/aircraft').then((r) => { setAircraft(r.data.filter((a) => a.status === 'active')); setF((x) => ({ ...x, aircraft: r.data[0]?._id || '' })); });
    api.get('/admin/crew').then((r) => setCrew(r.data));
  }, []);

  const city = (c) => AIRPORTS.find(([k]) => k === c)[1];
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault(); setErr('');
    if (f.from === f.to) return setErr('Origin and destination must differ');
    if (new Date(f.arrival) <= new Date(f.departure)) return setErr('Arrival must be after departure');
    try {
      await api.post('/flights', { ...f, from: { code: f.from, city: city(f.from) }, to: { code: f.to, city: city(f.to) }, crew: crewSel });
      setF({ ...blank, aircraft: f.aircraft }); setCrewSel([]); load();
    } catch (e) { setErr(errMsg(e)); }
  };
  const setStatus = async (id, status) => { await api.put(`/flights/${id}`, { status }); load(); };
  const del = async (id) => { if (confirm('Delete flight?')) { try { await api.delete(`/flights/${id}`); load(); } catch (e) { setErr(errMsg(e)); } } };

  return (
    <>
      <h2>Flight schedule</h2>
      <form className="inline-form" onSubmit={submit}>
        <label>Flight no.<input required value={f.flightNumber} onChange={set('flightNumber')} /></label>
        <label>From<select value={f.from} onChange={set('from')}>{AIRPORTS.map(([c]) => <option key={c}>{c}</option>)}</select></label>
        <label>To<select value={f.to} onChange={set('to')}>{AIRPORTS.map(([c]) => <option key={c}>{c}</option>)}</select></label>
        <label>Departure<input type="datetime-local" required value={f.departure} onChange={set('departure')} /></label>
        <label>Arrival<input type="datetime-local" required value={f.arrival} onChange={set('arrival')} /></label>
        <label>Aircraft<select value={f.aircraft} onChange={set('aircraft')}>{aircraft.map((a) => <option key={a._id} value={a._id}>{a.registration} · {a.model}</option>)}</select></label>
        <label>Economy ₹<input type="number" required value={f.economyPrice} onChange={set('economyPrice')} /></label>
        <label>Business ₹<input type="number" required value={f.businessPrice} onChange={set('businessPrice')} /></label>
        <label>Gate<input value={f.gate} onChange={set('gate')} /></label>
        <label>Crew (hold Ctrl)
          <select multiple value={crewSel} onChange={(e) => setCrewSel([...e.target.selectedOptions].map((o) => o.value))}>
            {crew.filter((c) => c.available).map((c) => <option key={c._id} value={c._id}>{c.name} ({c.role})</option>)}
          </select>
        </label>
        <button className="btn">Schedule flight</button>
      </form>
      {err && <p className="err">{err}</p>}
      <table>
        <thead><tr><th>Flight</th><th>Route</th><th>Departs</th><th>Fare</th><th>Booked</th><th>Status</th><th /></tr></thead>
        <tbody>
          {flights.map((x) => (
            <tr key={x._id}>
              <td>{x.flightNumber}</td><td>{x.from.code} → {x.to.code}</td>
              <td>{day(x.departure)} {time(x.departure)}</td><td>{inr(x.economyPrice)}</td><td>{x.bookedSeats.length}</td>
              <td><select value={x.status} onChange={(e) => setStatus(x._id, e.target.value)}>
                {['scheduled', 'delayed', 'departed', 'arrived', 'cancelled'].map((s) => <option key={s}>{s}</option>)}</select></td>
              <td><button className="link danger" onClick={() => del(x._id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
