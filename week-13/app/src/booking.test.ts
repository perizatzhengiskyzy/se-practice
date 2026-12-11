import { describe, test, expect } from 'vitest';
import { canBook } from './booking';

describe('canBook Unit Tests', () => {
  const defaultNow = 540;
  const defaultBookings = [{ start: 600, end: 660 }];

  test('T01 AC4: 660-720 touching after', () => {
    const result = canBook({ start: 660, end: 720, now: defaultNow, blocked: false, bookings: defaultBookings });
    expect(result).toBe(true);
  });

  test('T02 AC1: 540-570 starts now', () => {
    const result = canBook({ start: 540, end: 570, now: defaultNow, blocked: false, bookings: defaultBookings });
    expect(result).toBe(false);
  });

  test('T03 AC1: 720-720 zero duration', () => {
    const result = canBook({ start: 720, end: 720, now: defaultNow, blocked: false, bookings: defaultBookings });
    expect(result).toBe(false);
  });

  test('T04 AC1: 750-720 reversed', () => {
    const result = canBook({ start: 750, end: 720, now: defaultNow, blocked: false, bookings: defaultBookings });
    expect(result).toBe(false);
  });

  test('T05 AC1: 1380-1441 past day end', () => {
    const result = canBook({ start: 1380, end: 1441, now: defaultNow, blocked: false, bookings: defaultBookings });
    expect(result).toBe(false);
  });

  test('T06 AC2: 720-840 (120 min)', () => {
    const result = canBook({ start: 720, end: 840, now: defaultNow, blocked: false, bookings: defaultBookings });
    expect(result).toBe(true);
  });

  test('T07 AC2: 720-841 (121 min)', () => {
    const result = canBook({ start: 720, end: 841, now: defaultNow, blocked: false, bookings: defaultBookings });
    expect(result).toBe(false);
  });

  test('T08 AC4: 570-600 touching before', () => {
    const result = canBook({ start: 570, end: 600, now: defaultNow, blocked: false, bookings: defaultBookings });
    expect(result).toBe(true);
  });

  test('T09 AC4: 630-690 partial overlap', () => {
    const result = canBook({ start: 630, end: 690, now: defaultNow, blocked: false, bookings: defaultBookings });
    expect(result).toBe(false);
  });

  test('T10 AC4: 570-690 contains booking', () => {
    const result = canBook({ start: 570, end: 690, now: defaultNow, blocked: false, bookings: defaultBookings });
    expect(result).toBe(false);
  });

  test('T11 AC4: 615-645 inside booking', () => {
    const result = canBook({ start: 615, end: 645, now: defaultNow, blocked: false, bookings: defaultBookings });
    expect(result).toBe(false);
  });

  test('T12 AC4: 600-660 identical', () => {
    const result = canBook({ start: 600, end: 660, now: defaultNow, blocked: false, bookings: defaultBookings });
    expect(result).toBe(false);
  });

  test('T13 AC3: 660-720, blocked = true', () => {
    const result = canBook({ start: 660, end: 720, now: defaultNow, blocked: true, bookings: defaultBookings });
    expect(result).toBe(false);
  });

  test('T14 AC4: 630-690, bookings = []', () => {
    const result = canBook({ start: 630, end: 690, now: defaultNow, blocked: false, bookings: [] });
    expect(result).toBe(true);
  });

  test('ACS AC5: array non-mutation check', () => {
    const original = [{ start: 600, end: 660 }];
    const copy = JSON.parse(JSON.stringify(original));
    const result = canBook({ start: 660, end: 720, now: defaultNow, blocked: false, bookings: original });
    expect(result).toBe(true);
    expect(original).toEqual(copy);
  });

  test('X1 AC1: 10-70 early morning', () => {
    const result = canBook({ start: 10, end: 70, now: 0, blocked: false, bookings: [] });
    expect(result).toBe(true);
  });

  test('X2 AC1: 1320-1440 end of day', () => {
    const result = canBook({ start: 1320, end: 1440, now: defaultNow, blocked: false, bookings: [] });
    expect(result).toBe(true);
  });
});

describe('Practice 08 - Bug Reproduction', () => {
  // BUG-A: касание границ должно возвращать true
  test('BUG-A: touching endpoints should be allowed', () => {
    const bookings = [{ start: 600, end: 720 }];
    const result = canBook({ start: 720, end: 780, now: 0, blocked: false, bookings });
    expect(result).toBe(true);
  });

  // BUG-B: доступный слот, массив не должен мутировать
  test('BUG-B: canBook should not mutate the original bookings array', () => {
    const originalBookings = [{ start: 600, end: 720 }];
    const copy = JSON.parse(JSON.stringify(originalBookings));
    
    // Передаем переменную result
    const result = canBook({ start: 780, end: 840, now: 0, blocked: false, bookings: originalBookings });

    expect(result).toBe(true);
    expect(originalBookings).toEqual(copy);
  });
});

describe('Week 10 - Risk Regression Tests', () => {
  test('R2 AC4: rejects booking when existing bookings contain corrupted NaN or invalid interval', () => {
    const corruptedBookings = [{ start: Number.NaN, end: Number.NaN }];
    const result = canBook({ start: 660, end: 720, now: 540, blocked: false, bookings: corruptedBookings });
    expect(result).toBe(false);
  });
});
import { evaluateContract, FIXED_BOOKINGS } from './booking';

describe('Week 12 - Common Contract T1-T8', () => {
  test('T1: 11:30, 60 min -> available', () => {
    const res = evaluateContract({ start: '11:30', durationMinutes: 60, roomBlocked: 'no', now: '09:00' });
    expect(res.isAvailable).toBe(true);
    expect(res.reasonCode).toBe('available');
  });

  

  test('T2: 10:30, 60 min -> overlap with B1', () => {
    const res = evaluateContract({ start: '10:30', durationMinutes: 60, roomBlocked: 'no', now: '09:00' });
    expect(res.isAvailable).toBe(false);
    expect(res.reasonCode).toBe('overlap');
  });

  test('T3: 11:30, 60 min, blocked = yes -> room_blocked', () => {
    const res = evaluateContract({ start: '11:30', durationMinutes: 60, roomBlocked: 'yes', now: '09:00' });
    expect(res.isAvailable).toBe(false);
    expect(res.reasonCode).toBe('room_blocked');
  });

  test('T4: 11:30, 0 min -> invalid_time', () => {
    const res = evaluateContract({ start: '11:30', durationMinutes: 0, roomBlocked: 'no', now: '09:00' });
    expect(res.isAvailable).toBe(false);
    expect(res.reasonCode).toBe('invalid_time');
  });

  test('T5: 11:30, 121 min -> too_long', () => {
    const res = evaluateContract({ start: '11:30', durationMinutes: 121, roomBlocked: 'no', now: '09:00' });
    expect(res.isAvailable).toBe(false);
    expect(res.reasonCode).toBe('too_long');
  });

  test('T6: 08:00, 30 min -> past_time', () => {
    const res = evaluateContract({ start: '08:00', durationMinutes: 30, roomBlocked: 'no', now: '09:00' });
    expect(res.isAvailable).toBe(false);
    expect(res.reasonCode).toBe('past_time');
  });

  test('T7: 13:00, 60 min (touches B2 at 14:00) -> available', () => {
    const res = evaluateContract({ start: '13:00', durationMinutes: 60, roomBlocked: 'no', now: '09:00' });
    expect(res.isAvailable).toBe(true);
    expect(res.reasonCode).toBe('available');
  });

  test('T8: bookings remain unchanged after T1-T7', () => {
    expect(FIXED_BOOKINGS).toEqual([
      { id: 'B1', start: 600, end: 660 },
      { id: 'B2', start: 840, end: 900 },
    ]);
  });

describe('Week 13 - Regression Tests (Issue #20)', () => {
  test('C3: 121 minutes is too_long and says the limit', () => {
    const res = evaluateContract({ start: '11:30', durationMinutes: 121, roomBlocked: 'no', now: '09:00' });
    expect(res.isAvailable).toBe(false);
    expect(res.reasonCode).toBe('too_long');
    expect(res.message).toContain('121 minutes is too long');
    expect(res.message).toContain('120');
    expect(res.message).toMatch(/smaller bookings of up to 120 minutes/i);
  });
});

});