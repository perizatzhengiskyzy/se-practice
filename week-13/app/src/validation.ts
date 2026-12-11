import type { ReasonCode } from './booking';

export interface RawCheckInput {
  start: string;
  durationMinutes: string | number;
  roomBlocked: 'yes' | 'no';
  now: string;
}

export interface ParsedCheckInput {
  startMinutes: number;
  endMinutes: number;
  durationMinutes: number;
  nowMinutes: number;
  blocked: boolean;
}

export interface ValidationOutcome {
  valid: boolean;
  parsed?: ParsedCheckInput;
  reasonCode?: ReasonCode;
  message?: string;
}

const MINUTES_PER_DAY = 1440;
const MAX_DURATION_MINUTES = 120;
const TIME_RE = /^([01]\d|2[0-3]):([0-5]\d)$/;

export function parseTimeHHMM(value: string): number {
  const trimmed = String(value ?? '').trim();
  const match = TIME_RE.exec(trimmed);
  if (!match) return Number.NaN;
  const hours = Number(match[1]);
  const mins = Number(match[2]);
  return hours * 60 + mins;
}

export function validateCheckInput(raw: RawCheckInput): ValidationOutcome {
  const startMinutes = parseTimeHHMM(raw.start);
  const nowMinutes = parseTimeHHMM(raw.now);

  const rawDurStr = String(raw.durationMinutes ?? '').trim();
  const duration = rawDurStr === '' ? Number.NaN : Number(rawDurStr);

  if (
    !Number.isFinite(startMinutes) ||
    !Number.isFinite(nowMinutes) ||
    !Number.isInteger(duration) ||
    duration <= 0 ||
    startMinutes + duration > MINUTES_PER_DAY
  ) {
    return {
      valid: false,
      reasonCode: 'invalid_time',
      message: 'Enter a valid start time (HH:MM) and a whole duration between 1 and 120 minutes ending by 24:00.',
    };
  }

  if (startMinutes <= nowMinutes) {
    return {
      valid: false,
      reasonCode: 'past_time',
      message: `Choose a start time later than current time (${raw.now}).`,
    };
  }

  if (duration > MAX_DURATION_MINUTES) {
    return {
      valid: false,
      reasonCode: 'too_long',
      message: `${duration} minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split the time into smaller bookings of up to 120 minutes each.`,
    };
  }

  return {
    valid: true,
    parsed: {
      startMinutes,
      endMinutes: startMinutes + duration,
      durationMinutes: duration,
      nowMinutes,
      blocked: raw.roomBlocked === 'yes',
    },
  };
}