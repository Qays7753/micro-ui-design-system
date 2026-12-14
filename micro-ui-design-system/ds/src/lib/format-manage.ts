/**
 * format-manage.ts — MANAGE's four format functions
 * (MANAGE-COMPONENTS-SPECS-1.0 §1.1, PLAN-MANAGE MA1).
 *
 * What Micro Manage asks of the library: ONE format function per
 * concern, exported, so the app itself uses the same formatting in any
 * text it builds — no place formats differently from another.
 *
 * - formatManageMoney(value, mode): the two manage modes — `detailed`
 *   (3 decimals ALWAYS, «1,250.000») and `compact` (an integer without
 *   fractions «1,250»; a fraction with 3 decimals «12.350»). Western
 *   digits, thousands ',', decimal '.', negative U+2212. The UNIT is
 *   NOT added here — Money adds it with layout.amount-unit-gap. The
 *   money DIRECTION (د4) arrives from the server as the value's own
 *   sign: the negative keeps its '−'; the '+' of the in-flow and the
 *   sign-less transfer are the caller's flow concern (the BRIEF-8
 *   formatMoney keeps owning that for the library's components).
 * - formatManageDate(iso): «25/11/2026» — leading zeros in day and
 *   month, from an ISO «2026-03-05».
 * - formatManagePeriod({kind, start, end}): day «25/11/2026», week
 *   «22/11/2026 – 28/11/2026» (U+2013 with a space on each side — the
 *   WHOLE range rides ONE LTR isolation at the render side), month
 *   «11/2026», year «2026».
 * - formatManageAge(days): returns a KEY and its variable, never a
 *   string — R-19's table drives the words through t() so host
 *   overrides flow (3ج). The days count arrives from the server; the
 *   divisions here are display conversions, not money math.
 *
 * Pure: no DOM, no clock reads, no network — same input, same output.
 */
import { t } from '../i18n/ar';

/** The manage money modes (ب1): detailed = 3 decimals always;
 *  compact = integers bare, fractions at 3. */
export type ManageMoneyMode = 'detailed' | 'compact';

/** The manage period kinds (§1.1; ج2's picker offers week/month/year/
 *  since-the-start — `day` is the single-day form). */
export type ManagePeriodKind = 'day' | 'week' | 'month' | 'year';

/** The age keys of R-19 (typed — no template unions in ArKey). */
export type ManageAgeKey =
  | 'a.today'
  | 'l.age_day1'
  | 'l.age_day2'
  | 'l.age_days'
  | 'l.age_days_many'
  | 'l.age_week2'
  | 'l.age_weeks'
  | 'l.age_month1'
  | 'l.age_month2'
  | 'l.age_months'
  | 'l.age_months_many';

/** What formatManageAge returns: the dictionary key plus the {n}
 *  variable it needs (absent for the word-only forms). */
export interface ManageAge {
  readonly key: ManageAgeKey;
  readonly vars?: { readonly n: number };
}

/** The age rendered through t() — the convenience the app (and the
 *  tests) read; the key+vars form stays the source of truth. */
export function manageAgeText(age: ManageAge): string {
  return t(age.key, age.vars);
}

const MINUS = '−'; // U+2212 — the real minus (د4: the sign from the server)
const DASH = '–'; // U+2013 — the range dash with a space each side

/** Parse a decimal string/number to exact integer thousandths. */
function parseThousandths(value: string | number): { negative: boolean; thousandths: bigint } {
  const raw = String(value).trim();
  const negative = raw.startsWith('-') || raw.startsWith(MINUS);
  const unsigned = negative ? raw.slice(1) : raw;
  const [intPart = '0', fracPart = ''] = unsigned.split('.');
  const intDigits = intPart.replace(/[^0-9]/g, '') || '0';
  const fracDigits = (fracPart + '000').slice(0, 3);
  const thousandths =
    BigInt(intDigits) * 10n ** 3n + BigInt(fracDigits || '0');
  return { negative, thousandths };
}

/** Group integer digits with ',' every three (western grouping). */
function groupInteger(digits: string): string {
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/** formatManageMoney — the number alone, no unit (§1.1). */
export function formatManageMoney(
  value: string | number,
  mode: ManageMoneyMode = 'compact',
): string {
  const { negative, thousandths } = parseThousandths(value);
  const intFils = thousandths / 1000n;
  const fracFils = thousandths % 1000n;
  const int = groupInteger(intFils.toString());
  let frac: string;
  if (mode === 'detailed') {
    // 3 decimals ALWAYS — «1,250.000».
    frac = `.${fracFils.toString().padStart(3, '0')}`;
  } else {
    // compact: an integer carries no fraction; a fraction rides 3.
    frac = fracFils === 0n ? '' : `.${fracFils.toString().padStart(3, '0')}`;
  }
  return `${negative ? MINUS : ''}${int}${frac}`;
}

/** Parse an ISO date «2026-03-05» into its parts (UTC — no drift). */
function parseIso(iso: string): { year: number; month: number; day: number } | undefined {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!match) return undefined;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return undefined;
  return { year, month, day };
}

const pad2 = (value: number): string => (value < 10 ? `0${value}` : String(value));

/** formatManageDate — «05/03/2026» with leading zeros (§1.1). */
export function formatManageDate(iso: string): string {
  const parts = parseIso(iso);
  if (!parts) return iso;
  return `${pad2(parts.day)}/${pad2(parts.month)}/${parts.year}`;
}

/** formatManagePeriod — the four range forms (§1.1). The week's whole
 *  range is ONE string; the render side wraps it in a single LTR
 *  isolation (the spec's own instruction). */
export function formatManagePeriod(period: {
  kind: ManagePeriodKind;
  start: string;
  end?: string;
}): string {
  const start = formatManageDate(period.start);
  switch (period.kind) {
    case 'day':
      return start;
    case 'week':
      return `${start} ${DASH} ${formatManageDate(period.end ?? period.start)}`;
    case 'month': {
      const parts = parseIso(period.start);
      return parts ? `${pad2(parts.month)}/${parts.year}` : start;
    }
    case 'year': {
      const parts = parseIso(period.start);
      return parts ? String(parts.year) : start;
    }
  }
}

/** formatManageAge — R-19's table: the key and its {n} variable (§1.1).
 *  0 today · 1/2 fixed words · 3–10 days · 11–13 days-many · 14–55
 *  weeks (2 fixed, 3–7 with n) · 56+ months (1/2 fixed, 3–10 and 11+
 *  with n). */
export function formatManageAge(days: number): ManageAge {
  const d = Math.max(0, Math.floor(days));
  if (d === 0) return { key: 'a.today' };
  if (d === 1) return { key: 'l.age_day1' };
  if (d === 2) return { key: 'l.age_day2' };
  if (d <= 10) return { key: 'l.age_days', vars: { n: d } };
  if (d <= 13) return { key: 'l.age_days_many', vars: { n: d } };
  if (d <= 55) {
    const w = Math.floor(d / 7);
    if (w === 2) return { key: 'l.age_week2' };
    return { key: 'l.age_weeks', vars: { n: w } };
  }
  const m = Math.floor(d / 30);
  if (m === 1) return { key: 'l.age_month1' };
  if (m === 2) return { key: 'l.age_month2' };
  if (m <= 10) return { key: 'l.age_months', vars: { n: m } };
  return { key: 'l.age_months_many', vars: { n: m } };
}
