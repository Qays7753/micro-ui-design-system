/**
 * periods.test.ts — فترات لوحة المؤشرات (§3.5): النطاقات والتسميات
 * القصيرة والكاملة والأعمدة الأربعة عشر.
 */
import { describe, expect, it } from 'vitest';
import { inRange, monthStartOf, periodRange, profitBars, weekStartOf } from './periods';

const TODAY = '2026-11-27'; // السبت — اليوم المثبت للمحاكاة

describe('لوحة المؤشرات §3.5 — الفترات', () => {
  it('weekStartOf/monthStartOf: أول الاثنين وأول الشهر', () => {
    expect(weekStartOf(TODAY)).toBe('2026-11-23'); // السبت → الاثنين قبله
    expect(weekStartOf('2026-11-23')).toBe('2026-11-23'); // الاثنين نفسه
    expect(weekStartOf('2026-11-29')).toBe('2026-11-23'); // الأحد آخر الأسبوع
    expect(monthStartOf(TODAY)).toBe('2026-11-01');
  });

  it('periodRange: النطاقات الأربعة مغلقة (منذ البداية من أول حركة)', () => {
    expect(periodRange('week', TODAY, '2025-12-01')).toEqual({ start: '2026-11-23', end: TODAY });
    expect(periodRange('month', TODAY, '2025-12-01')).toEqual({ start: '2026-11-01', end: TODAY });
    expect(periodRange('year', TODAY, '2025-12-01')).toEqual({ start: '2026-01-01', end: TODAY });
    expect(periodRange('sinceStart', TODAY, '2025-12-01')).toEqual({ start: '2025-12-01', end: TODAY });
    expect(inRange('2025-12-01', { start: '2025-12-01', end: '2026-01-01' })).toBe(true); // مغلق الجهتين
  });

  it('أعمدة الأسبوع: آخر 8 أسابيع، القصير «23/11» والكامل نطاق الأسبوع', () => {
    const bars = profitBars('week', TODAY, '2025-12-01');
    expect(bars).toHaveLength(8);
    expect(bars[0]!.shortLabel).toBe('05/10');
    expect(bars[7]!.range).toEqual({ start: '2026-11-23', end: '2026-11-29' });
    expect(bars[7]!.shortLabel).toBe('23/11');
    expect(bars[7]!.fullLabel).toBe('23/11/2026 – 29/11/2026');
  });

  it('أعمدة الشهر: آخر 12 شهراً، القصير رقم الشهر والكامل «11/2026»', () => {
    const bars = profitBars('month', TODAY, '2025-12-01');
    expect(bars).toHaveLength(12);
    expect(bars[0]!.shortLabel).toBe('12'); // 12/2025 الأقدم يميناً
    expect(bars[0]!.fullLabel).toBe('12/2025');
    expect(bars[11]!.shortLabel).toBe('11');
    expect(bars[11]!.fullLabel).toBe('11/2026');
    expect(bars[1]!.range).toEqual({ start: '2026-01-01', end: '2026-01-31' }); // كانون الثاني 31 يوماً
  });

  it('أعمدة السنة: كل سنة من أول حركة — «2026» للاثنين', () => {
    const bars = profitBars('year', TODAY, '2025-12-01');
    expect(bars.map((b) => b.shortLabel)).toEqual(['2025', '2026']);
    expect(bars[1]!.fullLabel).toBe('2026');
    expect(bars[1]!.range).toEqual({ start: '2026-01-01', end: '2026-12-31' });
  });
});
