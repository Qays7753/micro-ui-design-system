/**
 * ح41 (ملحق الحركة 1.1 §3) — أهلية التطبيق **بساعة مصطنعة** (ق5): كل قاعدة
 * على تواريخ صريحة، ووضع التقييم يخطّي قواعد الأيام وحدها (البند 9).
 */
import { describe, expect, it } from 'vitest';
import { daysBetween, todayISO } from './clock';
import { inviteDayRulesOk, inviteEligible } from './inviteEligibility';

const rec = (patch: Partial<{ installDay: string | null; askOpenDays: string[]; lastInviteDay: string | null }> = {}) => ({
  installDay: '2026-11-01',
  askOpenDays: [] as string[],
  lastInviteDay: null,
  ...patch,
});

describe('ح41 — أهلية التطبيق بساعة مصطنعة (ق5)', () => {
  it('قاعدة 2: لا تشغيل يوم التثبيت', () => {
    expect(inviteDayRulesOk('2026-11-01', rec({ installDay: '2026-11-01' }))).toBe(false);
    expect(inviteDayRulesOk('2026-11-02', rec({ installDay: '2026-11-01' }))).toBe(true);
  });

  it('قاعدة 3: لا تشغيل خلال 7 أيام بعد فتح Ask — اليوم السابع محجوب والثامن حر', () => {
    expect(inviteDayRulesOk('2026-11-08', rec({ askOpenDays: ['2026-11-01'] }))).toBe(false);
    // الثامن حر (الفرق 8 خارج «الأيام السبعة الماضية»).
    expect(inviteDayRulesOk('2026-11-09', rec({ askOpenDays: ['2026-11-01'] }))).toBe(true);
    expect(inviteDayRulesOk('2026-11-10', rec({ askOpenDays: ['2026-11-01'] }))).toBe(true);
  });

  it('قاعدة 4: بعد 3 أيام استعمال مختلفة لا تشغيل نهائيًا', () => {
    expect(inviteDayRulesOk('2026-11-20', rec({ askOpenDays: ['2026-11-01', '2026-11-02'] }))).toBe(true);
    expect(inviteDayRulesOk('2026-11-20', rec({ askOpenDays: ['2026-11-01', '2026-11-02', '2026-11-03'] }))).toBe(false);
    // يوم واحد مكرر لا يعدّ مرتين (أيام **مختلفة**).
    expect(inviteDayRulesOk('2026-11-20', rec({ askOpenDays: ['2026-11-01'] }))).toBe(true);
  });

  it('مرة واحدة في اليوم كحد أقصى — لا تشغيل ثانٍ في اليوم نفسه', () => {
    expect(inviteDayRulesOk('2026-11-20', rec({ lastInviteDay: '2026-11-20' }))).toBe(false);
    expect(inviteDayRulesOk('2026-11-21', rec({ lastInviteDay: '2026-11-20' }))).toBe(true);
  });

  it('قاعدة 5: السائق لا تُطلق (أهلية) — وورقة مفتوحة أو تفكير يحجب', () => {
    const okRec = rec();
    expect(inviteEligible('2026-11-20', okRec, { profile: 'driver', sheetOpen: false, askLoading: false })).toBe(false);
    expect(inviteEligible('2026-11-20', okRec, { profile: 'standard', sheetOpen: true, askLoading: false })).toBe(false);
    expect(inviteEligible('2026-11-20', okRec, { profile: 'standard', sheetOpen: false, askLoading: true })).toBe(false);
    expect(inviteEligible('2026-11-20', okRec, { profile: 'standard', sheetOpen: false, askLoading: false })).toBe(true);
  });

  it('بلا سجل تثبيت (null): محجوب', () => {
    expect(inviteDayRulesOk('2026-11-20', rec({ installDay: null }))).toBe(false);
  });

  it('فرق الأيام الكامل بين يومين ISO', () => {
    expect(daysBetween('2026-11-01', '2026-11-01')).toBe(0);
    expect(daysBetween('2026-11-01', '2026-11-08')).toBe(7);
    expect(daysBetween('2026-11-08', '2026-11-01')).toBe(-7);
    // عبر الشهور والسنة (ساعة مصطنعة على أي حد).
    expect(daysBetween('2026-02-28', '2026-03-01')).toBe(1);
  });

  it('اليوم المحلي بصيغة ISO', () => {
    expect(todayISO(new Date(2026, 10, 27, 9, 30))).toBe('2026-11-27');
    expect(todayISO(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05');
  });
});
