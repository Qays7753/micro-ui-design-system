/**
 * arabicCount.test.ts — اختبارات دالة العدد العربي (قرار المنسّق، R2-A5):
 * المفرد، والمثنى بصيغتيه، وجمع 3–10، و11+، والصفر، والصفة المُطابِقة.
 */
import { describe, expect, it } from 'vitest';
import { arabicCount } from './arabicCount';

/** صيغ «حجز» — المثنى بصيغة الرفع (حجزان) وصيغة الجرّ تمررها الشاشة عند الحاجة. */
const HAJZ = { one: 'حجز', two: 'حجزان', few: 'حجوزات', many: 'حجزاً' };

/** صيغ «طلب». */
const TALAB = { one: 'طلب', two: 'طلبان', few: 'طلبات', many: 'طلباً' };

describe('arabicCount — قواعد العدد العربي', () => {
  it('المفرد (1): الاسم + «واحد» — «طلب واحد»', () => {
    expect(arabicCount(1, TALAB)).toBe('طلب واحد');
    expect(arabicCount(1, HAJZ)).toBe('حجز واحد');
  });

  it('المثنى (2): المثنى وحده — «طلبان»، وبصيغة الجرّ حين يمررها البادئ: «حجوزتين»', () => {
    expect(arabicCount(2, TALAB)).toBe('طلبان');
    expect(arabicCount(2, { ...HAJZ, two: 'حجوزتين' })).toBe('حجوزتين');
  });

  it('جمع القلة (3–10): العدد + الجمع — «3 طلبات» و«10 حجوزات»', () => {
    expect(arabicCount(3, TALAB)).toBe('3 طلبات');
    expect(arabicCount(5, HAJZ)).toBe('5 حجوزات');
    expect(arabicCount(10, HAJZ)).toBe('10 حجوزات');
  });

  it('أحد عشر فأكثر: العدد + المفرد المنصوب — «11 طلباً» و«21 حجزاً»', () => {
    expect(arabicCount(11, TALAB)).toBe('11 طلباً');
    expect(arabicCount(11, HAJZ)).toBe('11 حجزاً');
    expect(arabicCount(21, HAJZ)).toBe('21 حجزاً');
    expect(arabicCount(100, TALAB)).toBe('100 طلباً');
  });

  it('الصفر (وسالب): «لا» + الجمع — «لا طلبات»', () => {
    expect(arabicCount(0, TALAB)).toBe('لا طلبات');
    expect(arabicCount(-3, TALAB)).toBe('لا طلبات');
  });

  it('الكسور تُبتر إلى الصحيح: 2.9 مثنى، و3.1 جمع', () => {
    expect(arabicCount(2.9, TALAB)).toBe('طلبان');
    expect(arabicCount(3.1, TALAB)).toBe('3 طلبات');
  });

  it('الصفة تُطابق العدد: «حجز قادم واحد» / «حجزان قادمان» / «3 حجوزات قادمة» / «11 حجزاً قادماً»', () => {
    const QADIM = { one: 'قادم', two: 'قادمان', few: 'قادمة', many: 'قادماً' };
    expect(arabicCount(1, HAJZ, QADIM)).toBe('حجز قادم واحد');
    expect(arabicCount(2, HAJZ, QADIM)).toBe('حجزان قادمان');
    expect(arabicCount(3, HAJZ, QADIM)).toBe('3 حجوزات قادمة');
    expect(arabicCount(11, HAJZ, QADIM)).toBe('11 حجزاً قادماً');
  });

  it('الأرقام غربية 0–9 (الموجز §8) — لا أرقام عربية في الخرج', () => {
    expect(arabicCount(3, TALAB)).toMatch(/^3 /);
    expect(arabicCount(11, TALAB)).toMatch(/^11 /);
    expect(arabicCount(3, TALAB)).not.toMatch(/[٠-٩]/);
  });
});
