import { WEDDING_CONFIG } from '../config/wedding';

/**
 * Strips control characters, trims excessive whitespace, and enforces length limit.
 * React always renders the resulting string safely as plain text (no HTML injection).
 */
export function sanitizeGuestName(raw: string | null | undefined): string {
  if (!raw) return '';
  // Remove ASCII control characters and bidi override controls
  const cleaned = raw
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u001F\u007F-\u009F\u200E\u200F\u202A-\u202E\u2066-\u2069]/g, '')
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleaned) return '';
  // Respect Unicode grapheme/codepoint boundaries safely
  const chars = Array.from(cleaned);
  return chars.slice(0, WEDDING_CONFIG.guestName.maxLength).join('').trim();
}

export function getGuestNameFromUrl(): string {
  if (typeof window === 'undefined') return '';
  try {
    const params = new URLSearchParams(window.location.search);
    return sanitizeGuestName(params.get('guest'));
  } catch {
    return '';
  }
}

export function getBaseInvitationUrl(): string {
  if (typeof window === 'undefined') return `${WEDDING_CONFIG.siteUrl}/`;
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = '';
  return url.toString();
}

export function buildPersonalizedUrl(guestName: string): string {
  const clean = sanitizeGuestName(guestName);
  const base = getBaseInvitationUrl();
  if (!clean) return base;
  const url = new URL(base);
  url.searchParams.set('guest', clean);
  return url.toString();
}

export function buildWhatsAppShareUrl(message: string, targetUrl: string): string {
  const text = `${message}\n${targetUrl}`.trim();
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
