/**
 * ownerForms.test.ts — اختبارات نماذج العمليات الأربعة بأرقام القسم 14
 * من الكونسبت حرفيًا (S2/S5/S6/S9 وT7/T13/T15/T16/T23/T25/T26/T27/T30)،
 * ولكل خيار أثره على الصندوق والربح والمستحقات والالتزامات.
 */
import { describe, expect, it } from 'vitest';
import type { Debt } from '../data/types';
import { collectPay, expense, openLinesFor, ownerMoney, transfer } from './ownerForms';

const TODAY = '2026-11-27';

/** صانع خط دين للاختبارات (فلس). */
function debt(partial: Partial<Debt> & Pick<Debt, 'id' | 'party' | 'kind' | 'side' | 'total' | 'since'>): Debt {
  return {
    paid: 0,
    remaining: partial.total,
    dueDate: null,
    overdue: false,
    settled: false,
    ...partial,
  };
}

const MUHAMMAD_LINES: Debt[] = [
  debt({ id: 'د1', party: 'محمد', kind: 'saleRemainder', side: 'forYou', total: 30_000, since: '2026-11-01' }),
  debt({ id: 'د2', party: 'محمد', kind: 'saleRemainder', side: 'forYou', total: 40_000, since: '2026-11-05' }),
  debt({ id: 'د3', party: 'محمد', kind: 'saleRemainder', side: 'forYou', total: 50_000, since: '2026-11-10' }),
];

describe('P-63 تحصيل أو سداد', () => {
  it('T27 — توزيع 100 على ثلاثة طلبات (30/40/50) من الأقدم: 30 ثم 40 ثم 30، ويبقى 20 على الثالث', () => {
    const r = collectPay(
      { direction: 'collect', party: 'محمد', prior: false, amount: 100_000, fund: 'account', date: TODAY, note: '' },
      MUHAMMAD_LINES,
      TODAY,
    );
    expect(r.ok).toBe(true);
    expect(r.payments).toEqual([
      { debtId: 'د1', amount: 30_000 },
      { debtId: 'د2', amount: 40_000 },
      { debtId: 'د3', amount: 30_000 },
    ]);
    // الصندوق +100، و«لك» −100 (لا زيادة).
    expect(r.effect.fundDeltas).toEqual({ account: 100_000 });
    expect(r.effect.receivableDelta).toBe(-100_000);
    expect(r.overpayKept).toBe(0);
  });

  it('T23 — تحصيل 55 على متبقٍّ 50 في طلب: Q6 بـ50 وQ18 بـ5 (رسالة «تم احتساب الزيادة 5 لصالحك») والإيراد +55', () => {
    const lines = [debt({ id: 'د9', party: 'سلمى', kind: 'saleRemainder', side: 'forYou', total: 50_000, since: '2026-11-20', remaining: 50_000 })];
    const r = collectPay(
      { direction: 'collect', party: 'سلمى', prior: false, amount: 55_000, fund: 'cash', date: TODAY, note: '' },
      lines,
      TODAY,
    );
    expect(r.ok).toBe(true);
    expect(r.overpayKept).toBe(5_000);
    expect(r.effect.revenueDelta).toBe(5_000); // Q18: الإيراد +55 (50 حركة + 5 زيادة)
    expect(r.effect.receivableDelta).toBe(-50_000);
    expect(r.effect.fundDeltas).toEqual({ cash: 55_000 });
  });

  it('T7 — تحصيل 80 على مستحق سابق متبقيه 50: مرفوض E-OVERPAY (الزيادة على غير الطلبات ممنوعة)', () => {
    const lines = [debt({ id: 'د5', party: 'أبو محمد', kind: 'priorReceivable', side: 'forYou', total: 50_000, since: '2026-11-01' })];
    const r = collectPay(
      { direction: 'collect', party: 'أبو محمد', prior: false, amount: 80_000, fund: 'cash', date: TODAY, note: '' },
      lines,
      TODAY,
    );
    expect(r.ok).toBe(false);
    expect(r.error).toBe('E-OVERPAY');
  });

  it('E-NO-OPEN-BALANCE — اسم بلا خطوط مفتوحة دون «مستحق سابق»، يُفحص قبل قاعدة الزيادة', () => {
    const r = collectPay(
      { direction: 'collect', party: 'غريب', prior: false, amount: 10_000, fund: 'cash', date: TODAY, note: '' },
      MUHAMMAD_LINES,
      TODAY,
    );
    expect(r.ok).toBe(false);
    expect(r.error).toBe('E-NO-OPEN-BALANCE');
  });

  it('S5 — مستحق سابق 100 حُصِّل فورًا: النقد +100، الربح 0، وخط «لك» ينشأ مسدَّدًا (صافي AR صفر)', () => {
    const r = collectPay(
      { direction: 'collect', party: 'محمد', prior: true, amount: 100_000, fund: 'cash', date: TODAY, note: '' },
      [],
      TODAY,
    );
    expect(r.ok).toBe(true);
    expect(r.effect.fundDeltas).toEqual({ cash: 100_000 });
    expect(r.effect.revenueDelta).toBe(0); // الربح لا يتأثر (I5)
    expect(r.effect.receivableDelta).toBe(0); // ينشأ ويسدَّد فورًا
    expect(r.newDebts).toHaveLength(1);
    expect(r.newDebts[0]).toMatchObject({ kind: 'priorReceivable', side: 'forYou', total: 100_000, paid: 100_000, remaining: 0, settled: true });
  });

  it('T13 — التزام سابق 70 سُدِّد: النقد −70، الربح 0، وخط «عليك» ينشأ مسدَّدًا', () => {
    const r = collectPay(
      { direction: 'pay', party: 'أم جهاد', prior: true, amount: 70_000, fund: 'cash', date: TODAY, note: '' },
      [],
      TODAY,
    );
    expect(r.ok).toBe(true);
    expect(r.effect.fundDeltas).toEqual({ cash: -70_000 });
    expect(r.effect.revenueDelta).toBe(0);
    expect(r.newDebts[0]).toMatchObject({ kind: 'priorPayable', side: 'againstYou', settled: true });
  });

  it('سداد أكثر من المتبقي: مرفوض E-OVERPAY', () => {
    const lines = [debt({ id: 'د3', party: 'مؤسسة الخطيب', kind: 'supplier', side: 'againstYou', total: 128_000, since: '2026-11-15' })];
    const r = collectPay(
      { direction: 'pay', party: 'مؤسسة الخطيب', prior: false, amount: 200_000, fund: 'account', date: TODAY, note: '' },
      lines,
      TODAY,
    );
    expect(r.ok).toBe(false);
    expect(r.error).toBe('E-OVERPAY');
  });

  it('المبلغ صفر مرفوض، والاسم فارغ مرفوض، والتاريخ المستقبلي مرفوض', () => {
    const bad1 = collectPay({ direction: 'collect', party: 'محمد', prior: false, amount: 0, fund: 'cash', date: TODAY, note: '' }, MUHAMMAD_LINES, TODAY);
    expect(bad1.error).toBe('E-AMOUNT');
    const bad2 = collectPay({ direction: 'collect', party: '  ', prior: false, amount: 5_000, fund: 'cash', date: TODAY, note: '' }, MUHAMMAD_LINES, TODAY);
    expect(bad2.error).toBe('E-NAME-REQUIRED');
    const bad3 = collectPay({ direction: 'collect', party: 'محمد', prior: false, amount: 5_000, fund: 'cash', date: '2026-11-28', note: '' }, MUHAMMAD_LINES, TODAY);
    expect(bad3.error).toBe('E-FUTURE-DATE');
  });

  it('openLinesFor — الخطوط المفتوحة للاسم بالاتجاه مرتبة من الأقدم، والمسدَّد والاسم الآخر خارجها', () => {
    const all = [
      ...MUHAMMAD_LINES,
      debt({ id: 'د4', party: 'محمد', kind: 'saleRemainder', side: 'forYou', total: 9_000, since: '2026-11-03', settled: true, remaining: 0 }),
      debt({ id: 'د6', party: 'رنا', kind: 'loan', side: 'forYou', total: 9_000, since: '2026-10-01' }),
      debt({ id: 'د7', party: 'محمد', kind: 'supplier', side: 'againstYou', total: 9_000, since: '2026-10-01' }),
    ];
    expect(openLinesFor(all, 'محمد', 'forYou').map((d) => d.id)).toEqual(['د1', 'د2', 'د3']);
  });
});

describe('P-64 مصروف أو شراء', () => {
  it('T30 — مصروف 12 + توصيل 2 مدفوع نقداً: المصروف 14 بتصنيفه، والنقد −14', () => {
    const r = expense(
      { amount: 12_000, category: 'materials_packaging', deliveryCost: 2_000, payKind: 'full', paidAmount: 0, source: 'cash', supplier: '', date: TODAY, note: '' },
      TODAY,
    );
    expect(r.ok).toBe(true);
    expect(r.effect.expenseDelta).toBe(14_000);
    expect(r.effect.fundDeltas).toEqual({ cash: -14_000 });
    expect(r.movements).toHaveLength(1);
    expect(r.movements[0]).toMatchObject({ op: 'expense', category: 'materials_packaging', amount: 14_000, fund: 'cash' });
  });

  it('T15 — مصروف غاز 15 من المال الشخصي: المصروف +15 والصناديق لا تتغير (إيداع يغطيه) والربح −15', () => {
    const r = expense(
      { amount: 15_000, category: 'gas', deliveryCost: 0, payKind: 'full', paidAmount: 0, source: 'personal', supplier: '', date: TODAY, note: '' },
      TODAY,
    );
    expect(r.ok).toBe(true);
    expect(r.effect.expenseDelta).toBe(15_000);
    expect(r.effect.fundDeltas).toEqual({}); // Q10+Q8: صافي الصندوق صفر
    expect(r.movements).toHaveLength(2);
    expect(r.movements[0]).toMatchObject({ op: 'deposit', amount: 15_000, fund: 'cash' });
    expect(r.movements[1]).toMatchObject({ op: 'expense', amount: 15_000, fund: 'cash' });
  });

  it('S2 — معدات 300 مدفوع جزئياً 100 نقداً: المصروف +300، النقد −100، والتزام مورد 200', () => {
    const r = expense(
      { amount: 300_000, category: 'equipment', deliveryCost: 0, payKind: 'partial', paidAmount: 100_000, source: 'cash', supplier: 'مورد الأفران', date: TODAY, note: '' },
      TODAY,
    );
    expect(r.ok).toBe(true);
    expect(r.effect.expenseDelta).toBe(300_000);
    expect(r.effect.fundDeltas).toEqual({ cash: -100_000 });
    expect(r.effect.payableDelta).toBe(200_000);
    expect(r.newDebt).toMatchObject({ kind: 'supplier', party: 'مورد الأفران', total: 300_000, paid: 100_000, remaining: 200_000 });
    expect(r.debtPaid).toBe(100_000);
  });

  it('T16 — مواد 120 مدفوع جزئياً 50 نقداً: المصروف +120، النقد −50، والتزام 70', () => {
    const r = expense(
      { amount: 120_000, category: 'materials_packaging', deliveryCost: 0, payKind: 'partial', paidAmount: 50_000, source: 'cash', supplier: 'مؤسسة الخطيب', date: TODAY, note: '' },
      TODAY,
    );
    expect(r.ok).toBe(true);
    expect(r.effect.expenseDelta).toBe(120_000);
    expect(r.effect.fundDeltas).toEqual({ cash: -50_000 });
    expect(r.effect.payableDelta).toBe(70_000);
    expect(r.newDebt).toMatchObject({ remaining: 70_000 });
  });

  it('آجل بالكامل: لا حركة صندوق، والتزام بالإجمالي، والمصروف يدخل الربح مهما الدفع', () => {
    const r = expense(
      { amount: 120_000, category: 'utilities', deliveryCost: 0, payKind: 'credit', paidAmount: 0, source: 'cash', supplier: 'شركة الكهرباء', date: TODAY, note: '' },
      TODAY,
    );
    expect(r.ok).toBe(true);
    expect(r.effect.fundDeltas).toEqual({});
    expect(r.effect.expenseDelta).toBe(120_000);
    expect(r.effect.payableDelta).toBe(120_000);
    /* أمر المالك 29/12/2026 (البند 3): الإجمالي يدخل المصاريف مهما
     * الدفع — قيد الفاتورة حركة مصروف بلا صندوق (لا نقد يتحرك Q9). */
    expect(r.movements).toHaveLength(1);
    expect(r.movements[0]).toMatchObject({ op: 'expense', type: 'out', amount: 120_000, fund: undefined });
    expect(r.newDebt).toMatchObject({ kind: 'supplier', remaining: 120_000 });
  });

  it('جزئي من المال الشخصي: Q9 + Q10 + Q7 — صافي الصندوق صفر', () => {
    const r = expense(
      { amount: 100_000, category: 'tools', deliveryCost: 0, payKind: 'partial', paidAmount: 40_000, source: 'personal', supplier: 'ورشة الشميساني', date: TODAY, note: '' },
      TODAY,
    );
    expect(r.ok).toBe(true);
    expect(r.effect.fundDeltas).toEqual({});
    expect(r.effect.payableDelta).toBe(60_000);
    /* فاتورة بلا صندوق (الإجمالي في المصاريف) + إيداع 40 + سداد 40. */
    expect(r.movements).toHaveLength(3);
    expect(r.movements[0]).toMatchObject({ op: 'expense', fund: undefined, amount: 100_000 });
    expect(r.movements[1]).toMatchObject({ op: 'deposit', fund: 'cash', amount: 40_000 });
    expect(r.movements[2]).toMatchObject({ op: 'pay', fund: 'cash', amount: 40_000 });
  });

  it('E-AMOUNT — المدفوع الجزئي ليس بين صفر والإجمالي (m = t)', () => {
    const r = expense(
      { amount: 100_000, category: 'tools', deliveryCost: 0, payKind: 'partial', paidAmount: 100_000, source: 'cash', supplier: 'ورشة', date: TODAY, note: '' },
      TODAY,
    );
    expect(r.ok).toBe(false);
    expect(r.error).toBe('E-AMOUNT');
  });

  it('E-NAME-REQUIRED — الآجل بلا اسم مورد مرفوض، وبلا تصنيف مرفوض (G-08)', () => {
    const r1 = expense(
      { amount: 50_000, category: 'gas', deliveryCost: 0, payKind: 'credit', paidAmount: 0, source: 'cash', supplier: '  ', date: TODAY, note: '' },
      TODAY,
    );
    expect(r1.error).toBe('E-NAME-REQUIRED');
    const r2 = expense(
      { amount: 50_000, category: null, deliveryCost: 0, payKind: 'full', paidAmount: 0, source: 'cash', supplier: '', date: TODAY, note: '' },
      TODAY,
    );
    expect(r2.ok).toBe(false);
  });
});

describe('P-65 إيداع أو سحب شخصي', () => {
  it('S9 — سحب شخصي 200: النقد −200، والربح لا يتغير', () => {
    const r = ownerMoney({ direction: 'withdraw', amount: 200_000, fund: 'cash', kind: 'personal', name: '', date: TODAY, note: '' }, TODAY);
    expect(r.ok).toBe(true);
    expect(r.effect.fundDeltas).toEqual({ cash: -200_000 });
    expect(r.effect.revenueDelta).toBe(0);
    expect(r.effect.expenseDelta).toBe(0);
    expect(r.newDebt).toBeNull();
  });

  it('S6 — إيداع 50 مبلغ مستدان من أخي: النقد +50، والتزام 50، والربح 0', () => {
    const r = ownerMoney({ direction: 'deposit', amount: 50_000, fund: 'cash', kind: 'borrowed', name: 'سامر (أخي)', date: TODAY, note: '' }, TODAY);
    expect(r.ok).toBe(true);
    expect(r.effect.fundDeltas).toEqual({ cash: 50_000 });
    expect(r.effect.payableDelta).toBe(50_000);
    expect(r.effect.revenueDelta + r.effect.expenseDelta).toBe(0);
    expect(r.newDebt).toMatchObject({ kind: 'borrowed', party: 'سامر (أخي)', side: 'againstYou', remaining: 50_000 });
  });

  it('T25 — سلفة 50 لأخت: النقد −50، ومستحق لك 50، والسحوبات الشخصية لا تتغير', () => {
    const r = ownerMoney({ direction: 'withdraw', amount: 50_000, fund: 'cash', kind: 'loan', name: 'أختي', date: TODAY, note: '' }, TODAY);
    expect(r.ok).toBe(true);
    expect(r.effect.fundDeltas).toEqual({ cash: -50_000 });
    expect(r.effect.receivableDelta).toBe(50_000);
    expect(r.newDebt).toMatchObject({ kind: 'loan', party: 'أختي', side: 'forYou', remaining: 50_000 });
    // السحب الشخصي (OWN_OUT) لا يزيد: الحركة op 'withdraw' لكن قيد السحب
    // الشخصي محسوب في لوحة المؤشرات من السحب الشخصي وحده (I5/§13.8).
    expect(r.movements[0]).toMatchObject({ op: 'withdraw', party: 'أختي' });
  });

  it('سلفة بلا اسم مرفوضة E-NAME-REQUIRED، ومستدان بلا اسم كذلك', () => {
    const r1 = ownerMoney({ direction: 'withdraw', amount: 5_000, fund: 'cash', kind: 'loan', name: '', date: TODAY, note: '' }, TODAY);
    expect(r1.error).toBe('E-NAME-REQUIRED');
    const r2 = ownerMoney({ direction: 'deposit', amount: 5_000, fund: 'cash', kind: 'borrowed', name: ' ', date: TODAY, note: '' }, TODAY);
    expect(r2.error).toBe('E-NAME-REQUIRED');
  });

  it('إيداع من المال الشخصي: النقد +50 وبلا التزام', () => {
    const r = ownerMoney({ direction: 'deposit', amount: 50_000, fund: 'account', kind: 'personal', name: '', date: TODAY, note: '' }, TODAY);
    expect(r.ok).toBe(true);
    expect(r.effect.fundDeltas).toEqual({ account: 50_000 });
    expect(r.newDebt).toBeNull();
  });
});

describe('P-66 تحويل', () => {
  it('Q14 — النقص من المصدر والزيادة في الوجهة، ولا أثر على الربح ولا الإجمالي', () => {
    const r = transfer({ from: 'cash', to: 'account', amount: 50_000, date: TODAY, note: '' }, TODAY);
    expect(r.ok).toBe(true);
    expect(r.effect.fundDeltas).toEqual({ cash: -50_000, account: 50_000 });
    expect(r.effect.revenueDelta).toBe(0);
    expect(r.effect.expenseDelta).toBe(0);
    expect(r.movements[0]).toMatchObject({ op: 'transfer', type: 'transfer', from: 'cash', to: 'account', amount: 50_000 });
  });

  it('الصندوقان نفسهما مرفوضان، والمبلغ غير الموجب مرفوض، والمستقبلي مرفوض', () => {
    expect(transfer({ from: 'cash', to: 'cash', amount: 5_000, date: TODAY, note: '' }, TODAY).error).toBe('E-SAME-BOX');
    expect(transfer({ from: 'cash', to: 'account', amount: 0, date: TODAY, note: '' }, TODAY).error).toBe('E-AMOUNT');
    expect(transfer({ from: 'cash', to: 'account', amount: 5_000, date: '2026-12-01', note: '' }, TODAY).error).toBe('E-FUTURE-DATE');
  });
});
