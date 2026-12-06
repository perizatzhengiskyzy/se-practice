// Practice #11 - Deterministic room availability checker + reason codes

export type ReasonCode =
  | 'available'
  | 'invalid_time'
  | 'past_time'
  | 'too_long'
  | 'room_blocked'
  | 'overlap';

export interface BookingInterval {
  start: number;
  end: number;
}

export interface BookingRequest {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: readonly BookingInterval[];
}

const MINUTES_PER_DAY = 1440;
const MAX_DURATION_MINUTES = 120;

function isValidInterval(start: number, end: number): boolean {
  return (
    Number.isFinite(start) &&
    Number.isFinite(end) &&
    0 <= start &&
    start < end &&
    end <= MINUTES_PER_DAY
  );
}

function intervalsOverlap(aStart: number, aEnd: number, bStart: number, bEnd: number): boolean {
  return aStart < bEnd && aEnd > bStart;
}

export function availabilityReason({
  start,
  end,
  now,
  blocked,
  bookings,
}: BookingRequest): ReasonCode {
  if (!Number.isFinite(now)) return 'invalid_time';
  if (!isValidInterval(start, end)) return 'invalid_time';
  if (start <= now) return 'past_time';
  if (end - start > MAX_DURATION_MINUTES) return 'too_long';
  if (blocked) return 'room_blocked';

  for (const b of bookings) {
    if (!isValidInterval(b.start, b.end)) return 'overlap';
    if (intervalsOverlap(start, end, b.start, b.end)) return 'overlap';
  }

  return 'available';
}

export function canBook(request: BookingRequest): boolean {
  return availabilityReason(request) === 'available';
}