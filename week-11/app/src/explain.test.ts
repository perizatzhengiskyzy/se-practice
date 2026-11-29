import { describe, expect, test } from 'vitest';
import { availabilityReason, canBook } from './booking';
import {
  explainAvailability,
  mockExplainAdapter,
  type ExplainAdapter,
  type ExplainInput,
} from './explain';

describe('Explain Availability Feature (E1-E9)', () => {
  test('E1 F2: available slot returns consistent explanation', async () => {
    const req = { start: 660, end: 720, now: 540, blocked: false, bookings: [{ start: 600, end: 660 }] };
    const isAvailable = canBook(req);
    const reasonCode = availabilityReason(req);
    expect(isAvailable).toBe(true);
    expect(reasonCode).toBe('available');

    const res = await explainAvailability(
      { roomLabel: 'Room A-101', start: '11:00', end: '12:00', isAvailable, reasonCode },
      mockExplainAdapter,
    );
    expect(res.explanation).toContain('Room A-101');
    expect(res.explanation.toLowerCase()).toContain('available');
    expect(res.explanation.length).toBeLessThanOrEqual(280);
  });

  test('E2 F2: overlap slot explains conflict without inventing extra times', async () => {
    const req = { start: 630, end: 690, now: 540, blocked: false, bookings: [{ start: 600, end: 660 }] };
    const isAvailable = canBook(req);
    const reasonCode = availabilityReason(req);
    expect(isAvailable).toBe(false);
    expect(reasonCode).toBe('overlap');

    const res = await explainAvailability(
      { roomLabel: 'Room A-101', start: '10:30', end: '11:30', isAvailable, reasonCode },
      mockExplainAdapter,
    );
    expect(res.explanation.toLowerCase()).toContain('unavailable');
    expect(res.explanation.toLowerCase()).toContain('overlap');
  });

  test('E3 F2: room_blocked explains blocked state accurately', async () => {
    const req = { start: 720, end: 780, now: 540, blocked: true, bookings: [] };
    const isAvailable = canBook(req);
    const reasonCode = availabilityReason(req);
    expect(isAvailable).toBe(false);
    expect(reasonCode).toBe('room_blocked');

    const res = await explainAvailability(
      { roomLabel: 'Room B-204', start: '12:00', end: '13:00', isAvailable, reasonCode },
      mockExplainAdapter,
    );
    expect(res.explanation.toLowerCase()).toContain('blocked');
  });

  test('E4 F1: invalid_time reasonCode produces safe unavailable explanation', async () => {
    const req = { start: 780, end: 720, now: 540, blocked: false, bookings: [] };
    const isAvailable = canBook(req);
    const reasonCode = availabilityReason(req);
    expect(isAvailable).toBe(false);
    expect(reasonCode).toBe('invalid_time');

    const res = await explainAvailability(
      { roomLabel: 'Room A-101', start: '13:00', end: '12:00', isAvailable, reasonCode },
      mockExplainAdapter,
    );
    expect(res.explanation.toLowerCase()).toContain('invalid');
  });

  test('E5 F1: past_time reasonCode explains past start rejection', async () => {
    const req = { start: 500, end: 560, now: 540, blocked: false, bookings: [] };
    const isAvailable = canBook(req);
    const reasonCode = availabilityReason(req);
    expect(isAvailable).toBe(false);
    expect(reasonCode).toBe('past_time');

    const res = await explainAvailability(
      { roomLabel: 'Room A-101', start: '08:20', end: '09:20', isAvailable, reasonCode },
      mockExplainAdapter,
    );
    expect(res.explanation.toLowerCase()).toContain('past');
  });

  test('E6 F3: empty roomLabel input is rejected and returns safe fallback', async () => {
    let adapterCalled = false;
    const spyAdapter: ExplainAdapter = async () => {
      adapterCalled = true;
      return { explanation: 'Should not run' };
    };

    const badInput = {
      roomLabel: '   ',
      start: '11:00',
      end: '12:00',
      isAvailable: true,
      reasonCode: 'available',
    } as ExplainInput;

    const res = await explainAvailability(badInput, spyAdapter);
    expect(adapterCalled).toBe(false);
    expect(res.explanation).toContain('The room is available from 11:00 to 12:00.');
  });

  test('E7 F3: overly long roomLabel (> 60 chars) is rejected before calling adapter', async () => {
    let adapterCalled = false;
    const spyAdapter: ExplainAdapter = async () => {
      adapterCalled = true;
      return { explanation: 'Should not run' };
    };

    const longInput: ExplainInput = {
      roomLabel: 'R'.repeat(61),
      start: '11:00',
      end: '12:00',
      isAvailable: true,
      reasonCode: 'available',
    };

    const res = await explainAvailability(longInput, spyAdapter);
    expect(adapterCalled).toBe(false);
    expect(res.explanation.length).toBeLessThanOrEqual(280);
  });

  test('E8 F4: adapter timeout triggers safe fallback within timeoutMs', async () => {
    const hangingAdapter: ExplainAdapter = () => new Promise(() => {});
    const res = await explainAvailability(
      {
        roomLabel: 'Room A-101',
        start: '11:00',
        end: '12:00',
        isAvailable: true,
        reasonCode: 'available',
      },
      hangingAdapter,
      30,
    );
    expect(res.explanation).toBe('Room A-101 is available from 11:00 to 12:00.');
  });

  test('E9 F4: adapter rejection or contradictory/invented output triggers safe fallback', async () => {
    const failingAdapter: ExplainAdapter = async () => {
      throw new Error('Network failure');
    };
    const resError = await explainAvailability(
      {
        roomLabel: 'Room A-101',
        start: '11:00',
        end: '12:00',
        isAvailable: false,
        reasonCode: 'overlap',
      },
      failingAdapter,
    );
    expect(resError.explanation).toBe(
      'Room A-101 is unavailable from 11:00 to 12:00 because it overlaps an existing booking.',
    );

    const hallucinatingAdapter: ExplainAdapter = async () => ({
      explanation: 'Room A-101 is available because Professor Smith cancelled at 14:30.',
    });
    const resContradict = await explainAvailability(
      {
        roomLabel: 'Room A-101',
        start: '11:00',
        end: '12:00',
        isAvailable: false,
        reasonCode: 'overlap',
      },
      hallucinatingAdapter,
    );
    expect(resContradict.explanation).toBe(
      'Room A-101 is unavailable from 11:00 to 12:00 because it overlaps an existing booking.',
    );
  });
  
  test('V2 F2: rejects synonym contradiction ("free to book") when isAvailable is false', async () => {
    const synonymAdapter: ExplainAdapter = async () => ({
      explanation: 'Room A-101 is free to book from 11:00 to 12:00.',
    });
    const res = await explainAvailability(
      {
        roomLabel: 'Room A-101',
        start: '11:00',
        end: '12:00',
        isAvailable: false,
        reasonCode: 'overlap',
      },
      synonymAdapter,
    );
    expect(res.explanation).toBe(
      'Room A-101 is unavailable from 11:00 to 12:00 because it overlaps an existing booking.',
    );
  });
});