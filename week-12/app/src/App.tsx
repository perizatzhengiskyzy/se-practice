import { useState } from 'react';
import {
  evaluateContract,
  FIXED_BOOKINGS,
  formatMinutes,
  type ContractDecision,
} from './booking';

export default function App() {
  const [now, setNow] = useState('09:00');
  const [start, setStart] = useState('11:30');
  const [durationMinutes, setDurationMinutes] = useState('60');
  const [roomBlocked, setRoomBlocked] = useState<'yes' | 'no'>('no');
  const [decision, setDecision] = useState<ContractDecision | null>(null);

  function handleCheck(e: React.FormEvent) {
    e.preventDefault();
    const res = evaluateContract(
      {
        start,
        durationMinutes,
        roomBlocked,
        now,
      },
      FIXED_BOOKINGS,
    );
    setDecision(res);
  }

  return (
    <main className="page">
      <header className="header">
        <h1>Smart Campus Availability Checker</h1>
        <p className="subtitle">Room A-101 · Contract-Based Availability</p>
      </header>

      <section className="card" aria-label="Availability request form">
        <h2>1. Check Request</h2>
        <form onSubmit={handleCheck} className="grid-form">
          <label>
            Start time (HH:MM)
            <input
              type="text"
              name="start"
              value={start}
              placeholder="11:30"
              onChange={(e) => setStart(e.target.value)}
            />
          </label>

          <label>
            Duration (minutes)
            <input
              type="text"
              name="durationMinutes"
              value={durationMinutes}
              placeholder="60"
              onChange={(e) => setDurationMinutes(e.target.value)}
            />
          </label>

          <label>
            Room blocked
            <select
              name="roomBlocked"
              value={roomBlocked}
              onChange={(e) => setRoomBlocked(e.target.value as 'yes' | 'no')}
            >
              <option value="no">no</option>
              <option value="yes">yes</option>
            </select>
          </label>

          <label>
            Current time (now)
            <input
              type="text"
              name="now"
              value={now}
              placeholder="09:00"
              onChange={(e) => setNow(e.target.value)}
            />
          </label>

          <div className="actions">
            <button type="submit">Check availability</button>
          </div>
        </form>
      </section>

      <section className="card" aria-label="Availability decision">
        <h2>2. Decision</h2>
        {decision ? (
          <div className={`decision-box ${decision.isAvailable ? 'available' : 'unavailable'}`}>
            <p>
              <strong>isAvailable:</strong>{' '}
              <code>{String(decision.isAvailable)}</code>
            </p>
            <p>
              <strong>reasonCode:</strong>{' '}
              <code>{decision.reasonCode}</code>
            </p>
            <p>
              <strong>message:</strong> {decision.message}
            </p>
          </div>
        ) : (
          <p className="muted">Submit a request to evaluate Room A-101 availability.</p>
        )}
      </section>

      <section className="card" aria-label="Existing bookings">
        <h2>3. Existing Bookings (Room A-101)</h2>
        <ul className="bookings-list">
          {FIXED_BOOKINGS.map((b, idx) => (
            <li key={b.id ?? idx}>
              <strong>{b.id ?? `B${idx + 1}`}:</strong> {formatMinutes(b.start)}–{formatMinutes(b.end)}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}