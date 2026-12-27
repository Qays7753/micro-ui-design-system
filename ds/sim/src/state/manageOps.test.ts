/**
 * manageOps.test.ts — البنود الثلاثة من القرار 80ب (الدفعة الأولى):
 * إلغاء طلب فيه دفعات (Q15)، والمرتجع بعد التسليم (Q16)، والتحصيل
 * الناقص (Q17 «لن يُحصَّل» / «يبقى مستحقاً»). المرجع: مفهوم مانج
 * النهائي §5.1 و§13.4 (القيود) و§13.5 (العمليات ← القيود)،
 * ومواصفة spec-final (OP-CANCEL-SALE وOP-RETURN وOP-WRITE-OFF)،
 * ورحلات ux-final 3.11 (دفعة 20، احتفاظ 12، رد 8 الآن → الإيراد +12)
 * و3.12 (تسليم 100، تحصيل 30، مرتجع 80 مع رد فوري → المتبقي 0،
 * ورد 10 من الصندوق).
 */
import { describe, expect, test } from 'vitest';
import { cancelSaleEffect, returnEffect, writeoffEffect } from './manageOps';

describe('Q15 — إلغاء طلب فيه دفعات (OP-CANCEL-SALE)', () => {
  test('رحلة 3.11: دفعة 20، احتفاظ 12، رد 8 الآن → الإيراد +12 والصندوق −8', () => {
    // p = PRE = 20، m = 12، r = 8، رد الآن من صندوق «النقد».
    const fx = cancelSaleEffect({
      orderId: '1180',
      customer: 'سلمى الحوراني',
      prepaid: 20_000,
      kept: 12_000,
      refund: { mode: 'now', fund: 'cash' },
      date: '2026-12-22',
    });
    // Q15: REV += m (دفعات محتفَظ بها)، BOX[k] -= r، PRE -= p.
    expect(fx.revenueDelta).toBe(12_000);
    expect(fx.fundDeltas.cash).toBe(-8_000);
    expect(fx.prepaidDelta).toBe(-20_000);
    // حركة الاحتفاظ إيراد بتاريخ الإلغاء، وحركة الرد خروج من الصندوق.
    expect(fx.movements).toHaveLength(2);
    expect(fx.movements[0]!.op).toBe('cancelSale');
    expect(fx.movements[0]!.type).toBe('in');
    expect(fx.movements[0]!.amount).toBe(12_000);
    expect(fx.movements[0]!.date).toBe('2026-12-22');
    expect(fx.movements[1]!.type).toBe('out');
    expect(fx.movements[1]!.amount).toBe(8_000);
  });

  test('رد لاحقاً: الباقي يصير التزاماً «رد لعميل» لا يمس الصندوق', () => {
    const fx = cancelSaleEffect({
      orderId: '1180',
      customer: 'سلمى الحوراني',
      prepaid: 20_000,
      kept: 12_000,
      refund: { mode: 'later' },
      date: '2026-12-22',
    });
    expect(fx.revenueDelta).toBe(12_000);
    expect(fx.fundDeltas.cash ?? 0).toBe(0);
    // خط «عليك» نوع رد لعميل بالباقي 8.
    expect(fx.newDebt).toEqual({
      kind: 'customerRefund',
      total: 8_000,
      side: 'againstYou',
    });
    expect(fx.movements).toHaveLength(1);
  });

  test('الاحتفاظ الكامل (الافتراضي): كامل الدفعات إيراد ولا رد', () => {
    const fx = cancelSaleEffect({
      orderId: '1180',
      customer: 'سلمى الحوراني',
      prepaid: 20_000,
      kept: 20_000,
      refund: { mode: 'now', fund: 'cash' },
      date: '2026-12-22',
    });
    expect(fx.revenueDelta).toBe(20_000);
    expect(fx.fundDeltas.cash).toBe(0);
    expect(fx.newDebt).toBeNull();
    expect(fx.movements).toHaveLength(1);
  });

  test('بلا دفعات: لا قيد أصلًا (13.5: إلغاء طلب دون دفعات ← لا قيد)', () => {
    const fx = cancelSaleEffect({
      orderId: '1182',
      customer: 'عميل',
      prepaid: 0,
      kept: 0,
      refund: { mode: 'now', fund: 'cash' },
      date: '2026-12-22',
    });
    expect(fx.revenueDelta).toBe(0);
    expect(fx.movements).toHaveLength(0);
    expect(fx.newDebt).toBeNull();
  });
});

describe('Q16 — المرتجع بعد التسليم (OP-RETURN)', () => {
  test('رحلة 3.12: تسليم 100، محصّل 30، مرتجع 80 مع رد فوري → المتبقي 0 ورد 10 من الصندوق', () => {
    // صافي إيراد الطلب 100، المتبقي على العميل 70، r = 80.
    // x = min(80, 70) = 70 يُخصم من «لك»؛ y = 10 يُرد الآن.
    const fx = returnEffect({
      orderId: '1181',
      customer: 'أبو محمد',
      netRevenue: 100_000,
      outstanding: 70_000,
      amount: 80_000,
      refund: { mode: 'now', fund: 'cash' },
      date: '2026-12-22',
    });
    expect(fx.revenueDelta).toBe(-80_000);
    expect(fx.receivableDelta).toBe(-70_000);
    expect(fx.fundDeltas.cash).toBe(-10_000);
    expect(fx.newDebt).toBeNull();
    expect(fx.movements).toHaveLength(2);
    expect(fx.movements[0]!.op).toBe('return');
    expect(fx.movements[0]!.type).toBe('out');
    expect(fx.movements[0]!.amount).toBe(80_000);
    expect(fx.movements[0]!.date).toBe('2026-12-22');
  });

  test('مرتجع كامل الرد لاحقاً: الزائد يصير «رد لعميل» عليك', () => {
    const fx = returnEffect({
      orderId: '1181',
      customer: 'أبو محمد',
      netRevenue: 100_000,
      outstanding: 70_000,
      amount: 80_000,
      refund: { mode: 'later' },
      date: '2026-12-22',
    });
    expect(fx.revenueDelta).toBe(-80_000);
    expect(fx.receivableDelta).toBe(-70_000);
    expect(fx.fundDeltas.cash ?? 0).toBe(0);
    expect(fx.newDebt).toEqual({
      kind: 'customerRefund',
      total: 10_000,
      side: 'againstYou',
    });
  });

  test('مرتجع أصغر من المتبقي: يُخصم من «لك» فقط ولا مسّ للصندوق', () => {
    const fx = returnEffect({
      orderId: '1181',
      customer: 'أبو محمد',
      netRevenue: 100_000,
      outstanding: 70_000,
      amount: 30_000,
      refund: { mode: 'now', fund: 'cash' },
      date: '2026-12-22',
    });
    expect(fx.revenueDelta).toBe(-30_000);
    expect(fx.receivableDelta).toBe(-30_000);
    expect(fx.fundDeltas.cash).toBe(0);
    expect(fx.movements).toHaveLength(1);
  });
});

describe('Q17 — التحصيل الناقص (OP-WRITE-OFF «لن يُحصَّل»)', () => {
  test('على طلب: يخصم من الإيراد بتاريخ اليوم (نوع: خصم)', () => {
    const fx = writeoffEffect({
      debtId: 'د1',
      party: 'أم خالد',
      amount: 20_000,
      lineKind: 'saleRemainder',
      date: '2026-12-22',
    });
    expect(fx.receivableDelta).toBe(-20_000);
    expect(fx.revenueDelta).toBe(-20_000);
    // Q17 لا يمس أي صندوق (لا تحصيل ولا دفع).
    expect(Object.keys(fx.fundDeltas)).toHaveLength(0);
    expect(fx.movements).toHaveLength(1);
    expect(fx.movements[0]!.op).toBe('writeoff');
    expect(fx.movements[0]!.type).toBe('out');
  });

  test('على مستحق سابق: يخصم من الرصيد الافتتاحي لا من الإيراد', () => {
    const fx = writeoffEffect({
      debtId: 'د2',
      party: 'مستحق سابق',
      amount: 5_000,
      lineKind: 'priorReceivable',
      date: '2026-12-22',
    });
    expect(fx.receivableDelta).toBe(-5_000);
    expect(fx.revenueDelta).toBe(0);
    expect(fx.openingDelta).toBe(-5_000);
  });

  test('على سلفة: تُحتسب سحباً شخصياً (OWN_OUT)', () => {
    const fx = writeoffEffect({
      debtId: 'د3',
      party: 'خالد',
      amount: 7_000,
      lineKind: 'loan',
      date: '2026-12-22',
    });
    expect(fx.receivableDelta).toBe(-7_000);
    expect(fx.revenueDelta).toBe(0);
    expect(fx.withdrawalDelta).toBe(7_000);
  });
});
