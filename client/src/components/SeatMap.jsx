const LETTERS = 'ABCDEFGHIJ';

// aircraft: {rows, seatsPerRow, businessRows}; booked: string[]; selected: string[]
export default function SeatMap({ aircraft, booked = [], selected, onToggle }) {
  const { rows, seatsPerRow, businessRows } = aircraft;
  const half = Math.ceil(seatsPerRow / 2);
  return (
    <div className="seatmap">
      <div className="legend">
        <span><i className="s free" /> Available</span>
        <span><i className="s sel" /> Yours</span>
        <span><i className="s taken" /> Taken</span>
        <span><i className="s biz" /> Business</span>
      </div>
      {Array.from({ length: rows }, (_, r) => {
        const row = r + 1;
        const biz = row <= businessRows;
        return (
          <div className="seat-row" key={row}>
            <b>{row}</b>
            {Array.from({ length: seatsPerRow }, (_, c) => {
              const id = `${row}${LETTERS[c]}`;
              const taken = booked.includes(id);
              const sel = selected.includes(id);
              return (
                <span key={id} style={{ display: 'contents' }}>
                  {c === half && <span className="aisle" />}
                  <button type="button" disabled={taken}
                    className={`s ${taken ? 'taken' : sel ? 'sel' : biz ? 'biz' : 'free'}`}
                    onClick={() => onToggle(id, biz ? 'business' : 'economy')}>{LETTERS[c]}</button>
                </span>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
