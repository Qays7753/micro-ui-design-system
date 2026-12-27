/**
 * periods.ts — فترات لوحة المؤشرات (MICRO-DASHBOARD-1.0 §3.5) — دوال نقية.
 *
 * «أسبوع» = آخر 8 أسابيع للأعمدة (الشاشة الحالية أسبوع واحد)، و«شهر» =
 * الشهر الميلادي الحالي، و«سنة» = السنة الحالية، و«منذ البداية» = من
 * أول حركة محفوظة إلى اليوم. التواريخ ISO، والفترة مغلقة من الجهتين.
 */
/** الفترات الأربع (§3.1) — «شهر» الافتراضي في أول فتح. */
export type PeriodKind = 'week' | 'month' | 'year' | 'sinceStart';

/** فترة مغلقة [start, end] بتواريخ ISO. */
export interface PeriodRange {
  start: string;
  end: string;
}

const iso = (d: Date) => d.toISOString().slice(0, 10);
const parse = (s: string) => new Date(`${s}T00:00:00Z`);
const addDays = (s: string, n: number) => {
  const d = parse(s);
  d.setUTCDate(d.getUTCDate() + n);
  return iso(d);
};

/** أول الاثنين (أول أسبوع ISO) الذي يحوي التاريخ. */
export function weekStartOf(dateIso: string): string {
  const d = parse(dateIso);
  const dow = d.getUTCDay(); // 0=الأحد
  const back = dow === 0 ? 6 : dow - 1;
  return addDays(dateIso, -back);
}

/** أول الشهر الميلادي الذي يحوي التاريخ. */
export function monthStartOf(dateIso: string): string {
  return `${dateIso.slice(0, 7)}-01`;
}

/** الفترة المختارة كاملة (§3.1: أسبوع/شهر/سنة/منذ البداية). */
export function periodRange(kind: PeriodKind, today: string, firstMovementDate: string): PeriodRange {
  switch (kind) {
    case 'week':
      return { start: weekStartOf(today), end: today };
    case 'month':
      return { start: monthStartOf(today), end: today };
    case 'year':
      return { start: `${today.slice(0, 4)}-01-01`, end: today };
    case 'sinceStart':
      return { start: firstMovementDate, end: today };
  }
}

/** هل التاريخ داخل الفترة (مغلقة الجهتين)؟ */
export function inRange(date: string, r: PeriodRange): boolean {
  return r.start <= date && date <= r.end;
}

/** عمود واحد من أعمدة الربح (§3.5). */
export interface ProfitBar {
  /** نطاق العمود مغلقاً. */
  range: PeriodRange;
  /** التسمية القصيرة تحت المحور — 8px خانة (البند 5 من 1.2). */
  shortLabel: string;
  /** الاسم الكامل عند اللمس ولقارئ الشاشة. */
  fullLabel: string;
}

/** أعمدة الربح حسب الفترة (§3.5): الأقدم يميناً والأحدث يساراً
 *  (ChartBars يرسم بالترتيب المعطى والاتجاه RTL). */
export function profitBars(kind: PeriodKind, today: string, firstMovementDate: string): ProfitBar[] {
  const bars: ProfitBar[] = [];
  if (kind === 'week') {
    // آخر 8 أسابيع: كل عمود أسبوع ISO كامل (الأخير ينتهي اليوم).
    let ws = weekStartOf(today);
    const weeks: PeriodRange[] = [];
    for (let i = 0; i < 8; i++) {
      weeks.unshift({ start: ws, end: addDays(ws, 6) });
      ws = addDays(ws, -7);
    }
    for (const w of weeks) {
      const first = w.start.slice(8, 10) + '/' + w.start.slice(5, 7);
      const full = `${w.start.slice(8, 10)}/${w.start.slice(5, 7)}/${w.start.slice(0, 4)} – ${w.end.slice(8, 10)}/${w.end.slice(5, 7)}/${w.end.slice(0, 4)}`;
      bars.push({ range: w, shortLabel: first, fullLabel: full });
    }
    return bars;
  }
  if (kind === 'month') {
    // آخر 12 شهراً ميلادياً: «1»..«12» قصيرة و«11/2026» كاملة.
    let y = Number(today.slice(0, 4));
    let m = Number(today.slice(5, 7));
    const months: PeriodRange[] = [];
    for (let i = 0; i < 12; i++) {
      months.unshift({
        start: `${y}-${String(m).padStart(2, '0')}-01`,
        end: addDays(m === 12 ? `${y + 1}-01-01` : `${y}-${String(m + 1).padStart(2, '0')}-01`, -1),
      });
      m -= 1;
      if (m === 0) {
        m = 12;
        y -= 1;
      }
    }
    for (const mo of months) {
      bars.push({
        range: mo,
        shortLabel: String(Number(mo.start.slice(5, 7))),
        fullLabel: `${mo.start.slice(5, 7)}/${mo.start.slice(0, 4)}`,
      });
    }
    return bars;
  }
  // سنة/منذ البداية: كل سنة من أول حركة — «2026» للاثنين.
  const firstYear = Number(firstMovementDate.slice(0, 4));
  const lastYear = Number(today.slice(0, 4));
  for (let y = firstYear; y <= lastYear; y++) {
    bars.push({
      range: { start: `${y}-01-01`, end: `${y}-12-31` },
      shortLabel: String(y),
      fullLabel: String(y),
    });
  }
  return bars;
}
