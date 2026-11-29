// Practice #10 - Refactored pure availability module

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

export function canBook({ start, end, now, blocked, bookings }: BookingRequest): boolean {
  if (!Number.isFinite(now)) return false;
  if (!isValidInterval(start, end)) return false;
  if (start <= now) return false;
  if (end - start > MAX_DURATION_MINUTES) return false;
  if (blocked) return false;

  for (const b of bookings) {
    if (!isValidInterval(b.start, b.end)) return false;
    if (intervalsOverlap(start, end, b.start, b.end)) return false;
  }

  return true;
}