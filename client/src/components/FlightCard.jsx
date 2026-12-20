import { Link } from 'react-router-dom';
export const time = (d) => new Date(d).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
export const day = (d) => new Date(d).toLocaleDateString([], { weekday: 'short', day: 'numeric', month: 'short' });
export const duration = (a, b) => { const m = Math.round((new Date(b) - new Date(a)) / 60000); return `${Math.floor(m / 60)}h ${m % 60}m`; };
export const inr = (n) => '₹' + Number(n).toLocaleString('en-IN');

export default function FlightCard({ f }) {
  const total = f.aircraft ? f.aircraft.rows * f.aircraft.seatsPerRow : 0;
  const left = total - (f.bookedSeats?.length || 0);
  return (
    <article className="flight">
      <div className="f-code"><b>{f.flightNumber}</b><small>{f.aircraft?.model}</small></div>
      <div className="f-leg"><strong>{time(f.departure)}</strong><span>{f.from.code} · {f.from.city}</span></div>
      <div className="f-mid"><small>{duration(f.departure, f.arrival)}</small><hr /><small>{day(f.departure)}</small></div>
      <div className="f-leg"><strong>{time(f.arrival)}</strong><span>{f.to.code} · {f.to.city}</span></div>
      <div className="f-price">
        <b>{inr(f.economyPrice)}</b>
        <small>{f.status !== 'scheduled' ? f.status : `${left} seats left`}</small>
        <Link className="btn" to={`/book/${f._id}`}>Select seats</Link>
      </div>
    </article>
  );
}
