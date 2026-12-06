// Practice #12 - Deterministic room availability checker + contract evaluator
import { validateCheckInput, type RawCheckInput } from './validation';

export type ReasonCode =
  | 'available'
  | 'invalid_time'
  | 'past_time'
  | 'too_long'
  | 'room_blocked'
  | 'overlap';

export interface BookingInterval {
  id?: string;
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

export interface ContractDecision {
  isAvailable: boolean;
  reasonCode: ReasonCode;
  message: string;
}

export const FIXED_BOOKINGS: readonly BookingInterval[] = Object.freeze([
  { id: 'B1', start: 600, end: 660 }, // 10:00 - 11:00
  { id: 'B2', start: 840, end: 900 }, // 14:00 - 15:00
]);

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

export function formatMinutes(m: number): string {
  const hh = String(Math.floor(m / 60)).padStart(2, '0');
  const mm = String(m % 60).padStart(2, '0');
  return `${hh}:${mm}`;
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

export function evaluateContract(
  raw: RawCheckInput,
  bookings: readonly BookingInterval[] = FIXED_BOOKINGS,
): ContractDecision {
  const validation = validateCheckInput(raw);
  if (!validation.valid || !validation.parsed) {
    return {
      isAvailable: false,
      reasonCode: validation.reasonCode ?? 'invalid_time',
      message: validation.message ?? 'Invalid input.',
    };
  }

  const { startMinutes, endMinutes, nowMinutes, blocked } = validation.parsed;

  if (blocked) {
    return {
      isAvailable: false,
      reasonCode: 'room_blocked',
      message: 'Room A-101 is blocked.',
    };
  }

  for (const b of bookings) {
    if (!isValidInterval(b.start, b.end) || intervalsOverlap(startMinutes, endMinutes, b.start, b.end)) {
      return {
        isAvailable: false,
        reasonCode: 'overlap',
        message: `Overlaps existing booking (${formatMinutes(b.start)}-${formatMinutes(b.end)}).`,
      };
    }
  }

  return {
    isAvailable: true,
    reasonCode: 'available',
    message: `Room A-101 is available ${formatMinutes(startMinutes)}-${formatMinutes(endMinutes)}.`,
  };
}
