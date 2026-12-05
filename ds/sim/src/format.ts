/**
 * Formatting helpers for the simulation (app-side, not library business):
 * fils integers → the library's money input strings, and 24h clock → the
 * addendum's ص/م display.
 */

/** Integer fils → a western-digit decimal string for Money/formatMoney. */
export function filsToMoneyString(fils: number): string {
  const sign = fils < 0 ? '-' : '';
  const abs = Math.abs(Math.trunc(fils));
  const int = Math.floor(abs / 1000);
  const frac = abs % 1000;
  if (frac === 0) return `${sign}${int}`;
  return `${sign}${int}.${String(frac).padStart(3, '0')}`;
}

/** 24h 'HH:MM' → the addendum's 12-hour display with ص/م. */
export function time12(time: string | null | undefined): string | null {
  if (!time) return null;
  const [hStr, mStr] = time.split(':');
  let h = Number.parseInt(hStr, 10);
  const m = Number.parseInt(mStr, 10);
  if (!Number.isFinite(h) || !Number.isFinite(m)) return null;
  const period = h < 12 ? 'ص' : 'م';
  h = h % 12;
  if (h === 0) h = 12;
  return `${h}:${String(m).padStart(2, '0')} ${period}`;
}

/** ISO 'YYYY-MM-DD' → 'D/M/YYYY'. */
export function dateDisplay(iso: string | null | undefined): string | null {
  if (!iso) return null;
  const [y, m, d] = iso.split('-');
  return `${Number(d)}/${Number(m)}/${y}`;
}

/** ف-ح4: تحويل الأرقام اللاتينية في نص العرض إلى العربية-الهندية
 *  (U+0660–U+0669) — تُستعمل للسطور التي تصوغ التواريخ والتعداد خارج
 *  مكوّنات المال (المال مسألة المكتبة: format-money مسجّل للوكيل الأول). */
const AR_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'] as const;
export function arDigits(s: string): string {
  return s.replace(/[0-9]/g, (ch) => AR_DIGITS[Number(ch)]);
}

/** جولة المستخدم: the temporary time input for the order form until the
 *  real TimePicker mounts — accepts «16:00» (24h) or «4:00 م»/«4:00 ص»
 *  (12h with the period). Returns the ISO 'HH:MM' or null when unparseable
 *  (the form then keeps the field and its help line). */
export function parseTimeInput(raw: string): string | null {
  const text = raw.trim().replace(/\u0660/g, '0');
  const m = text.match(/^(\d{1,2})[:٫.](\d{2})\s*(ص|م)?$/) ?? text.match(/^(\d{1,2})\s*(ص|م)$/);
  if (!m) return null;
  const hRaw = Number.parseInt(m[1]!, 10);
  const min = m[2] && /^\d{2}$/.test(m[2]) ? Number.parseInt(m[2], 10) : 0;
  const period = m[3];
  if (!Number.isFinite(hRaw) || !Number.isFinite(min)) return null;
  if (min > 59) return null;
  let h = hRaw;
  if (period === 'ص') {
    if (hRaw < 1 || hRaw > 12) return null;
    h = hRaw % 12;
  } else if (period === 'م') {
    if (hRaw < 1 || hRaw > 12) return null;
    h = (hRaw % 12) + 12;
  } else {
    // بلا ص/م: وقت 24 ساعة حرفيًا (0–23).
    if (hRaw > 23) return null;
  }
  return `${String(h).padStart(2, '0')}:${String(min).padStart(2, '0')}`;
}

/** Minutes since midnight → ISO 'HH:MM' (TimePicker's field → the form input). */
export function minutesToClock(minutes: number): string {
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
}

/** Padded 'DD/MM/YYYY' → ISO 'YYYY-MM-DD' (the date fields' value → the input). */
export function displayToIso(display: string): string {
  const [d, m, y] = display.split('/');
  return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

/** ISO 'YYYY-MM-DD' → padded 'DD/MM/YYYY' (the pickers' min/max display form). */
export function isoToDisplay(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y}`;
}
