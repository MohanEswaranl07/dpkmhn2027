import type { WeddingEventConfig } from '../config/wedding';

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

function toUtcIcsTimestamp(isoString: string): string {
  const date = new Date(isoString);
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  const hours = String(date.getUTCHours()).padStart(2, '0');
  const minutes = String(date.getUTCMinutes()).padStart(2, '0');
  const seconds = String(date.getUTCSeconds()).padStart(2, '0');
  return `${year}${month}${day}T${hours}${minutes}${seconds}Z`;
}

/** Converts an Asia/Kolkata ISO string to local floating YYYYMMDDTHHMMSS for TZID=Asia/Kolkata */
function toKolkataLocalIcs(isoString: string): string {
  const match = isoString.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})/);
  if (!match) return toUtcIcsTimestamp(isoString);
  return `${match[1]}${match[2]}${match[3]}T${match[4]}${match[5]}${match[6]}`;
}

function buildVEventBlock(event: WeddingEventConfig, lang: 'en' | 'ta', dtStamp: string): string[] {
  const dtStartLocal = toKolkataLocalIcs(event.startISO);
  const dtEndLocal = toKolkataLocalIcs(event.endISO);
  const summary = escapeIcsText(event.calendarTitle[lang]);
  const description = escapeIcsText(
    `${event.calendarDescription[lang]}\n\nGoogle Maps: ${event.mapsUrl}`,
  );
  const location = escapeIcsText(event.fullAddress);
  const uid = `mohan-deepika-${event.id}-20270218@dpkwedsmhn18-02-27.online`;

  return [
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART;TZID=Asia/Kolkata:${dtStartLocal}`,
    `DTEND;TZID=Asia/Kolkata:${dtEndLocal}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    `URL:${event.mapsUrl}`,
    'STATUS:CONFIRMED',
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    'TRIGGER:-P1D',
    `DESCRIPTION:${summary}`,
    'END:VALARM',
    'END:VEVENT',
  ];
}

function wrapCalendar(vEventLines: string[]): string {
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Mohan & Deepika//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VTIMEZONE',
    'TZID:Asia/Kolkata',
    'BEGIN:STANDARD',
    'DTSTART:19700101T000000',
    'TZOFFSETFROM:+0530',
    'TZOFFSETTO:+0530',
    'TZNAME:IST',
    'END:STANDARD',
    'END:VTIMEZONE',
    ...vEventLines,
    'END:VCALENDAR',
  ].join('\r\n');
}

function triggerIcsDownload(content: string, filename: string): void {
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Generates an RFC 5545 compliant .ics calendar invitation for a single event
 * with explicit Asia/Kolkata VTIMEZONE definition for broad Apple/Google/Outlook support.
 */
export function buildEventIcsContent(
  event: WeddingEventConfig,
  lang: 'en' | 'ta',
): string {
  const dtStamp = toUtcIcsTimestamp(new Date().toISOString());
  return wrapCalendar(buildVEventBlock(event, lang, dtStamp));
}

/**
 * Generates a single RFC 5545 .ics file containing BOTH Wedding Ceremony
 * and Wedding Reception events.
 */
export function buildMultipleEventsIcsContent(
  events: WeddingEventConfig[],
  lang: 'en' | 'ta',
): string {
  const dtStamp = toUtcIcsTimestamp(new Date().toISOString());
  const blocks = events.flatMap((event) => buildVEventBlock(event, lang, dtStamp));
  return wrapCalendar(blocks);
}

export function downloadEventIcs(event: WeddingEventConfig, lang: 'en' | 'ta'): void {
  const content = buildEventIcsContent(event, lang);
  triggerIcsDownload(content, `mohan-deepika-${event.id}-2027.ics`);
}

export function downloadMultipleEventsIcs(
  events: WeddingEventConfig[],
  lang: 'en' | 'ta',
): void {
  const content = buildMultipleEventsIcsContent(events, lang);
  triggerIcsDownload(content, 'mohan-deepika-wedding-and-reception-2027.ics');
}
