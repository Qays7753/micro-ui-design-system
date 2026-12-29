/**
 * moneyOps.test.ts — الاختبار الدائم لكل عملية مالية (أمر المالك
 * 29/12/2026، البند 3): بيع، وتسليم، وتحصيل، ودفعة مقدمة، وسداد،
 * ومصروف، ومصروف بالدين، وسحب، وإيداع، وتحويل، ومرتجع، وشطب، وتصحيح
 * سعر.
 *
 * لكل واحدة: قبلها وبعدها، ثم إلغاؤها، ثم تعديلها إلى أكثر وإلى أقل —
 * وكل صندوق ودين وربح يعود إلى رقمه بالفلس. اللقطة: رصيد كل صندوق،
 * وكل خط دين (المدفوع والمتبقي والمسدَّد والكلي)، وربح الشهر بمحرك
 * لوحة المؤشرات نفسه (periodFigures §8)، والمدفوع على الطلب للمرتبطة
 * به. الاستثناء الموثق بعقد المنتج: التسليم لا يُعدَّل (V01 — عكسه
 * إبطال التسليم OP-UNDO-DELIVERY). المصروف الآجل قيده فاتورة بلا
 * صندوق (Q9: لا نقد يتحرك) — تُلغى فتُبطل خط المورد، وتُعدَّل
 * فيتبع خطها الإجمالي الجديد.
 */
import { describe, expect, it } from 'vitest';
import { FUNDS, fundBalance, orderPaid } from '../data';
import { SIM_TODAY } from '../data/types';
import { initialState } from './initial';
import { reducer } from './reducer';
import { periodFigures } from '../indicators/figures';
import { monthStartOf } from '../indicators/periods';
import type { SimAction, SimState } from './types';

const S = () => initialState();

function run(state: SimState, ...actions: SimAction[]): SimState {
  return actions.reduce((s, a) => reducer(s, a), state);
}

/** ربح شهر بالفلس — محرك لوحة المؤشرات نفسه (§8، netProfit كما ورقة
 *  التعديل V02-V04 تحسبه). */
function monthProfitOf(state: SimState, monthOf = SIM_TODAY): number {
  const start = monthStartOf(monthOf);
  const [y, m] = start.split('-');
  const nextY = m === '12' ? String(Number(y) + 1) : y;
  const nextM = m === '12' ? '01' : String(Number(m) + 1).padStart(2, '0');
  const figures = periodFigures(
    { movements: state.movements, debts: state.debts, orders: state.orders, funds: FUNDS, today: SIM_TODAY },
    { start, end: `${nextY}-${nextM}-01` },
    { unknownOpening: false },
  );
  return figures.netProfit;
}

/** لقطة كل رقم مالي: الصناديق والديون والربح — بالفلس. */
function snap(state: SimState): {
  funds: Record<string, number>;
  debts: Array<[string, number, number, number, boolean]>;
  profit: number;
  ordersPaid: Record<string, number>;
} {
  return {
    funds: Object.fromEntries(FUNDS.map((f) => [f.id, fundBalance(state.movements, f.id)])),
    /* المبطَل (voided) لا يظهر في أي قائمة (مغلق بلا دفع) — خارج اللقطة
     *  كما خارج «مين عليه لك» و«لمين عليك». */
    debts: [...state.debts]
      .filter((d) => d.voided !== true)
      .sort((a, b) => a.id.localeCompare(b.id))
      .map((d) => [d.id, d.paid, d.remaining, d.total, d.settled] as [string, number, number, number, boolean]),
    profit: monthProfitOf(state),
    ordersPaid: Object.fromEntries(state.orders.map((o) => [o.id, orderPaid(o, state.movements)])),
  };
}

/** الدورة الكاملة لعملية ذات حركة: بعدها، ثم إلغاؤها (كل رقم يعود)،
 *  ثم إعادتها وتعديلها إلى أكثر ثم إلى أقل (الأرقام تتبع الجديد)،
 *  وإلغاؤها بعد كل تعديل يعيد كل رقم بالفلس. */
function cycle(
  name: string,
  build: () => SimState,
  apply: (base: SimState) => { state: SimState; movementId: string },
  moreFils: number,
  lessFils: number,
) {
  describe(`العملية: ${name}`, () => {
    it('بعدها يتغير رقمها، وإلغاؤها يعيد كل صندوق ودين وربح بالفلس', () => {
      const base = build();
      const before = snap(base);
      const { state, movementId } = apply(base);
      const after = snap(state);
      expect(after).not.toEqual(before); // العملية حرّكت رقمها
      const cancelled = run(state, { type: 'movement/cancel', id: movementId });
      expect(snap(cancelled)).toEqual(before);
    });

    it('تعديلها إلى أكثر ثم إلى أقل: الأرقام تتبع، والإلغاء بعدها يعيد كل شيء', () => {
      const base = build();
      const before = snap(base);
      const { state, movementId } = apply(base);
      /* أكثر */
      const more = run(state, { type: 'movement/edit', id: movementId, values: { amount: moreFils } });
      const snapMore = snap(more);
      expect(snapMore).not.toEqual(before);
      const cancelledMore = run(more, { type: 'movement/cancel', id: movementId });
      expect(snap(cancelledMore)).toEqual(before);
      /* أقل */
      const less = run(state, { type: 'movement/edit', id: movementId, values: { amount: lessFils } });
      expect(snap(less)).not.toEqual(before);
      const cancelledLess = run(less, { type: 'movement/cancel', id: movementId });
      expect(snap(cancelledLess)).toEqual(before);
    });
  });
}

/** طلب طازج كامل البيانات سُلّم (لتسليمه ثانية أو مرتجعه أو تصحيح سعره). */
function freshScheduledOrder(base: SimState): { state: SimState; orderId: string } {
  const state = run(base, {
    type: 'order/save',
    input: { customer: 'أم ليث', content: 'مقلوبة — صينيتان', price: 100_000, dueDate: '2026-12-22', time: null, durationMinutes: null },
  });
  return { state, orderId: state.orders[state.orders.length - 1]!.id };
}

/** طلب طازج مُسلَّم وحُصّل جزؤه (30 من 100) — له خط متبقٍ 70. */
function freshDelivered(base: SimState): { state: SimState; orderId: string; debtId: string; deliverId: string } {
  const { state: saved, orderId } = freshScheduledOrder(base);
  const state = run(
    saved,
    { type: 'order/deliver', id: orderId },
    { type: 'movement/save', input: { type: 'in', op: 'collect', fund: 'cash', amount: 30_000, party: 'أم ليث', note: 'تحصيل', linkedOrderId: orderId } },
  );
  const debt = state.debts.find((d) => d.linkedOrderId === orderId && d.kind === 'saleRemainder')!;
  const deliverId = state.movements.find((m) => m.saved && m.linkedOrderId === orderId && m.op === 'deliver')!.id;
  return { state, orderId, debtId: debt.id, deliverId };
}

/* ── (1) بيع مباشر ─────────────────────────────────────────────── */
cycle(
  'بيع',
  S,
  (base) => {
    const state = run(base, {
      type: 'movement/save',
      input: { type: 'in', op: 'sale', fund: 'cash', amount: 50_000, party: 'رنا العبادي', note: 'بيع مباشر' },
    });
    return { state, movementId: state.movements[state.movements.length - 1]!.id };
  },
  80_000,
  20_000,
);

/* ── (2) تسليم — لا يُعدَّل (V01) وعكسه إبطال التسليم ───────────── */
describe('العملية: تسليم', () => {
  it('بعدها إيراد وخط متبقٍ، وإبطال التسليم يعيد كل صندوق ودين وربح بالفلس', () => {
    /* «قبلها» = الطلب قائم مجدولًا — العملية المختبرة هي التسليم،
     *  وإبطاله يعيد الطلب مجدولًا ولا يمحوه من الدفتر. */
    const { state: saved, orderId } = freshScheduledOrder(S());
    const before = snap(saved);
    const delivered = run(saved, { type: 'order/deliver', id: orderId });
    const after = snap(delivered);
    expect(after.funds.cash).toBe(before.funds.cash); // التسليم إيراد بلا صندوق (Q5)
    expect(after.profit).toBe(before.profit + 100_000);
    /* إبطال التسليم: الحركة العكسية خصم إيراد لا بيع جديد — كان
     *  الرجل العكسي يُحسب بيعاً فيصعد الربح بسعر التسليم كله بدل
     *  أن يعيده (كل دين وربح يعود إلى رقمه بالفلس). */
    const undone = run(delivered, { type: 'order/undoDelivery', id: orderId });
    expect(snap(undone)).toEqual(before);
  });
});

/* ── (3) تحصيل ─────────────────────────────────────────────────── */
cycle(
  'تحصيل',
  S,
  (base) => {
    const state = run(base, {
      type: 'form/collectPay',
      input: { direction: 'collect', party: 'سلمى الحوراني', prior: false, amount: 25_000, fund: 'cash', date: SIM_TODAY, note: 'تحصيل', lockedDebtId: 'د1' },
    });
    return { state, movementId: state.movements[state.movements.length - 1]!.id };
  },
  60_000,
  10_000,
);

/* ── (4) دفعة مقدمة ────────────────────────────────────────────── */
cycle(
  'دفعة مقدمة',
  S,
  (base) => {
    const state = run(base, {
      type: 'movement/save',
      input: { type: 'in', op: 'prepayment', fund: 'account', amount: 40_000, party: 'خالد الزعبي', note: 'دفعة مقدمة', linkedOrderId: '1195' },
    });
    return { state, movementId: state.movements[state.movements.length - 1]!.id };
  },
  70_000,
  15_000,
);

/* ── (5) سداد ──────────────────────────────────────────────────── */
cycle(
  'سداد',
  S,
  (base) => {
    const state = run(base, {
      type: 'form/collectPay',
      input: { direction: 'pay', party: 'معمل النور للشمع الخام والفتائل والعطور', prior: false, amount: 200_000, fund: 'account', date: SIM_TODAY, note: 'سداد', lockedDebtId: 'د3' },
    });
    return { state, movementId: state.movements[state.movements.length - 1]!.id };
  },
  400_000,
  50_000,
);

/* ── (6) مصروف ─────────────────────────────────────────────────── */
cycle(
  'مصروف',
  S,
  (base) => {
    const state = run(base, {
      type: 'form/expense',
      input: { amount: 15_000, category: 'gas', deliveryCost: 0, payKind: 'full', paidAmount: 15_000, source: 'cash', supplier: '', date: SIM_TODAY, note: 'غاز' },
    });
    return { state, movementId: state.movements[state.movements.length - 1]!.id };
  },
  30_000,
  5_000,
);

/* ── (7) مصروف بالدين ──────────────────────────────────────────── */
describe('العملية: مصروف بالدين', () => {
  it('آجل كامل (Q9): قيد فاتورة بلا صندوق وخط مورد — الإجمالي في المصاريف والربح، وإلغاؤها وتعديلها يعيدان كل رقم بالفلس', () => {
    const base = S();
    const before = snap(base);
    const state = run(base, {
      type: 'form/expense',
      input: { amount: 12_000, category: 'materials_packaging', deliveryCost: 0, payKind: 'credit', paidAmount: 0, source: 'cash', supplier: 'مؤسسة الغلاف', date: SIM_TODAY, note: 'فاتورة آجلة' },
    });
    const after = snap(state);
    expect(after.funds).toEqual(before.funds); // لا نقد يتحرك (Q9)
    /* الإجمالي في المصاريف مهما كانت طريقة الدفع (عقد النموذج و§8) —
     * كان الآجل بلا قيد فلا يدخل الربح إطلاقاً. */
    expect(after.profit).toBe(before.profit - 12_000);
    expect(after.debts.length).toBe(before.debts.length + 1);
    const line = state.debts[state.debts.length - 1]!;
    expect(line).toMatchObject({ kind: 'supplier', total: 12_000, paid: 0, remaining: 12_000, settled: false });
    const invoice = state.movements[state.movements.length - 1]!;
    expect(invoice.op).toBe('expense');
    expect(invoice.fund).toBeUndefined();
    /* إلغاء الفاتورة: المصروف يخرج من الربح وخط المورد يُبطَل — كل
     *  صندوق ودين وربح يعود إلى رقمه بالفلس. */
    const cancelled = run(state, { type: 'movement/cancel', id: invoice.id });
    expect(snap(cancelled)).toEqual(before);
    /* تعديلها إلى أكثر وإلى أقل: الربح وخط المورد يتبعان الإجمالي
     *  الجديد، والإلغاء بعد كل تعديل يعيد كل شيء. */
    const more = run(state, { type: 'movement/edit', id: invoice.id, values: { amount: 20_000 } });
    expect(snap(more).profit).toBe(before.profit - 20_000);
    expect(more.debts.find((d) => d.id === line.id)).toMatchObject({ total: 20_000, remaining: 20_000 });
    expect(snap(run(more, { type: 'movement/cancel', id: invoice.id }))).toEqual(before);
    const less = run(state, { type: 'movement/edit', id: invoice.id, values: { amount: 5_000 } });
    expect(snap(less).profit).toBe(before.profit - 5_000);
    expect(less.debts.find((d) => d.id === line.id)).toMatchObject({ total: 5_000, remaining: 5_000 });
    expect(snap(run(less, { type: 'movement/cancel', id: invoice.id }))).toEqual(before);
  });

  it('جزئي (Q7): حركة السداد تُلغى وتُعدَّل — النقدي يعود والخط يبقى بدينه الآجل', () => {
    const base = S();
    const state = run(base, {
      type: 'form/expense',
      input: { amount: 20_000, category: 'materials_packaging', deliveryCost: 0, payKind: 'partial', paidAmount: 8_000, source: 'cash', supplier: 'مؤسسة الغلاف', date: SIM_TODAY, note: 'فاتورة جزئية' },
    });
    const payMove = state.movements[state.movements.length - 1]!;
    expect(payMove.op).toBe('pay');
    const line = state.debts[state.debts.length - 1]!;
    expect(line.total).toBe(20_000);
    expect(line.paid).toBe(8_000);
    /* الإلغاء: النقدي يعود، والخط يبقى (آجله 12.000 ما زال له) — المدفوع
     * يصفر والمتبقي يفتح بكله: عكس أثر الحركة وحده بالفلس. */
    const cancelled = run(state, { type: 'movement/cancel', id: payMove.id });
    const lineAfter = cancelled.debts.find((d) => d.id === line.id)!;
    expect(lineAfter.paid).toBe(0);
    expect(lineAfter.remaining).toBe(20_000);
    expect(fundBalance(cancelled.movements, 'cash')).toBe(fundBalance(base.movements, 'cash'));
    /* التعديل: المدفوع يتبع المبلغ الجديد. */
    const edited = run(state, { type: 'movement/edit', id: payMove.id, values: { amount: 15_000 } });
    const lineEdited = edited.debts.find((d) => d.id === line.id)!;
    expect(lineEdited.paid).toBe(15_000);
    expect(lineEdited.remaining).toBe(5_000);
    const editedLess = run(state, { type: 'movement/edit', id: payMove.id, values: { amount: 3_000 } });
    const lineLess = editedLess.debts.find((d) => d.id === line.id)!;
    expect(lineLess.paid).toBe(3_000);
    expect(lineLess.remaining).toBe(17_000);
  });

  it('جزئي (Q7): فاتورة المورد (بلا صندوق) — إلغاؤها يُبطل الخط ويعيد الربح، ومدفوعها النقدي يبقى حيث هو', () => {
    const base = S();
    const before = snap(base);
    const state = run(base, {
      type: 'form/expense',
      input: { amount: 20_000, category: 'materials_packaging', deliveryCost: 0, payKind: 'partial', paidAmount: 8_000, source: 'cash', supplier: 'مؤسسة الغلاف', date: SIM_TODAY, note: 'فاتورة جزئية' },
    });
    const added = state.movements.slice(base.movements.length);
    const invoice = added.find((m) => m.op === 'expense' && m.fund === undefined)!;
    const payMove = added.find((m) => m.op === 'pay')!;
    expect(invoice.amount).toBe(20_000); // الإجمالي كله في المصاريف
    expect(snap(state).profit).toBe(before.profit - 20_000);
    /* إلغاء الفاتورة وحدها: المصروف يخرج من الربح وخط المورد يُبطَل
     *  (خارج كل قائمة)، والنقد المدفوع 8.000 يبقى — مال خرج من
     *  الصندوق فعلاً لحركته القائمة. */
    const cancelledInvoice = run(state, { type: 'movement/cancel', id: invoice.id });
    const ci = snap(cancelledInvoice);
    expect(ci.profit).toBe(before.profit);
    expect(ci.debts).toEqual(before.debts);
    expect(ci.funds.cash).toBe(before.funds.cash - 8_000);
    /* ثم إلغاء السداد معه: النقد يعود — كل صندوق ودين وربح بالفلس. */
    const cancelledBoth = run(cancelledInvoice, { type: 'movement/cancel', id: payMove.id });
    expect(snap(cancelledBoth)).toEqual(before);
    /* تعديل الفاتورة إلى أكثر وإلى أقل: خط المورد يتبع الإجمالي
     *  الجديد والمدفوع يبقى مجموع سداداته الفعّالة. */
    const more = run(state, { type: 'movement/edit', id: invoice.id, values: { amount: 25_000 } });
    expect(snap(more).profit).toBe(before.profit - 25_000);
    expect(more.debts.find((d) => d.id === state.debts[state.debts.length - 1]!.id)).toMatchObject({ total: 25_000, paid: 8_000, remaining: 17_000 });
    const less = run(state, { type: 'movement/edit', id: invoice.id, values: { amount: 10_000 } });
    expect(snap(less).profit).toBe(before.profit - 10_000);
    expect(less.debts.find((d) => d.id === state.debts[state.debts.length - 1]!.id)).toMatchObject({ total: 10_000, paid: 8_000, remaining: 2_000 });
  });
});

/* ── (8) سحب ───────────────────────────────────────────────────── */
cycle(
  'سحب',
  S,
  (base) => {
    const state = run(base, {
      type: 'form/ownerMoney',
      input: { direction: 'withdraw', amount: 25_000, fund: 'cash', kind: 'personal', name: '', date: SIM_TODAY, note: 'سحب شخصي' },
    });
    return { state, movementId: state.movements[state.movements.length - 1]!.id };
  },
  50_000,
  10_000,
);

/* ── (9) إيداع ─────────────────────────────────────────────────── */
cycle(
  'إيداع',
  S,
  (base) => {
    const state = run(base, {
      type: 'form/ownerMoney',
      input: { direction: 'deposit', amount: 30_000, fund: 'account', kind: 'personal', name: '', date: SIM_TODAY, note: 'إيداع من مالي' },
    });
    return { state, movementId: state.movements[state.movements.length - 1]!.id };
  },
  60_000,
  12_000,
);

/* ── (10) تحويل ────────────────────────────────────────────────── */
cycle(
  'تحويل',
  S,
  (base) => {
    const state = run(base, {
      type: 'form/transfer',
      input: { from: 'cash', to: 'account', amount: 25_000, date: SIM_TODAY, note: 'تحويل' },
    });
    return { state, movementId: state.movements[state.movements.length - 1]!.id };
  },
  45_000,
  8_000,
);

/* ── (11) مرتجع ────────────────────────────────────────────────── */
describe('العملية: مرتجع', () => {
  it('بعده: المتبقي يخفّ والرد من الصندوق، وإلغاء حركته يعيد كل شيء بالفلس', () => {
    const base = S();
    const { state: delivered, orderId } = freshDelivered(base);
    const before = snap(delivered);
    const returned = run(delivered, {
      type: 'order/return',
      id: orderId,
      amount: 40_000,
      refund: { mode: 'now', fund: 'cash' },
    });
    /* x = 40 من المتبقي 70 (كله من الخط)؛ y = 0. */
    const after = snap(returned);
    expect(after.profit).toBe(before.profit - 40_000);
    expect(after.funds.cash).toBe(before.funds.cash); // r كله من الخط فلا رد نقدي
    const retMove = returned.movements[returned.movements.length - 1]!;
    expect(retMove.op).toBe('return');
    const cancelled = run(returned, { type: 'movement/cancel', id: retMove.id });
    expect(snap(cancelled)).toEqual(before);
  });

  it('تعديل المرتجع إلى أكثر وإلى أقل: ما يخفّض الخط يتبع والإلغاء يعيد', () => {
    const base = S();
    const { state: delivered, orderId, debtId } = freshDelivered(base);
    const before = snap(delivered);
    const returned = run(delivered, {
      type: 'order/return',
      id: orderId,
      amount: 20_000,
      refund: { mode: 'now', fund: 'cash' },
    });
    const retMove = returned.movements[returned.movements.length - 1]!;
    /* أكثر: 50 (كله من الخط، المتبقي 70). الجولة الرابعة (المتبقي من
     *  العمليات): المرتجع يخفّض كلي الخط من السعر — الكلي 50 والمدفوع
     *  المقبوض الفعّال 30 والمتبقي 20 (الهوية: 100 = 30 + 20 + 50). */
    const more = run(returned, { type: 'movement/edit', id: retMove.id, values: { amount: 50_000 } });
    let line = more.debts.find((d) => d.id === debtId)!;
    expect(line.total).toBe(50_000);
    expect(line.paid).toBe(30_000);
    expect(line.remaining).toBe(20_000);
    const cancelledMore = run(more, { type: 'movement/cancel', id: retMove.id });
    expect(snap(cancelledMore)).toEqual(before);
    /* أقل: 10 — الكلي 90 والمدفوع 30 والمتبقي 60. */
    const less = run(returned, { type: 'movement/edit', id: retMove.id, values: { amount: 10_000 } });
    line = less.debts.find((d) => d.id === debtId)!;
    expect(line.paid).toBe(30_000);
    expect(line.remaining).toBe(60_000);
    const cancelledLess = run(less, { type: 'movement/cancel', id: retMove.id });
    expect(snap(cancelledLess)).toEqual(before);
  });
});

/* ── (12) شطب ──────────────────────────────────────────────────── */
describe('العملية: شطب', () => {
  it('بعده: الخط يسدَّد شطباً والربح يتأثر (متبقٍ على طلب)، وإلغاء حركته يعيد كل شيء', () => {
    const base = S();
    const { state: delivered, debtId } = freshDelivered(base);
    const before = snap(delivered);
    const written = run(delivered, { type: 'debt/writeoff', debtId, amount: 70_000 });
    const after = snap(written);
    /* الشطب على «متبقٍ على طلب» خصم إيراد (Q17). */
    expect(after.profit).toBe(before.profit - 70_000);
    const line = written.debts.find((d) => d.id === debtId)!;
    expect(line.settled).toBe(true);
    const woMove = written.movements[written.movements.length - 1]!;
    expect(woMove.op).toBe('writeoff');
    const cancelled = run(written, { type: 'movement/cancel', id: woMove.id });
    expect(snap(cancelled)).toEqual(before);
  });

  it('تعديله إلى أكثر وإلى أقل: الخط يتبع، والإلغاء يعيد', () => {
    const base = S();
    const { state: delivered, debtId } = freshDelivered(base);
    const before = snap(delivered);
    const written = run(delivered, { type: 'debt/writeoff', debtId, amount: 30_000 });
    const woMove = written.movements[written.movements.length - 1]!;
    const more = run(written, { type: 'movement/edit', id: woMove.id, values: { amount: 60_000 } });
    let line = more.debts.find((d) => d.id === debtId)!;
    /* الجولة الرابعة: المشطوب يخفّض كلي الخط من السعر — الكلي 40
     *  والمدفوع 30 والمتبقي 10 (الهوية: 100 = 30 + 10 + 60). */
    expect(line.total).toBe(40_000);
    expect(line.paid).toBe(30_000);
    expect(line.remaining).toBe(10_000);
    expect(snap(run(more, { type: 'movement/cancel', id: woMove.id }))).toEqual(before);
    const less = run(written, { type: 'movement/edit', id: woMove.id, values: { amount: 10_000 } });
    line = less.debts.find((d) => d.id === debtId)!;
    expect(line.paid).toBe(30_000);
    expect(line.remaining).toBe(60_000);
    expect(snap(run(less, { type: 'movement/cancel', id: woMove.id }))).toEqual(before);
  });
});

/* ── (13) تصحيح سعر ────────────────────────────────────────────── */
describe('العملية: تصحيح سعر', () => {
  it('بعده: الإيراد بالسعر الجديد والخط يعاد فتحه بالفرق، وإلغاء حركته يعيد كل شيء بالفلس', () => {
    const base = S();
    const { state: delivered, orderId, debtId } = freshDelivered(base);
    const before = snap(delivered);
    const fixed = run(delivered, { type: 'order/priceFix', id: orderId, price: 130_000 });
    const after = snap(fixed);
    /* الإيراد: 100 قديم أُلغي و130 جديداً — الربح +30. */
    expect(after.profit).toBe(before.profit + 30_000);
    let line = fixed.debts.find((d) => d.id === debtId)!;
    /* الجولة الرابعة: الكلي هو السعر نفسه (130) والمدفوع المقبوض
     *  الفعّال 30 فالمتبقي 100 (الهوية: 130 = 30 + 100). */
    expect(line.total).toBe(130_000);
    expect(line.paid).toBe(30_000);
    expect(line.remaining).toBe(100_000);
    /* إلغاء حركة التصحيح يعكس الزوج كاملاً: الإيراد القديم يعود والخط
     * يعود لكله القديم (البند 3: كل دين وربح يعود إلى رقمه). */
    const correctMove = fixed.movements[fixed.movements.length - 1]!;
    expect(correctMove.op).toBe('priceCorrection');
    const cancelled = run(fixed, { type: 'movement/cancel', id: correctMove.id });
    const undone = snap(cancelled);
    expect(undone.profit).toBe(before.profit);
    line = cancelled.debts.find((d) => d.id === debtId)!;
    /* السعر القديم عاد على الطلب نفسه (الجولة الرابعة): الكلي 100
     *  والمدفوع 30 والمتبقي 70. */
    expect(cancelled.orders.find((o) => o.id === orderId)!.price).toBe(100_000);
    expect(line.total).toBe(100_000);
    expect(line.remaining).toBe(70_000);
    expect(fundBalance(cancelled.movements, 'cash')).toBe(fundBalance(delivered.movements, 'cash'));
  });

  it('تعديله إلى أكثر وإلى أقل: الإيراد والخط يتبعان السعر الجديد', () => {
    const base = S();
    const { state: delivered, orderId, debtId } = freshDelivered(base);
    const before = snap(delivered);
    const fixed = run(delivered, { type: 'order/priceFix', id: orderId, price: 120_000 });
    const correctMove = fixed.movements[fixed.movements.length - 1]!;
    /* أكثر: 150. */
    const more = run(fixed, { type: 'movement/edit', id: correctMove.id, values: { amount: 150_000 } });
    let line = more.debts.find((d) => d.id === debtId)!;
    /* السعر الجديد يسري على الطلب (الجولة الرابعة): الكلي 150
     *  والمدفوع 30 والمتبقي 120. */
    expect(more.orders.find((o) => o.id === orderId)!.price).toBe(150_000);
    expect(line.total).toBe(150_000);
    expect(line.remaining).toBe(120_000);
    expect(snap(more).profit).toBe(before.profit + 50_000);
    /* أقل: 90. */
    const less = run(fixed, { type: 'movement/edit', id: correctMove.id, values: { amount: 90_000 } });
    line = less.debts.find((d) => d.id === debtId)!;
    expect(less.orders.find((o) => o.id === orderId)!.price).toBe(90_000);
    expect(line.total).toBe(90_000);
    expect(line.remaining).toBe(60_000);
    expect(snap(less).profit).toBe(before.profit - 10_000);
  });
});
