import type { ReasonCode } from './booking';

export interface ExplainInput {
  roomLabel: string;
  start: string;
  end: string;
  isAvailable: boolean;
  reasonCode: ReasonCode;
}

export interface ExplainOutput {
  explanation: string;
}

export type ExplainAdapter = (
  input: ExplainInput,
  systemInstruction: string,
) => Promise<ExplainOutput>;

export const SYSTEM_INSTRUCTION =
  'Explain the room availability status in at most two short sentences under 280 characters. ' +
  'Agree strictly with isAvailable and reasonCode. ' +
  'Mention only the roomLabel and start/end times provided in the input; never invent bookings, people, or extra times.';

const VALID_REASON_CODES: readonly ReasonCode[] = [
  'available',
  'invalid_time',
  'past_time',
  'too_long',
  'room_blocked',
  'overlap',
];

const TIME_PATTERN = /^(?:[01]\d|2[0-3]):[0-5]\d$\vert{}^24:00$/;
const MAX_ROOM_LABEL_LEN = 60;
const MAX_EXPLANATION_LEN = 280;
export const DEFAULT_TIMEOUT_MS = 1500;

export function buildFallbackExplanation(input: Partial<ExplainInput>): string {
  const room =
    typeof input.roomLabel === 'string' && input.roomLabel.trim()
      ? input.roomLabel.trim().slice(0, MAX_ROOM_LABEL_LEN)
      : 'The room';
  const windowText =
    typeof input.start === 'string' &&
    typeof input.end === 'string' &&
    TIME_PATTERN.test(input.start) &&
    TIME_PATTERN.test(input.end)
      ? ` from ${input.start} to ${input.end}`
      : '';

  switch (input.reasonCode) {
    case 'available':
      return `${room} is available${windowText}.`;
    case 'invalid_time':
      return `${room} is unavailable because the requested time range is invalid.`;
    case 'past_time':
      return `${room} is unavailable${windowText} because the start time is in the past.`;
    case 'too_long':
      return `${room} is unavailable${windowText} because the duration exceeds 120 minutes.`;
    case 'room_blocked':
      return `${room} is unavailable${windowText} because the room is blocked.`;
    case 'overlap':
      return `${room} is unavailable${windowText} because it overlaps an existing booking.`;
    default:
      return `${room} availability could not be explained automatically; rely on the status badge above.`;
  }
}

export function isValidExplainInput(input: unknown): input is ExplainInput {
  if (!input || typeof input !== 'object') return false;
  const candidate = input as Record<string, unknown>;
  if (typeof candidate.roomLabel !== 'string') return false;
  const trimmedLabel = candidate.roomLabel.trim();
  if (trimmedLabel.length < 1 || trimmedLabel.length > MAX_ROOM_LABEL_LEN) return false;
  if (typeof candidate.start !== 'string' || !TIME_PATTERN.test(candidate.start)) return false;
  if (typeof candidate.end !== 'string' || !TIME_PATTERN.test(candidate.end)) return false;
  if (typeof candidate.isAvailable !== 'boolean') return false;
  if (
    typeof candidate.reasonCode !== 'string' ||
    !VALID_REASON_CODES.includes(candidate.reasonCode as ReasonCode)
  ) {
    return false;
  }
  const expectedAvailable = candidate.reasonCode === 'available';
  if (candidate.isAvailable !== expectedAvailable) return false;
  return true;
}

function countSentences(text: string): number {
  const parts = text
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  return parts.length;
}

function isValidExplanationText(text: unknown, input: ExplainInput): text is string {
  if (typeof text !== 'string') return false;
  const trimmed = text.trim();
  if (trimmed.length === 0 || trimmed.length > MAX_EXPLANATION_LEN) return false;
  if (countSentences(trimmed) > 2) return false;

  const lower = trimmed.toLowerCase();
  if (input.isAvailable) {
    if (/(?:unavailable|not available|cannot be booked|blocked|overlap)/.test(lower)) {
      return false;
    }
  } else {
    const hasPositiveClaim =
      (/\bavailable\b/.test(lower) && !/(?:unavailable|not available)/.test(lower)) ||
      /\b(?:free to book|can be booked|ready to book)\b/.test(lower);
    if (hasPositiveClaim) {
      return false;
    }
  }

  const mentionedTimes = trimmed.match(/\b\d{1,2}:\d{2}\b/g) ?? [];
  const allowedTimes = new Set([input.start, input.end]);
  for (const t of mentionedTimes) {
    const normalized = t.length === 4 ? `0${t}` : t;
    if (!allowedTimes.has(normalized) && !allowedTimes.has(t)) {
      return false;
    }
  }

  return true;
}

  const mentionedTimes = trimmed.match(/\b\d{1,2}:\d{2}\b/g) ?? [];
  const allowedTimes = new Set([input.start, input.end]);
  for (const t of mentionedTimes) {
    const normalized = t.length === 4 ? `0${t}` : t;
    if (!allowedTimes.has(normalized) && !allowedTimes.has(t)) {
      return false;
    }
  }

  return true;
}

export const mockExplainAdapter: ExplainAdapter = async (input) => {
  return {
    explanation: buildFallbackExplanation(input),
  };
};

export async function explainAvailability(
  input: ExplainInput,
  adapter: ExplainAdapter = mockExplainAdapter,
  timeoutMs: number = DEFAULT_TIMEOUT_MS,
): Promise<ExplainOutput> {
  if (!isValidExplainInput(input)) {
    return { explanation: buildFallbackExplanation(input ?? {}) };
  }

  const safeTimeout = Number.isFinite(timeoutMs) && timeoutMs > 0 ? timeoutMs : DEFAULT_TIMEOUT_MS;
  let timerId: ReturnType<typeof setTimeout> | undefined;

  try {
    const result = await Promise.race([
      adapter(
        {
          ...input,
          roomLabel: input.roomLabel.trim(),
        },
        SYSTEM_INSTRUCTION,
      ),
      new Promise<never>((_, reject) => {
        timerId = setTimeout(() => reject(new Error('Explanation request timed out')), safeTimeout);
      }),
    ]);

    if (!result || !isValidExplanationText(result.explanation, input)) {
      return { explanation: buildFallbackExplanation(input) };
    }

    return { explanation: result.explanation.trim() };
  } catch {
    return { explanation: buildFallbackExplanation(input) };
  } finally {
    if (timerId !== undefined) {
      clearTimeout(timerId);
    }
  }
}