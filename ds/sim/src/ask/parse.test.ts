/**
 * parse.test.ts — الاختبار الدائم لفهم التسجيل (جولة «اسأل مايكرو»
 * البند 1، أمر المالك 30/12/2026): يفحص النوع والمبلغ والاسم والصندوق
 * والتاريخ — لا «بطاقة ظهرت». جمل القبول الثلاث عشرة نصاً من الأمر
 * نفسه، ومعها عشر صيغ مختلفة على الأقل لكل نوع، والحالات الحارسة
 * (سؤال ليس تسجيلاً، والاستيضاحات، وعمليتين برسالة).
 */
import { describe, expect, it } from 'vitest';
import { parseRegistration } from './parse';
import type { RegDebts, RegOp, RegParse } from './parse';
import { normalizeArabic } from './normalize';

/** ديون البذرة (workspace.ts) للتحقق من استيضاح الدين (1ب). */
const DEBTS: RegDebts = {
  forYou: [
    { party: 'سلمى الحوراني', remaining: 187500 },
    { party: 'أبو محمد (محل النور للهدايا)', remaining: 45000 },
    { party: 'خالد الزعبي', remaining: 25000 },
  ],
  againstYou: [
    { party: 'معمل النور للشمع الخام والفتائل والعطور', remaining: 1280000 },
    { party: 'أم جهاد', remaining: 30000 },
    { party: 'سامر (أخي)', remaining: 150000 },
    { party: 'أبو محمد (محل النور للهدايا)', remaining: 12000 },
  ],
};
const TODAY = '2026-11-27'; // SIM_TODAY (الجمعة)

/** أول عملية من التسجيل — يفشل الاختبار إن لم تكن نية تسجيل. */
function opOf(text: string): RegOp {
  const r: RegParse = parseRegistration(text, DEBTS, TODAY);
  expect(r).not.toBeNull();
  expect(r).toHaveProperty('ops');
  const ops = (r as { ops: RegOp[] }).ops;
  expect(ops.length).toBeGreaterThan(0);
  return ops[0]!;
}

describe('فهم التسجيل — جمل القبول الثلاث عشرة (بند 1)', () => {
  it('بيع: النوع والمبلغ والصندوق والاسم والتاريخ', () => {
    // 1. دخل مبيعات 5 دنانير → بيع 5.000 يسأل عن الصندوق.
    expect(opOf('دخل مبيعات 5 دنانير')).toMatchObject({ kind: 'sale', amount: 5000, fund: null });
    // 4. بعت كيكة بـ5 دنانير كاش → كاملة: لا سؤال.
    expect(opOf('بعت كيكة بـ5 دنانير كاش')).toMatchObject({
      kind: 'sale', amount: 5000, fund: 'cash', note: 'كيكة', date: TODAY,
    });
    // 6. سجل بيع 3 كيكات بـ15 دينار: المبلغ 15 والكمية 3.
    expect(opOf('سجل بيع 3 كيكات بـ15 دينار')).toMatchObject({ kind: 'sale', amount: 15000, quantity: 3000 });
    // 13. سجّل بيع 25 لرنا على الحساب: الاسم «رنا» ويسأل عن الحساب (1هـ).
    expect(opOf('سجّل بيع 25 لرنا على الحساب')).toMatchObject({
      kind: 'sale', amount: 25000, party: 'رنا', credit: 'accountUnknown', fund: null,
    });
  });

  it('مصروف: النوع والمبلغ والتصنيف والتاريخ', () => {
    // 2. ندخل مصاريف 3 دنانير → مصروف 3.000 يسأل عن النوع.
    expect(opOf('ندخل مصاريف 3 دنانير')).toMatchObject({ kind: 'expense', amount: 3000, category: null });
    // 3. سجّل مصاريف 3 دنانير → مثله.
    expect(opOf('سجّل مصاريف 3 دنانير')).toMatchObject({ kind: 'expense', amount: 3000 });
    // 5. صرفت 3 دنانير بنزين → النوع من الوصف: تنقّل + «تأكّد منه».
    expect(opOf('صرفت 3 دنانير بنزين')).toMatchObject({
      kind: 'expense', amount: 3000, category: 'transport', categoryGuessed: true,
    });
    // 10. دفعت خمس دنانير غاز → الكلمات تُفهم (1ج) والنوع غاز.
    expect(opOf('دفعت خمس دنانير غاز')).toMatchObject({ kind: 'expense', amount: 5000, category: 'gas' });
    // 11. دفعت 3 كهرباء مبارح → تاريخ أمس (1د) والنوع كهرباء ومياه.
    expect(opOf('دفعت 3 كهرباء مبارح')).toMatchObject({
      kind: 'expense', amount: 3000, date: '2026-11-26', category: 'utilities',
    });
    // 9. اشتريت طحين بـ30 بالدين → يفتح النموذج الكامل (1و).
    expect(opOf('اشتريت طحين بـ30 بالدين')).toMatchObject({
      kind: 'expense', amount: 30000, note: 'طحين', credit: 'debt',
    });
  });

  it('تحصيل وسداد: النوع والمبلغ والطرف', () => {
    // 7. سجّل تحصيل 20 من أبو محمد → تحصيل 20 من أبو محمد.
    expect(opOf('سجّل تحصيل 20 من أبو محمد')).toMatchObject({
      kind: 'collect', amount: 20000,
      party: normalizeArabic('أبو محمد'),
    });
    // 8. دفعت لأبو محمد 50 من الدين → سداد 50 لأبو محمد.
    expect(opOf('دفعت لأبو محمد 50 من الدين')).toMatchObject({
      kind: 'settle', amount: 50000, party: normalizeArabic('أبو محمد'),
    });
  });

  it('عمليتان برسالة واحدة (1ز): بطاقة بعد بطاقة', () => {
    // 12. سجّل مصروف 3 كهرباء و5 غاز → بطاقتان.
    const r = parseRegistration('سجّل مصروف 3 كهرباء و5 غاز', DEBTS, TODAY);
    expect(r).toHaveProperty('ops');
    const ops = (r as { ops: RegOp[] }).ops;
    expect(ops.length).toBe(1);
    expect(ops[0]).toMatchObject({ kind: 'expense', amount: 3000, category: 'utilities' });
    expect(ops[0]!.queue.length).toBe(1);
    expect(ops[0]!.queue[0]).toMatchObject({ kind: 'expense', amount: 5000, category: 'gas' });
  });

  it('«مبيعات 5» وحدها: استيضاح لا تسجيل (1أ)', () => {
    const r = parseRegistration('مبيعات 5', DEBTS, TODAY);
    expect(r).toHaveProperty('clarify');
    const c = (r as { clarify: { op: RegOp; question: string } }).clarify;
    expect(c.question).toBe('bare-type');
    expect(c.op).toMatchObject({ kind: 'sale', amount: 5000 });
  });

  it('«كم دفعت؟» سؤال لا تسجيل (1أ)', () => {
    expect(parseRegistration('كم دفعت؟', DEBTS, TODAY)).toBeNull();
    expect(parseRegistration('شو مبيعات اليوم؟', DEBTS, TODAY)).toBeNull();
    expect(parseRegistration('مبيعات اليوم', DEBTS, TODAY)).toBeNull(); // بلا رقم: سؤال لا استيضاح.
  });
});

describe('فهم التسجيل — عشر صيغ لكل نوع (البند 1: «ومعها 10 صيغ مختلفة على الأقل لكل نوع»)', () => {
  it('البيع: عشر صيغ', () => {
    const cases: [string, Partial<RegOp>][] = [
      ['بعت كيكة بـ5 دنانير كاش', { amount: 5000, fund: 'cash' }],
      ['سجّل بيع 25 لرنا العبادي', { amount: 25000, party: 'رنا العبادي' }],
      ['دخل مبيعات 5 دنانير', { amount: 5000 }],
      ['سجّل مبيعات 8 دنانير', { amount: 8000 }],
      ['سجل بيع 3 كيكات بـ15 دينار', { amount: 15000, quantity: 3000 }],
      ['بعت 3 كيكات', { amount: null, quantity: 3000 }],
      ['بعت شمعة بـ10 من الدرج', { amount: 10000, fund: 'cash' }],
      ['بعت سلطة بـ7.5 دينار', { amount: 7500 }],
      ['سجّل مبيعات 12 دينار على الحساب', { amount: 12000, credit: 'accountUnknown' }],
      ['بعت 5 قطع بـ20 دينار من الحساب', { amount: 20000, quantity: 5000, fund: 'account' }],
    ];
    for (const [text, want] of cases) {
      const op = opOf(text);
      expect(op.kind, text).toBe('sale');
      expect(op, text).toMatchObject(want);
    }
  });

  it('المصروف: عشر صيغ', () => {
    const cases: [string, Partial<RegOp>][] = [
      ['ندخل مصاريف 3 دنانير', { amount: 3000 }],
      ['سجّل مصاريف 3 دنانير', { amount: 3000 }],
      ['صرفت 3 دنانير بنزين', { amount: 3000, category: 'transport' }],
      ['دفعت 3 كهرباء مبارح', { amount: 3000, date: '2026-11-26' }],
      ['دفعت خمس دنانير غاز', { amount: 5000, category: 'gas' }],
      ['اشتريت طحين بـ30 بالدين', { amount: 30000, credit: 'debt' }],
      ['سجّل مصروف 3 كهرباء و5 غاز', { amount: 3000 }],
      ['صرفت 10 دنانير إيجار من الدرج', { amount: 10000, fund: 'cash', category: 'rent' }],
      ['دفعت ٢٥ دينار رواتب', { amount: 25000, category: 'salaries' }], // أرقام شرقية.
      ['اشتريت قماش بـ12 دينار', { amount: 12000, note: 'قماش' }],
    ];
    for (const [text, want] of cases) {
      const op = opOf(text);
      expect(op.kind, text).toBe('expense');
      expect(op, text).toMatchObject(want);
    }
  });

  it('التحصيل: عشر صيغ', () => {
    const cases: [string, Partial<RegOp>][] = [
      ['سجّل تحصيل 20 من أبو محمد', { amount: 20000, party: 'ابو محمد' }],
      ['حصّلت 50 من رنا العبادي من الحساب', { amount: 50000, party: 'رنا العبادي', fund: 'account' }],
      ['سجّل تحصيل 20 من سلمى الحوراني', { amount: 20000, party: 'سلمي الحوراني' }],
      ['سدّدلي 10 من رنا', { amount: 10000, party: 'رنا' }],
      ['رجّعلي أبو محمد 5', { amount: 5000, party: 'ابو محمد' }],
      ['سجّل تحصيل 30 دنانير من خالد', { amount: 30000, party: 'خالد' }],
      ['سجّل تحصيل 15 دينار من أبو محمد كاش', { amount: 15000, party: 'ابو محمد', fund: 'cash' }],
      ['سجل تحصيل 8 دنانير من أم جهاد', { amount: 8000, party: 'ام جهاد' }],
      ['سجّل قبض 25 من رنا العبادي مبارح', { amount: 25000, party: 'رنا العبادي', date: '2026-11-26' }],
      ['سجّل قبض 40 من خالد الزعبي على الحساب', { amount: 40000, party: 'خالد الزعبي', credit: 'accountUnknown' }],
    ];
    for (const [text, want] of cases) {
      const op = opOf(text);
      expect(op.kind, text).toBe('collect');
      expect(op, text).toMatchObject(want);
    }
  });

  it('السداد: عشر صيغ', () => {
    const cases: [string, Partial<RegOp>][] = [
      ['دفعت لأبو محمد 50 من الدين', { amount: 50000, party: 'ابو محمد' }],
      ['سدّدت 100 لمعمل النور', { amount: 100000, party: 'معمل النور' }],
      ['رجّعت لرنا 20 دينار', { amount: 20000, party: 'رنا' }],
      ['سجّل سداد 30 لأم جهاد', { amount: 30000, party: 'ام جهاد' }],
      ['سددت لمعمل النور 50 من الدرج', { amount: 50000, party: 'معمل النور', fund: 'cash' }],
      ['دفعت دين 12 لأم جهاد', { amount: 12000, party: 'ام جهاد' }],
      ['سدّدت 8 دنانير لسامر', { amount: 8000, party: 'سامر' }],
      ['سجّل سداد 200 لرنا مبارح', { amount: 200000, party: 'رنا', date: '2026-11-26' }],
      ['سجل سداد 5 لسامر من الحساب', { amount: 5000, party: 'سامر', fund: 'account' }],
      ['سدّدت لأم جهاد 7.5 دينار', { amount: 7500, party: 'ام جهاد' }],
    ];
    for (const [text, want] of cases) {
      const op = opOf(text);
      expect(op.kind, text).toBe('settle');
      expect(op, text).toMatchObject(want);
    }
  });
});

describe('المبلغ بالكلمات (1ج: «خمس دنانير»، «نص دينار»، «دينارين وربع»)', () => {
  it('أشكال المبالغ الكلامية', () => {
    expect(opOf('دفعت خمس دنانير غاز').amount).toBe(5000);
    expect(opOf('صرفت عشرة دنانير').amount).toBe(10000);
    expect(opOf('دفعت نص دينار غاز').amount).toBe(500);
    expect(opOf('صرفت ربع دينار').amount).toBe(250);
    expect(opOf('دفعت دينارين وربع كهرباء').amount).toBe(2250);
    expect(opOf('دفعت دينار ونص غاز').amount).toBe(1500);
    expect(opOf('بعت سلطة بـ7.5 دينار').amount).toBe(7500);
    expect(opOf('صرفت ٢٠ دينار غاز').amount).toBe(20000); // شرقية.
  });

  it('الكمية قبل الصنف والمبلغ بعدها (1ج)', () => {
    expect(opOf('سجل بيع 3 كيكات بـ15 دينار')).toMatchObject({ amount: 15000, quantity: 3000 });
    expect(opOf('بعت 3 كيكات')).toMatchObject({ amount: null, quantity: 3000 }); // المبلغ يُسأل.
  });
});

describe('التاريخ (1د: «مبارح» و«أمس» و«يوم …» — لا مستقبل)', () => {
  it('الكلمات الزمنية', () => {
    expect(opOf('دفعت 3 كهرباء مبارح').date).toBe('2026-11-26');
    expect(opOf('دفعت 3 كهرباء أمس').date).toBe('2026-11-26');
    expect(opOf('دفعت 3 كهرباء اليوم').date).toBe(TODAY);
    // الجمعة 27/11: آخر خميس ماضٍ = 26/11 (أمس)، وآخر جمعة = 20/11.
    expect(opOf('دفعت 3 كهرباء يوم الخميس').date).toBe('2026-11-26');
    expect(opOf('دفعت 3 كهرباء يوم الجمعة').date).toBe('2026-11-20');
    expect(opOf('دفعت 3 كهرباء يوم الأحد').date).toBe('2026-11-22');
  });
});

describe('استيضاح الدين (1ب: «قبضت من» أو «دفعت لـ» مع اسم له دين مفتوح)', () => {
  it('قبضت من سلمى (لها دين لك) → يسأل الدين أم عملية جديدة', () => {
    const r = parseRegistration('قبضت من سلمى الحوراني 20', DEBTS, TODAY);
    expect(r).toHaveProperty('clarify');
    expect((r as { clarify: { question: string } }).clarify.question).toBe('debt-or-new');
  });
  it('سجّل تحصيل (صيغة صريحة) → لا استيضاح', () => {
    const r = parseRegistration('سجّل تحصيل 20 من أبو محمد', DEBTS, TODAY);
    expect(r).toHaveProperty('ops');
  });
  it('دفعت لمعمل النور (له دين عليك) → يسأل', () => {
    const r = parseRegistration('دفعت لمعمل النور 100', DEBTS, TODAY);
    expect(r).toHaveProperty('clarify');
    expect((r as { clarify: { question: string } }).clarify.question).toBe('debt-or-new');
  });
  it('دفعت لرنا (لا دين) → مصروف بلا استيضاح', () => {
    const r = parseRegistration('دفعت لرنا العبادي 5 دنانير', DEBTS, TODAY);
    expect(r).toHaveProperty('ops');
    expect((r as { ops: RegOp[] }).ops[0]).toMatchObject({ kind: 'expense', party: 'رنا العبادي' });
  });
  it('«من الدين» يحسم السداد بلا استيضاح (جملة القبول 8)', () => {
    const r = parseRegistration('دفعت لأبو محمد 50 من الدين', DEBTS, TODAY);
    expect(r).toHaveProperty('ops');
    expect((r as { ops: RegOp[] }).ops[0]).toMatchObject({ kind: 'settle' });
  });
});

describe('سحب وإيداع وتحويل (1و: شاشته ومعه المبلغ)', () => {
  it('الأنواع الثلاثة', () => {
    expect(opOf('سحبت 50 من الدرج')).toMatchObject({ kind: 'withdraw', amount: 50000, fund: 'cash' });
    expect(opOf('أودعت 20 في الحساب')).toMatchObject({ kind: 'deposit', amount: 20000, fund: 'account' });
    expect(opOf('حولت 30 من الحساب للدرج')).toMatchObject({ kind: 'transfer', amount: 30000 });
  });
});

describe('لا مبلغ ولا نوع خاطئ يصل بلا سؤال (البند 1: القاعدة الحارسة)', () => {
  it('المبلغ الناقص يبقى null لا قيمة مخترعة', () => {
    expect(opOf('بعت 3 كيكات').amount).toBeNull();
    expect(opOf('رجّعلي أبو محمد').amount).toBeNull();
    expect(opOf('ندخل مصاريف').amount).toBeNull();
  });
  it('النوع لا يُخمّن بلا دليل — بلا كلمة تصنيف لا تصنيف', () => {
    expect(opOf('ندخل مصاريف 3 دنانير').category).toBeNull();
    expect(opOf('صرفت 3 دنانير بنزين')).toMatchObject({ category: 'transport', categoryGuessed: true });
  });
  it('«على الحساب» يسأل دائماً (1هـ) ولا يملأ الصندوق', () => {
    expect(opOf('سجّل بيع 25 لرنا على الحساب')).toMatchObject({ credit: 'accountUnknown', fund: null });
    expect(opOf('سجّل بيع 25 لرنا')).toMatchObject({ credit: 'none' });
  });
});
