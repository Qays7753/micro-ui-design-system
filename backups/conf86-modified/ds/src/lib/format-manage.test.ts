import { describe, expect, it } from 'vitest';
import {
  formatManageDate,
  formatManagePeriod,
  formatManageAge,
  manageAgeText,
} from './format-manage';
import { t } from '../i18n/ar';

/** 79(ز) / ف2: formatManageMoney is REMOVED — the ONE money rule
 * (three decimals + grouping ALWAYS) lives in formatMoney alone; the
 * parallel compact shape is repealed. Its cases moved to
 * format-money.test.ts / format-money.79z.test.ts. */
describe('formatManageDate (§1.1)', () => {
  it('«05/03/2026» with leading zeros (ق آلي)', () => {
    expect(formatManageDate('2026-03-05')).toBe('05/03/2026');
    expect(formatManageDate('2026-11-25')).toBe('25/11/2026');
    expect(formatManageDate('2026-01-01')).toBe('01/01/2026');
  });

  it('an unparseable input rides through untouched (no invented dates)', () => {
    expect(formatManageDate('not-a-date')).toBe('not-a-date');
  });
});

describe('formatManagePeriod (§1.1)', () => {
  it('day → «25/11/2026»', () => {
    expect(formatManagePeriod({ kind: 'day', start: '2026-11-25' })).toBe('25/11/2026');
  });

  it('week → the U+2013 range with a space each side (ق آلي)', () => {
    expect(formatManagePeriod({ kind: 'week', start: '2026-11-22', end: '2026-11-28' }))
      .toBe('22/11/2026 \u2013 28/11/2026');
  });

  it('month → «11/2026» · year → «2026»', () => {
    expect(formatManagePeriod({ kind: 'month', start: '2026-11-22' })).toBe('11/2026');
    expect(formatManagePeriod({ kind: 'year', start: '2026-11-22' })).toBe('2026');
  });
});

describe('formatManageAge — R-19\'s table, every limit (§1.1 ق آلي)', () => {
  const cases: readonly [number, string][] = [
    [0, 'اليوم'],
    [1, 'منذ يوم'],
    [2, 'منذ يومين'],
    [3, 'منذ 3 أيام'],
    [10, 'منذ 10 أيام'],
    [11, 'منذ 11 يوماً'],
    [13, 'منذ 13 يوماً'],
    [14, 'منذ أسبوعين'],
    [55, 'منذ 7 أسابيع'],
    [56, 'منذ شهر'],
    [89, 'منذ شهرين'],
    [90, 'منذ 3 أشهر'],
    [329, 'منذ 10 أشهر'],
    [330, 'منذ 11 شهراً'],
  ];
  it.each(cases)('%i days → «%s»', (days, expected) => {
    expect(manageAgeText(formatManageAge(days))).toBe(expected);
  });

  it('returns the KEY and its variable, never a frozen string (3ج)', () => {
    expect(formatManageAge(0)).toEqual({ key: 'a.today' });
    expect(formatManageAge(5)).toEqual({ key: 'l.age_days', vars: { n: 5 } });
    expect(formatManageAge(21)).toEqual({ key: 'l.age_weeks', vars: { n: 3 } });
    expect(formatManageAge(300)).toEqual({ key: 'l.age_months', vars: { n: 10 } });
    // The keys live in the dictionary — t() resolves them.
    expect(t(formatManageAge(2).key)).toBe('منذ يومين');
  });
});
