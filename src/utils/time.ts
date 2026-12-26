import { WEDDING_CONFIG, type WeddingEventConfig } from '../config/wedding';

export type WeddingPhase =
  | 'before'
  | 'weddingDayBefore'
  | 'duringCeremony'
  | 'afterCeremony'
  | 'completed';

export type EventStatus = 'upcoming' | 'live' | 'completed';

export interface CountdownBreakdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalRemainingMs: number;
}

export function getTimestampMs(isoWithOffset: string): number {
  return Date.parse(isoWithOffset);
}

/**
 * Computes non-negative countdown breakdown toward the ceremony start time
 * (2027-02-18T04:30:00+05:30 in Asia/Kolkata).
 */
export function getWeddingCountdown(nowMs: number = Date.now()): CountdownBreakdown {
  const targetMs = getTimestampMs(WEDDING_CONFIG.events.ceremony.startISO);
  const diff = Math.max(0, targetMs - nowMs);

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    totalRemainingMs: diff,
  };
}

export function getWeddingPhase(nowMs: number = Date.now()): WeddingPhase {
  const dayStart = getTimestampMs(WEDDING_CONFIG.weddingDate.dayStartISO);
  const ceremonyStart = getTimestampMs(WEDDING_CONFIG.events.ceremony.startISO);
  const ceremonyEnd = getTimestampMs(WEDDING_CONFIG.events.ceremony.endISO);
  const receptionEnd = getTimestampMs(WEDDING_CONFIG.events.reception.endISO);

  if (nowMs < dayStart) return 'before';
  if (nowMs < ceremonyStart) return 'weddingDayBefore';
  if (nowMs <= ceremonyEnd) return 'duringCeremony';
  if (nowMs <= receptionEnd) return 'afterCeremony';
  return 'completed';
}

export function getEventStatus(
  event: WeddingEventConfig,
  nowMs: number = Date.now(),
): EventStatus {
  const start = getTimestampMs(event.startISO);
  const end = getTimestampMs(event.endISO);

  if (nowMs < start) return 'upcoming';
  if (nowMs <= end) return 'live';
  return 'completed';
}

export function padTwo(value: number): string {
  return String(Math.max(0, Math.floor(value))).padStart(2, '0');
}

/**
 * Generates a calendar matrix for February 2027 (Sunday-first week).
 * Verified mathematically: 1 Feb 2027 is a Monday (index 1).
 */
export function getFebruary2027Calendar(): (number | null)[][] {
  const firstDayOfWeek = new Date(Date.UTC(2027, 1, 1)).getUTCDay(); // 1 = Monday
  const daysInMonth = 28; // 2027 is not a leap year

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDayOfWeek; i++) {
    cells.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(d);
  }
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }

  const weeks: (number | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }
  return weeks;
}
