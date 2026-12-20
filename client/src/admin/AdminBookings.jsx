import { useEffect, useState } from 'react';
import api, { errMsg } from '../api';
import { day, time, inr } from '../components/FlightCard';

export default function AdminBookings() {
  const [rows, setRows] = useState([]);
  const [q, setQ] = useState('');
  const [err, setErr] = useState('');
  const load = () => api.get('/bookings/all').then((r) => setRows(r.data));
  useEffect(() => { load(); }, []);
  const cancel = async (id) => { try { await api.put(`/bookings/${id}/cancel`); load(); } catch (e) { setErr(errMsg(e)); } };
  const shown = rows.filter((b) => (b.pnr + b.user?.name + b.user?.email).toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <h2>All bookings</h2>
      <input placeholder="Search PNR, name or email" value={q} onChange={(e) => setQ(e.target.value)} />
      {err && <p className="err">{err}</p>}
      <table>
        <thead><tr><th>PNR</th><th>Passenger</th><th>Flight</th><th>Departs</th><th>Amount</th><th>Status</th><th /></tr></thead>
        <tbody>
          {shown.map((b) => (
            <tr key={b._id}>
              <td>{b.pnr}</td><td>{b.user?.name}<br /><small>{b.user?.email}</small></td>
              <td>{b.flight?.flightNumber} {b.flight?.from.code}→{b.flight?.to.code}</td>
              <td>{b.flight && `${day(b.flight.departure)} ${time(b.flight.departure)}`}</td>
              <td>{inr(b.totalAmount)}</td><td>{b.status}</td>
              <td>{b.status === 'confirmed' && <button className="link danger" onClick={() => cancel(b._id)}>Cancel</button>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
