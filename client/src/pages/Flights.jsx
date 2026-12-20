import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api, { errMsg } from '../api';
import FlightCard from '../components/FlightCard';

export default function Flights() {
  const [params] = useSearchParams();
  const [flights, setFlights] = useState(null);
  const [error, setError] = useState('');
  const [sort, setSort] = useState('departure');

  useEffect(() => {
    setFlights(null);
    api.get('/flights', { params: Object.fromEntries(params) })
      .then((r) => setFlights(r.data)).catch((e) => setError(errMsg(e)));
  }, [params]);

  const sorted = flights && [...flights].sort((a, b) =>
    sort === 'price' ? a.economyPrice - b.economyPrice : new Date(a.departure) - new Date(b.departure));

  return (
    <div className="page">
      <div className="row between">
        <h2>{params.get('from') ? `${params.get('from')} → ${params.get('to')}` : 'All upcoming flights'}</h2>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="departure">Earliest first</option>
          <option value="price">Cheapest first</option>
        </select>
      </div>
      {error && <p className="err">{error}</p>}
      {!flights && !error && <p>Loading flights…</p>}
      {sorted?.length === 0 && <p className="empty">No flights match this search. Try another date or route.</p>}
      {sorted?.map((f) => <FlightCard key={f._id} f={f} />)}
    </div>
  );
}
