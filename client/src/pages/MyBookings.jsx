import { useEffect, useState } from 'react';
import api, { errMsg } from '../api';
import { time, day, inr } from '../components/FlightCard';

export default function MyBookings() {
  const [list, setList] = useState(null);
  const [msg, setMsg] = useState('');
  const load = () => api.get('/bookings/mine').then((r) => setList(r.data));
  useEffect(() => { load(); }, []);

  const act = async (id, what) => {
    if (what === 'cancel' && !confirm('Cancel this booking? Amount will be refunded.')) return;
    try { await api.put(`/bookings/${id}/${what}`); setMsg(''); load(); } catch (e) { setMsg(errMsg(e)); }
  };

  return (
    <div className="page">
      <h2>My trips</h2>
      {msg && <p className="err">{msg}</p>}
      {list?.length === 0 && <p className="empty">No bookings yet. Search a flight to get started.</p>}
      {list?.map((b) => (
        <article key={b._id} className={`ticket ${b.status}`}>
          <div>
            <div className="pnr small">{b.pnr}</div>
            <b>{b.flight.from.code} → {b.flight.to.code}</b> · {b.flight.flightNumber}
            <p className="muted">{day(b.flight.departure)} · {time(b.flight.departure)} · Seats {b.passengers.map((p) => p.seat).join(', ')}</p>
            <p className="muted">{b.passengers.map((p) => p.name).join(', ')}</p>
          </div>
          <div className="ticket-side">
            <b>{inr(b.totalAmount)}</b>
            <span className={`tag ${b.status}`}>{b.status === 'cancelled' ? 'Cancelled · refunded' : b.checkedIn ? 'Checked in' : 'Confirmed'}</span>
            {b.status === 'confirmed' && (
              <div className="row">
                {!b.checkedIn && <button className="btn ghost" onClick={() => act(b._id, 'checkin')}>Check in</button>}
                <button className="btn danger" onClick={() => act(b._id, 'cancel')}>Cancel</button>
              </div>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
