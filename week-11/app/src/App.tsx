import { availabilityReason, canBook, type ReasonCode } from './booking';
import { explainAvailability, mockExplainAdapter } from './explain';
import { useState } from 'react';

type Interval = { start: number; end: number };
type Room = { id: string; name: string; blocked: boolean; bookings: Interval[] };

const ROOMS: Room[] = [
  { id: 'a101', name: 'Room A-101', blocked: false, bookings: [{ start: 600, end: 660 }] },
  { id: 'b204', name: 'Room B-204', blocked: false, bookings: [] },
];

const toMinutes = (value: string) => {
  const [h, m] = value.split(':').map(Number);
  return h * 60 + m;
};
const fmt = (m: number) =>
  `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

export default function App() {
  const [roomId, setRoomId] = useState('a101');
  const [now, setNow] = useState('09:00');
  const [blocked, setBlocked] = useState(false);
  const [start, setStart] = useState('11:00');
  const [end, setEnd] = useState('12:00');
  const [endOfDay, setEndOfDay] = useState(false);
  const [result, setResult] = useState<boolean | null>(null);
  const [reasonCode, setReasonCode] = useState<ReasonCode | null>(null);
  const [error, setError] = useState('');
  const [explanation, setExplanation] = useState<string | null>(null);
  const [explaining, setExplaining] = useState(false);

  const room = ROOMS.find((r) => r.id === roomId)!;

  function resetDecision() {
    setResult(null);
    setReasonCode(null);
    setExplanation(null);
    setError('');
  }

  function check() {
    setResult(null);
    setReasonCode(null);
    setExplanation(null);

    if (!start || !now || (!end && !endOfDay)) {
      setError('Fill in the current time, the start and the end.');
      return;
    }
    const s = toMinutes(start);
    const e = endOfDay ? 1440 : toMinutes(end);
    const n = toMinutes(now);

    if (!(s < e)) {
      setError('The end time must be after the start time.');
    } else {
      setError('');
    }

    const request = {
      start: s,
      end: e,
      now: n,
      blocked: room.blocked || blocked,
      bookings: room.bookings,
    };

    const ok = canBook(request);
    const reason = availabilityReason(request);
    setResult(ok);
    setReasonCode(reason);
  }

  async function handleExplain() {
    if (result === null || reasonCode === null) return;
    setExplaining(true);
    try {
      const endLabel = endOfDay ? '24:00' : end;
      const out = await explainAvailability(
        {
          roomLabel: room.name,
          start,
          end: endLabel,
          isAvailable: result,
          reasonCode,
        },
        mockExplainAdapter,
      );
      setExplanation(out.explanation);
    } finally {
      setExplaining(false);
    }
  }

  return (
    <main className="page">
      <h1>Smart Campus Room Availability</h1>
      <div className="row">
        <label>
          Room
          <select value={roomId} onChange={(e) => { setRoomId(e.target.value); resetDecision(); }}>
            {ROOMS.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Current time
          <input type="time" value={now} onChange={(e) => { setNow(e.target.value); resetDecision(); }} />
        </label>
        <label>
          Start
          <input type="time" value={start} onChange={(e) => { setStart(e.target.value); resetDecision(); }} />
        </label>
        <label>
          End
          <input
            type="time"
            value={end}
            disabled={endOfDay}
            onChange={(e) => { setEnd(e.target.value); resetDecision(); }}
          />
        </label>
        <label className="inline">
          <input
            type="checkbox"
            checked={endOfDay}
            onChange={(e) => { setEndOfDay(e.target.checked); resetDecision(); }}
          />{' '}
          Ends at 24:00
        </label>
        <label className="inline">
          <input
            type="checkbox"
            checked={blocked}
            onChange={(e) => { setBlocked(e.target.checked); resetDecision(); }}
          />{' '}
          Room blocked
        </label>
      </div>
      <div className="actions">
        <button onClick={check}>Check availability</button>
        {result !== null && (
          <button type="button" onClick={handleExplain} disabled={explaining}>
            {explaining ? 'Explaining...' : 'Explain availability'}
          </button>
        )}
      </div>
      {error && <p className="error">{error}</p>}
      {result !== null && (
        <p className={`result ${result ? 'available' : 'unavailable'}`}>
          {result ? 'Available' : 'Unavailable'}
        </p>
      )}
      {explanation && (
        <section className="explanation" aria-live="polite">
          <strong>Generated explanation:</strong>
          <p>{explanation}</p>
        </section>
      )}
      <h2>Existing bookings</h2>
      <ul>
        {room.bookings.length ? (
          room.bookings.map((b, i) => (
            <li key={i}>
              {fmt(b.start)}–{fmt(b.end)}
            </li>
          ))
        ) : (
          <li>none</li>
        )}
      </ul>
    </main>
  );
}