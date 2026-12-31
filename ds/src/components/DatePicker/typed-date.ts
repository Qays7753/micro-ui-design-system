/**
 * typed-date.ts — MICRO-ADMIN: reading and writing a typed DD/MM/YYYY.
 * Pure: no clock, no locale. Arabic-Indic digits become 0-9 (the code
 * points are entry data, as in lib/normalize-amount).
 */
const ARABIC_INDIC_ZERO = 0x0660;

/** What the field shows after a keystroke: digits, with the slashes placed.
 *  Deleting never fights the finger: a removed slash stays removed. */
export function writeDate(raw: string, before = ''): string {
  let digits = '';
  for (const ch of raw) {
    const code = ch.codePointAt(0)!;
    if (code >= ARABIC_INDIC_ZERO && code <= ARABIC_INDIC_ZERO + 9) digits += String(code - ARABIC_INDIC_ZERO);
    else if (ch >= '0' && ch <= '9') digits += ch;
  }
  digits = digits.slice(0, 8);
  const deleting = raw.length < before.length;
  const parts = [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4)];
  let out = parts[0]!;
  if (digits.length > 2 || (digits.length === 2 && !deleting)) out += `/${parts[1]}`;
  if (digits.length > 4 || (digits.length === 4 && !deleting)) out += `/${parts[2]}`;
  return out;
}

/** YYYYMMDD, or undefined when the day does not exist. */
function order(text: string): number | undefined {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text);
  if (!m) return undefined;
  const [d, mo, y] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const date = new Date(Date.UTC(y, mo - 1, d));
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== mo - 1 || date.getUTCDate() !== d) return undefined;
  return y * 10000 + mo * 100 + d;
}

export type DateReading = 'ok' | 'format' | 'before' | 'after';

/** `min` and `max` are selectable themselves, exactly like the calendar's. */
export function readDate(text: string, min?: string, max?: string): DateReading {
  const day = order(text);
  if (day === undefined) return 'format';
  const lo = min === undefined ? undefined : order(min);
  const hi = max === undefined ? undefined : order(max);
  if (lo !== undefined && day < lo) return 'before';
  if (hi !== undefined && day > hi) return 'after';
  return 'ok';
}

