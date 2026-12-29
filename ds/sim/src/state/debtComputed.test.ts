/**
 * debtComputed.test.ts — الدَّين يُحسب ولا يُحفظ (أمر المالك 29/12/2026):
 * المدفوع والمتبقي من كل دين يُحسبان من العمليات الفعّالة المرتبطة به.
 *
 * العيب المثبت كان: movement/cancel وmovement/edit وmovement/undo في
 * state/reducer.ts تغيّر الصندوق ولا تغيّر الدين. الآن الإلغاء يعكس
 * العملية كلها، والتعديل يعكس القديم ويسجل الجديد، والرفع يسقطها —
 * كل صندوق ودين وربح يعود إلى رقمه بالفلس.
 *
 * ومعه ترحيل البيانات المحفوظة بالشكل القديم (storage v5→v6): دين
 * تجريبي مدفوع جزء منه بلا عملية تُضاف عمليته ولا يتغير أي رقم ظاهر.
 */
import { afterEach, describe, expect, it } from 'vitest';
import { DEBTS, MOVEMENTS, FUNDS, computedDebts, fundBalance, totalBalance } from '../data';
import { SIM_TODAY } from '../data/types';
import { initialState } from './initial';
import { reducer } from './reducer';
import { loadState, saveState, DATA_VERSION } from './storage';
import type { SimAction, SimState } from './types';
import type { Debt, Movement } from '../data/types';

const S = () => initialState();

function run(state: SimState, ...actions: SimAction[]): SimState {
  return actions.reduce((s, a) => reducer(s, a), state);
}

/** رصيد صندوق بالفلس — كما يحسبه التطبيق. */
function bal(state: SimState, fund: 'cash' | 'account'): number {
  return fundBalance(state.movements, fund);
}

/** ربح فترة بالفلس — محرك لوحة المؤشرات نفسه (§8). */
function monthProfit(state: SimState, monthOf = SIM_TODAY): number {
  const [y, m] = monthOf.split('-');
  const from = `${y}-${m}-01`;
  const to = m === '12' ? `${Number(y) + 1}-01-01` : `${y}-${String(Number(m) + 1).padStart(2, '0')}-01`;
  const inRange = (d: string) => d >= from && d < to;
  let rev = 0;
  let exp = 0;
  for (const mv2 of state.movements) {
    if (!mv2.saved || !inRange(mv2.date)) continue;
    if (mv2.op === 'deliver' && mv2.type === 'in') rev += mv2.amount;
    if (mv2.op === 'sale' && mv2.type === 'in') rev += mv2.amount;
    if (mv2.op === 'cancelSale' && mv2.type === 'in') rev += mv2.amount;
    if (mv2.op === 'return' && mv2.type === 'out' && mv2.fund === undefined) rev -= mv2.amount;
    if ((mv2.op === 'expense' || mv2.op === 'saleDeliveryCost') && mv2.type === 'out') exp += mv2.amount;
  }
  return rev - exp;
}

const debt = (state: SimState, id: string): Debt => state.debts.find((d) => d.id === id)!;

/** طلب طازج كامل البيانات سُلّم وحُصّل جزؤه (الرحلة 3.12): 100 محصّل 30
 *  ← خط «متبقٍ على طلب» مفتوح paid 30. freshOrderId على الحالة للاختبار. */
function freshDeliveredOrder(base: SimState): SimState & { freshOrderId: string } {
  let s = run(base, {
    type: 'order/save',
    input: { customer: 'أم ليث', content: 'مقلوبة — صينيتان', price: 100_000, dueDate: '2026-12-22', time: null, durationMinutes: null },
  });
  const orderId = s.orders[s.orders.length - 1]!.id;
  s = run(
    s,
    { type: 'order/deliver', id: orderId },
    { type: 'movement/save', input: { type: 'in', op: 'collect', fund: 'cash', amount: 30_000, party: 'أم ليث', note: 'تحصيل', linkedOrderId: orderId } },
  );
  return { ...s, freshOrderId: orderId };
}

afterEach(() => {
  window.localStorage.clear();
});

describe('الدَّين يُحسب ولا يُحفظ — الحساب من العمليات الفعّالة', () => {
  it('البذرة تحسب كما خُزّنت بالضبط (كل خط بعملياته المرتبطة)', () => {
    const computed = computedDebts(DEBTS, MOVEMENTS);
    expect(computed).toEqual(DEBTS);
    /* د1: ح13 قبض 150.000 من 337.500؛ د4: ح10 قبض 30.000 مسدَّد. */
    expect(computed.find((d) => d.id === 'د1')).toMatchObject({ paid: 150_000, remaining: 187_500, settled: false });
    expect(computed.find((d) => d.id === 'د4')).toMatchObject({ paid: 30_000, remaining: 0, settled: true });
  });

  it('لا-عملية تعيد الحالة نفسها (هوية الكائن محفوظة)', () => {
    const s = S();
    /* ui/back بلا سلسلة رجوع: لا-عملية حقيقية تعيد الحالة كما هي. */
    const next = reducer(s, { type: 'ui/back' });
    expect(next).toBe(s);
  });

  it('الإلغاء يعكس العملية كلها: الصندوق والدين يعودان معاً بالفلس', () => {
    const before = S();
    const cashBefore = bal(before, 'cash');
    const saved = run(before, {
      type: 'form/collectPay',
      input: { direction: 'collect', party: 'سلمى الحوراني', prior: false, amount: 50_000, fund: 'cash', date: SIM_TODAY, note: 'تحصيل', lockedDebtId: 'د1' },
    });
    expect(debt(saved, 'د1').paid).toBe(200_000);
    expect(bal(saved, 'cash')).toBe(cashBefore + 50_000);
    const mv2 = saved.movements[saved.movements.length - 1]!;
    const cancelled = run(saved, { type: 'movement/cancel', id: mv2.id });
    /* العيب القديم كان هنا: الصندوق يعود والدين يبقى 200.000. */
    expect(bal(cancelled, 'cash')).toBe(cashBefore);
    expect(debt(cancelled, 'د1').paid).toBe(150_000);
    expect(debt(cancelled, 'د1').remaining).toBe(187_500);
    expect(debt(cancelled, 'د1').settled).toBe(false);
  });

  it('التراجع عن الإلغاء (undoCancel) يعيد الدين مع الحركة', () => {
    const before = S();
    const saved = run(before, {
      type: 'form/collectPay',
      input: { direction: 'collect', party: 'سلمى الحوراني', prior: false, amount: 50_000, fund: 'cash', date: SIM_TODAY, note: 'تحصيل', lockedDebtId: 'د1' },
    });
    const mv2 = saved.movements[saved.movements.length - 1]!;
    const undone = run(saved, { type: 'movement/cancel', id: mv2.id }, { type: 'movement/undoCancel', id: mv2.id });
    expect(debt(undone, 'د1').paid).toBe(200_000);
    expect(undone.movements.find((m) => m.id === mv2.id)?.saved).toBe(true);
  });

  it('التعديل يعكس القديم ويسجل الجديد: الديون تتبع المبلغ المحرر', () => {
    const saved = run(S(), {
      type: 'form/collectPay',
      input: { direction: 'collect', party: 'سلمى الحوراني', prior: false, amount: 50_000, fund: 'cash', date: SIM_TODAY, note: 'تحصيل', lockedDebtId: 'د1' },
    });
    const mv2 = saved.movements[saved.movements.length - 1]!;
    const less = run(saved, { type: 'movement/edit', id: mv2.id, values: { amount: 30_000 } });
    expect(debt(less, 'د1').paid).toBe(180_000);
    const more = run(saved, { type: 'movement/edit', id: mv2.id, values: { amount: 80_000 } });
    expect(debt(more, 'د1').paid).toBe(230_000);
  });

  it('تعديل حركة موزَّعة على خطين: التوزيع يُعاد بالأقدم أولاً بالمبلغ الجديد', () => {
    const base = S();
    const twoLines: SimState = {
      ...base,
      debts: [
        { ...debt(base, 'د1'), since: '2026-11-01' },
        { id: 'د90', kind: 'priorReceivable', since: '2026-10-01', party: 'سلمى الحوراني', side: 'forYou', total: 20_000, paid: 0, remaining: 20_000, dueDate: null, overdue: false, settled: false },
        ...base.debts.filter((d) => d.id !== 'د1'),
      ],
    };
    const saved = run(twoLines, {
      type: 'form/collectPay',
      input: { direction: 'collect', party: 'سلمى الحوراني', prior: false, amount: 30_000, fund: 'cash', date: SIM_TODAY, note: 'تحصيل' },
    });
    expect(debt(saved, 'د90').paid).toBe(20_000);
    expect(debt(saved, 'د1').paid).toBe(160_000);
    const mv2 = saved.movements[saved.movements.length - 1]!;
    /* التعديل إلى 15.000: كله للأقدم (د90) ولا شيء للخط الثاني. */
    const edited = run(saved, { type: 'movement/edit', id: mv2.id, values: { amount: 15_000 } });
    expect(debt(edited, 'د90').paid).toBe(15_000);
    expect(debt(edited, 'د1').paid).toBe(150_000);
  });

  it('الرفع (movement/undo) يسقط التسديد من الخط', () => {
    const saved = run(S(), {
      type: 'form/collectPay',
      input: { direction: 'collect', party: 'سلمى الحوراني', prior: false, amount: 50_000, fund: 'cash', date: SIM_TODAY, note: 'تحصيل', lockedDebtId: 'د1' },
    });
    const mv2 = saved.movements[saved.movements.length - 1]!;
    const undone = run(saved, { type: 'movement/undo', id: mv2.id });
    expect(debt(undone, 'د1').paid).toBe(150_000);
    expect(undone.movements.some((m) => m.id === mv2.id)).toBe(false);
  });

  it('قبض الطلب (movement/save بlinkedOrderId) يصل خط «متبقٍ على طلب» وإلغاؤه يعكسه', () => {
    const before = S();
    const saved = run(before, {
      type: 'movement/save',
      input: { type: 'in', fund: 'cash', amount: 25_000, party: 'سلمى الحوراني', note: 'قبض طلب 1172', op: 'collect', date: SIM_TODAY, linkedOrderId: '1172' },
    });
    expect(debt(saved, 'د1').paid).toBe(175_000);
    const mv2 = saved.movements[saved.movements.length - 1]!;
    const cancelled = run(saved, { type: 'movement/cancel', id: mv2.id });
    expect(debt(cancelled, 'د1').paid).toBe(150_000);
  });

  it('التوزيع على خطَّين بالاسم: حركة واحدة بخريطتهما، وإلغاؤها يعكس الاثنين', () => {
    /* خطان لنفس الاسم: د1 القائم وخط قديم ثانٍ أقدم منه. */
    const base = S();
    const twoLines: SimState = {
      ...base,
      debts: [
        { ...debt(base, 'د1'), since: '2026-11-01' },
        { id: 'د90', kind: 'priorReceivable', since: '2026-10-01', party: 'سلمى الحوراني', side: 'forYou', total: 20_000, paid: 0, remaining: 20_000, dueDate: null, overdue: false, settled: false, note: 'خط ثانٍ للامتحان' },
        ...base.debts.filter((d) => d.id !== 'د1'),
      ],
    };
    const saved = run(twoLines, {
      type: 'form/collectPay',
      input: { direction: 'collect', party: 'سلمى الحوراني', prior: false, amount: 30_000, fund: 'cash', date: SIM_TODAY, note: 'تحصيل' },
    });
    /* الأقدم أولاً: د90 كله (20.000) ثم د1 عشرة آلاف. */
    expect(debt(saved, 'د90').paid).toBe(20_000);
    expect(debt(saved, 'د90').settled).toBe(true);
    expect(debt(saved, 'د1').paid).toBe(160_000);
    /* الحركة الواحدة تحمل خريطة الخططين — وإلغاؤها يعكسهما معاً. */
    const mv2 = saved.movements[saved.movements.length - 1]!;
    expect(mv2.debtCredits).toEqual({ د90: 20_000, د1: 10_000 });
    const cancelled = run(saved, { type: 'movement/cancel', id: mv2.id });
    expect(debt(cancelled, 'د90').paid).toBe(0);
    expect(debt(cancelled, 'د90').settled).toBe(false);
    expect(debt(cancelled, 'د1').paid).toBe(150_000);
  });

  it('المرتجع يخفّض خط «متبقٍ على طلب» بجزئه، وإلغاء حركة المرتجع يعكسه', () => {
    /* طلب طازج مسلَّم: 100 محصّل 30 ← خط متبقٍ 70 (الرحلة 3.12). */
    const before = freshDeliveredOrder(S());
    const line = before.debts.find((d) => d.linkedOrderId === before.freshOrderId && d.kind === 'saleRemainder')!;
    expect(line.paid).toBe(30_000);
    const returned = run(before, {
      type: 'order/return',
      id: before.freshOrderId,
      amount: 40_000,
      refund: { mode: 'now', fund: 'cash' },
    });
    /* x = min(40.000, 70.000) = 40.000 كلها من المتبقي؛ y = 0. الجولة
     * الرابعة (المتبقي من العمليات): المرتجع يخفّض كلي الخط من السعر
     * نفسه لا يزيد مسدَّده — الكلي 60 والمدفوع 30 (المقبوض الفعّال)
     * والمتبقي 30، والهوية 100 = 30 + 30 + 40. */
    expect(debt(returned, line.id).total).toBe(60_000);
    expect(debt(returned, line.id).paid).toBe(30_000);
    expect(debt(returned, line.id).remaining).toBe(30_000);
    const retMove = returned.movements[returned.movements.length - 1]!;
    expect(retMove.op).toBe('return');
    expect(retMove.debtCredits).toEqual({ [line.id]: 40_000 });
    const cancelled = run(returned, { type: 'movement/cancel', id: retMove.id });
    expect(debt(cancelled, line.id).paid).toBe(30_000);
    expect(debt(cancelled, line.id).remaining).toBe(70_000);
  });

  it('الشطب يسدّد الخط بحركته، وإلغاء حركة الشطب يعكسه', () => {
    const written = run(S(), { type: 'debt/writeoff', debtId: 'د2', amount: 20_000 });
    expect(debt(written, 'د2').paid).toBe(20_000);
    expect(debt(written, 'د2').remaining).toBe(25_000);
    const woMove = written.movements[written.movements.length - 1]!;
    expect(woMove.op).toBe('writeoff');
    const cancelled = run(written, { type: 'movement/cancel', id: woMove.id });
    expect(debt(cancelled, 'د2').paid).toBe(0);
    expect(debt(cancelled, 'د2').remaining).toBe(45_000);
  });

  it('إبطال التسليم يغلق خط «متبقٍ على طلب» (voided) بلا دفع كامل', () => {
    const before = freshDeliveredOrder(S());
    const delivered = before;
    const lineBefore = delivered.debts.find((d) => d.linkedOrderId === delivered.freshOrderId && d.kind === 'saleRemainder')!;
    expect(lineBefore.settled).toBe(false);
    const undone = run(delivered, { type: 'order/undoDelivery', id: delivered.freshOrderId });
    const line = undone.debts.find((d) => d.id === lineBefore.id)!;
    expect(line.voided).toBe(true);
    expect(line.settled).toBe(true);
    expect(line.remaining).toBe(0);
    expect(undone.orders.find((o) => o.id === delivered.freshOrderId)?.status).toBe('scheduled');
  });

  it('زيادة القبض على متبقٍّ في طلب (Q18): المدفوع لا يتجاوز الكل والزيادة إيراد', () => {
    const overpaid = run(S(), {
      type: 'form/collectPay',
      input: { direction: 'collect', party: 'سلمى الحوراني', prior: false, amount: 400_000, fund: 'cash', date: SIM_TODAY, note: 'تحصيل بزيادة' },
    });
    expect(debt(overpaid, 'د1').paid).toBe(337_500);
    expect(debt(overpaid, 'د1').settled).toBe(true);
  });
});

describe('الدَّين يُحسب — ترحيل البيانات المحفوظة بالشكل القديم (v5→v6)', () => {
  /** لقطة v5 مصغَّرة: حركات البذرة عنصران فقط ودين تجريبي واحد. */
  function v5Snapshot(debts: Array<Record<string, unknown>>, movements: Array<Record<string, unknown>>): void {
    window.localStorage.setItem(
      'micro-sim:v5',
      JSON.stringify({ version: 5, state: { movements, debts, funds: [], orders: [] } }),
    );
  }

  it('دين تجريبي مدفوع جزء منه بلا عملية: تُضاف عمليته ولا يتغير أي رقم ظاهر', () => {
    const base = S();
    const trialDebt = {
      id: 'د99',
      kind: 'priorReceivable',
      since: '2026-10-05',
      party: 'زبون قديم',
      side: 'forYou',
      total: 100_000,
      paid: 40_000,
      paidByMovement: undefined,
      remaining: 60_000,
      dueDate: null,
      overdue: false,
      settled: false,
      note: 'دين قديم دُفع جزؤه قبل النظام',
    };
    const movements = base.movements.map((m) => ({ ...m })) as unknown as Array<Record<string, unknown>>;
    const fundsBefore = FUNDS.map((f) => fundBalance(base.movements, f.id));
    const profitBefore = monthProfit(base);
    v5Snapshot([trialDebt], movements);

    const loaded = loadState()!;
    expect(loaded).not.toBeNull();
    /* الدين بأرقامه نفسها: مدفوع 40.000 ومتبقٍ 60.000 مفتوح. */
    const d = loaded.debts.find((x) => x.id === 'د99')!;
    expect(d.paid).toBe(40_000);
    expect(d.remaining).toBe(60_000);
    expect(d.settled).toBe(false);
    /* عمليته أُضيفت: قبض «قبل استخدام النظام» بلا صندوق بتاريخ نشوء
     * الخط، مرتبطة بالدين — فيُحسب مدفوعه منها. */
    const fill = loaded.movements.find(
      (m) => m.linkedDebtId === 'د99' && m.op === 'priorReceivable',
    )!;
    expect(fill).toBeDefined();
    expect(fill.amount).toBe(40_000);
    expect(fill.fund).toBeUndefined();
    expect(fill.date).toBe('2026-10-05');
    expect(fill.saved).toBe(true);
    /* ولا رقم ظاهر تغيّر: الصناديق والربح كما كانا بالفلس. */
    for (let i = 0; i < FUNDS.length; i++) {
      expect(fundBalance(loaded.movements, FUNDS[i]!.id)).toBe(fundsBefore[i]);
    }
    expect(monthProfit(loaded)).toBe(profitBefore);
    expect(totalBalance(loaded.movements)).toBe(totalBalance(base.movements));
  });

  it('paidByMovement قائم بلا ربط: يُربط بحركته فلا تُضاف حركة جديدة', () => {
    const base = S();
    /* حركة قبض قائمة غير مرتبطة + دين مدفوعه يحمل معرّفها. */
    const orphan: Movement = {
      id: 'ح95',
      op: 'collect',
      date: '2026-10-06',
      time: '10:00',
      type: 'in',
      fund: 'cash',
      amount: 40_000,
      party: 'زبون قديم',
      note: 'تحصيل قديم',
      saved: true,
    };
    const trialDebt = {
      id: 'د98',
      kind: 'priorReceivable',
      since: '2026-10-05',
      party: 'زبون قديم',
      side: 'forYou',
      total: 100_000,
      paid: 40_000,
      paidByMovement: 'ح95',
      remaining: 60_000,
      dueDate: null,
      overdue: false,
      settled: false,
    };
    const movements = [...base.movements.map((m) => ({ ...m })), orphan as unknown as Record<string, unknown>];
    v5Snapshot([trialDebt], movements);
    const loaded = loadState()!;
    const d = loaded.debts.find((x) => x.id === 'د98')!;
    expect(d.paid).toBe(40_000);
    expect(d.remaining).toBe(60_000);
    /* رُبطت حركته القائمة ولم تُضف عملية جديدة للدين. */
    const linked = loaded.movements.find((m) => m.id === 'ح95')!;
    expect(linked.linkedDebtId).toBe('د98');
    expect(loaded.movements.filter((m) => m.linkedDebtId === 'د98').length).toBe(1);
  });

  it('مغلق قديم بلا عمليات تكفيه (إبطال إلغاء تسليم قديم): يبقى مغلقاً (voided)', () => {
    const base = S();
    const voidedDebt = {
      id: 'د97',
      kind: 'saleRemainder',
      since: '2026-11-10',
      party: 'زبون مرتجع تسليمه',
      side: 'forYou',
      total: 80_000,
      paid: 80_000,
      remaining: 0,
      dueDate: null,
      overdue: false,
      settled: true,
      linkedOrderId: '1199',
    };
    v5Snapshot([voidedDebt], base.movements.map((m) => ({ ...m })) as unknown as Array<Record<string, unknown>>);
    const loaded = loadState()!;
    const d = loaded.debts.find((x) => x.id === 'د97')!;
    expect(d.voided).toBe(true);
    expect(d.settled).toBe(true);
    expect(d.remaining).toBe(0);
  });

  it('حفظ اليوم يكتب v6 ويُقرأ كما هو (السلسلة لا تدور)', () => {
    const s = run(S(), {
      type: 'form/collectPay',
      input: { direction: 'collect', party: 'سلمى الحوراني', prior: false, amount: 10_000, fund: 'cash', date: SIM_TODAY, note: 'تحصيل' },
    });
    saveState(s);
    const loaded = loadState()!;
    expect(loaded.debts.find((d) => d.id === 'د1')!.paid).toBe(160_000);
  });

  it('v6→v7 (البند 8): تصنيف الموعد المحفوظ بالتسمية القديمة يُحوَّل ولا يضيع', () => {
    const sched = (id: string, category: string) => ({
      id, name: `موعد ${id}`, amount: 10_000, firstDueOn: '2026-12-01', repeat: 'none', category, stoppedOn: null, source: 'user',
    });
    window.localStorage.setItem(
      'micro-sim:v6',
      JSON.stringify({
        version: 6,
        state: { paymentSchedules: [sched('PS9', 'كهرباء وماء'), sched('PS10', 'رواتب'), sched('PS11', 'مشتريات'), sched('PS12', 'إيجار')] },
      }),
    );
    const loaded = loadState()!;
    const cat = (id: string) => loaded.paymentSchedules.find((p) => p.id === id)!.category;
    expect(cat('PS9')).toBe('كهرباء ومياه');
    expect(cat('PS10')).toBe('رواتب وأجور');
    expect(cat('PS11')).toBe('مواد وتغليف'); // «مشتريات» تأخذ النوع الأقرب
    expect(cat('PS12')).toBe('إيجار'); // الموجود كما هو
    expect(DATA_VERSION).toBe(7);
  });
});
