/**
 * saleRemainder.test.ts — الاختبار الدائم لعيب المال (أمر المالك —
 * الجولة الرابعة، البندان 1 و2): إلغاء القبض على طلب مسلَّم مدفوع
 * كاملاً بلا سطر دين (saleRemainder) كان يُخفي المبلغ: الحركة تُلغى
 * وحدها والطلب يبقى «مكتمل» ولا يظهر دين ولا يُقرأ المبلغ في أي
 * مكان. المطلوب: المتبقي على كل طلب مسلَّم = سعره ناقص المرتجع
 * ناقص المشطوب ناقص المقبوض الفعّال المرتبط به (التحصيل والدفعات
 * المقدمة، بعد رد أي مبلغ)، يُحسب من العمليات. إن صار أكبر من صفر:
 * يظهر دين على الزبون وتصير حالة الطلب «مُسلّم — بانتظار الدفع».
 * إن رجع إلى صفر: يكتمل الطلب ويختفي الدين. والطلب غير المسلَّم
 * تنقص دفعته المقدمة ولا ينشأ دين.
 *
 * الاختبار شامل لا مختار: يمر على كل حركة محفوظة في الحالة
 * الابتدائية، وعلى طلبات تُنشأ فيه بكل طريقة دفع (بلا دفع، ودفعة
 * جزئية، وتحصيل كامل، ودفعة مستقبلية، وبيع بلا اسم). لكل حركة:
 * إلغاء، ثم تراجع عن الإلغاء، ثم تعديل إلى أكثر وإلى أقل. القاعدة
 * بعد كل خطوة: لكل طلب مسلَّم، السعر = المقبوض + المتبقي +
 * المرتجع + المشطوب، بالفلس، والصناديق = مجموع حركاتها الفعّالة
 * (تتحرك بمقدار أثر الحركة نفسها لا أكثر)، والتراجع يعيد الحالة
 * الأولى كاملة.
 *
 * الحساب هنا مستقل عن التنفيذ (يُعاد كتابته في الاختبار نفسه) حتى
 * يكون فحصاً حقيقياً لا تكراراً للدالة المفحوصة.
 */
import { describe, expect, it } from 'vitest';
import { FUNDS } from '../data';
import type { Movement, Order } from '../data/types';
import { initialState } from './initial';
import { reducer } from './reducer';
import type { SimAction, SimState } from './types';

const S = () => initialState();

function run(state: SimState, ...actions: SimAction[]): SimState {
  return actions.reduce((s, a) => reducer(s, a), state);
}

/* ── الحساب المستقل للأرقام من العمليات (بالفلس) ──────────────────
 * المقبوض الفعّال: الدفعة المقدمة المسجلة على الطلب + حركات القبض
 * والدفعات المقدمة المرتبطة به، ناقص ما رُدّ للعميل نقداً (حركة
 * خروج من صندوق: قيمة مرتجع رُدّت أو رد دفعة). المرتجع: حركات
 * المرتجع الخارجة بلا صندوق (إيراد يُعكس — البضاعة عادت). المشطوب:
 * حركات «لن يُحصّل» الخارجة. المتبقي: السعر − المرتجع − المشطوب −
 * المقبوض، لا يقل عن صفر. */
interface Figures {
  price: number;
  collected: number;
  returned: number;
  writtenOff: number;
  remaining: number;
}

function figuresOf(o: Order, movements: readonly Movement[]): Figures | null {
  if (o.price === null) return null;
  let collected = o.prepaid ?? 0;
  let returned = 0;
  let writtenOff = 0;
  for (const m of movements) {
    if (!m.saved || m.linkedOrderId !== o.id) continue;
    if (m.type === 'in' && (m.op === 'prepayment' || m.op === 'collect')) collected += m.amount;
    else if (m.type === 'out' && m.op === 'return' && !m.fund) returned += m.amount;
    else if (m.type === 'out' && (m.op === 'return' || m.op === 'cancelSale') && m.fund) collected -= m.amount;
    else if (m.type === 'out' && m.op === 'writeoff') writtenOff += m.amount;
  }
  const remaining = Math.max(0, o.price - returned - writtenOff - collected);
  return { price: o.price, collected, returned, writtenOff, remaining };
}

/** الرصيد المستقل لكل صندوق: مجموع حركاته الفعّالة. */
function fundSum(movements: readonly Movement[], fund: string): number {
  return movements.reduce((sum, m) => {
    if (!m.saved) return sum;
    if (m.type === 'in' && m.fund === fund) return sum + m.amount;
    if (m.type === 'out' && m.fund === fund) return sum - m.amount;
    if (m.type === 'transfer') return sum + (m.from === fund ? -m.amount : 0) + (m.to === fund ? m.amount : 0);
    return sum;
  }, 0);
}

/** أثر الحركة على صندوق (موجب أو سالب، بالفلس). */
function effectOf(m: Movement, fund: string): number {
  if (m.type === 'in' && m.fund === fund) return m.amount;
  if (m.type === 'out' && m.fund === fund) return -m.amount;
  if (m.type === 'transfer') return (m.from === fund ? -m.amount : 0) + (m.to === fund ? m.amount : 0);
  return 0;
}

const DELIVERED = (o: Order) => o.status === 'deliveredUnpaid' || o.status === 'completed';

/**
 * القاعدة كلها بعد كل خطوة:
 * 1. لكل طلب مسلَّم: السعر = المقبوض + المتبقي + المرتجع + المشطوب
 *    بالفلس (المقبوض الفعّال لما فوق الإجمالي المخصوم).
 * 2. المتبقي المحسوب يُقرأ من الحالة نفسها: مبلغ أكبر من صفر =
 *    دين مفتوح من نوع متبقٍ على طلب بمبلغه وحالة الطلب «مُسلّم —
 *    بانتظار الدفع»؛ صفر = لا خط مفتوح وحالة الطلب «مكتمل».
 */
function expectInvariants(state: SimState, label: string): void {
  for (const o of state.orders.filter(DELIVERED)) {
    const fig = figuresOf(o, state.movements);
    if (!fig) continue; // بلا سعر لا متبقي محسوب
    // 1) الهوية بالفلس
    const effectiveCollected = Math.min(fig.collected, fig.price - fig.returned - fig.writtenOff);
    expect(
      effectiveCollected + fig.remaining + fig.returned + fig.writtenOff,
      `${label}: هوية الطلب ${o.id}`,
    ).toBe(fig.price);
    // 2) الحالة تمثل المتبقي المحسوب
    const openLine = state.debts.find(
      (d) => d.linkedOrderId === o.id && d.kind === 'saleRemainder' && d.voided !== true && !d.settled,
    );
    if (fig.remaining > 0) {
      expect(
        openLine,
        `${label}: طلب ${o.id} بقي عليه ${fig.remaining} فلس فلا بد من خط دين مفتوح`,
      ).toBeDefined();
      expect(openLine!.remaining, `${label}: مبلغ خط الطلب ${o.id}`).toBe(fig.remaining);
      expect(o.status, `${label}: حالة الطلب ${o.id} مع بقاء مبلغ`).toBe('deliveredUnpaid');
    } else {
      expect(
        openLine,
        `${label}: طلب ${o.id} مسدَّد كاملاً فلا خط مفتوح`,
      ).toBeUndefined();
      expect(o.status, `${label}: حالة الطلب ${o.id} مع السداد الكامل`).toBe('completed');
    }
  }
}

/** الصناديق بعد خطوة تحرك حركة: تساوي مجموع ما قبلها بأثر الحركة
 *  نفسها (الإلغاء يسقط أثرها، والتعديل يعكس القديم ويضيف الجديد) —
 *  لا تتحرك أكثر من الحركة. */
function expectFundsAfterStep(
  label: string,
  before: SimState,
  after: SimState,
  movementId: string,
  newAmount?: number,
): void {
  const m = before.movements.find((x) => x.id === movementId);
  if (!m) return;
  for (const f of FUNDS) {
    const expected =
      newAmount === undefined
        ? fundSum(before.movements, f.id) - effectOf(m, f.id) // إلغاء: أثرها يسقط
        : fundSum(before.movements, f.id) - effectOf(m, f.id) + effectOf({ ...m, amount: newAmount }, f.id); // تعديل
    expect(fundSum(after.movements, f.id), `${label}: رصيد ${f.id} يتحرك بأثر الحركة وحدها`).toBe(expected);
  }
}

/** لقطة المال كاملة (للتراجع يعيد الحالة الأولى): الصناديق، وخطوط
 *  الديون بأرقامها، وحالة كل طلب ومدفوعه ومتبقيه. */
function moneySnap(state: SimState): unknown {
  return {
    funds: Object.fromEntries(FUNDS.map((f) => [f.id, fundSum(state.movements, f.id)])),
    debts: [...state.debts]
      .sort((a, b) => a.id.localeCompare(b.id, 'ar'))
      .map((d) => [d.id, d.party, d.kind, d.total, d.paid, d.remaining, d.settled, d.voided === true] as const),
    orders: [...state.orders]
      .sort((a, b) => a.id.localeCompare(b.id, 'ar'))
      .map((o) => {
        const fig = figuresOf(o, state.movements);
        return [o.id, o.status, o.customer, fig?.collected ?? 0, fig?.remaining ?? 0] as const;
      }),
  };
}

/** الدورة الكاملة على حركة: إلغاء (القاعدة + الصناديق بأثرها)، ثم
 *  تراجع (الحالة الأولى كاملة)، ثم تعديل إلى أكثر وإلى أقل (القاعدة
 *  والصناديق بعد كل). */
function movementCycle(label: string, base: SimState, id: string, name?: string): void {
  it(`حركة ${label} (${id})`, () => {
    const before = moneySnap(base);
    const cancelled = run(base, { type: 'movement/cancel', id, ...(name ? { customerName: name } : {}) });
    expectInvariants(cancelled, `${label}: بعد الإلغاء`);
    expectFundsAfterStep(`${label}: الإلغاء`, base, cancelled, id);
    const undone = run(cancelled, { type: 'movement/undoCancel', id });
    expect(moneySnap(undone), `${label}: التراجع يعيد الحالة الأولى`).toEqual(before);
    const amount = base.movements.find((m) => m.id === id)!.amount;
    const up = amount + Math.max(25_000, Math.ceil(amount / 2));
    const down = Math.max(1000, Math.floor(amount / 2));
    const editedUp = run(base, { type: 'movement/edit', id, values: { amount: up }, ...(name ? { customerName: name } : {}) });
    expectInvariants(editedUp, `${label}: بعد التعديل إلى ${up}`);
    expectFundsAfterStep(`${label}: التعديل إلى أكثر`, base, editedUp, id, up);
    const editedDown = run(editedUp, {
      type: 'movement/edit',
      id,
      values: { amount: down },
      ...(name ? { customerName: name } : {}),
    });
    expectInvariants(editedDown, `${label}: بعد التعديل إلى ${down}`);
    expectFundsAfterStep(`${label}: التعديل إلى أقل`, editedUp, editedDown, id, down);
  });
}

describe('الاختبار الدائم: المتبقي على كل طلب مسلَّم يُحسب من العمليات', () => {
  it('الحالة الابتدائية نفسها تحقق القاعدة', () => {
    expectInvariants(S(), 'الابتدائية');
  });

  /* كل حركة محفوظة في الحالة الابتدائية — لا أمثلة مختارة. */
  for (const m of S().movements.filter((x) => x.saved)) {
    movementCycle('ابتدائية', S(), m.id);
  }

  it('إلغاء قبض طلب مدفوع كاملاً (ح1ب · طلب 1180 · رنا العبادي) يظهر الدين ويقلب الحالة، والتراجع يعيد كل شيء', () => {
    const base = S();
    const before = moneySnap(base);
    const cancelled = run(base, { type: 'movement/cancel', id: 'ح1ب' });
    expectInvariants(cancelled, 'ح1ب: بعد الإلغاء');
    // عين العيب نفسها: 450.000 دين على رنا العبادي وحالة «مُسلّم — بانتظار الدفع»
    const line = cancelled.debts.find((d) => d.linkedOrderId === '1180' && d.kind === 'saleRemainder' && !d.settled);
    expect(line?.remaining).toBe(450_000);
    expect(line?.party).toBe('رنا العبادي');
    expect(cancelled.orders.find((o) => o.id === '1180')?.status).toBe('deliveredUnpaid');
    const undone = run(cancelled, { type: 'movement/undoCancel', id: 'ح1ب' });
    expect(moneySnap(undone)).toEqual(before);
  });

  it('تعديل قبض طلب مدفوع كاملاً إلى أقل (ح15ب · طلب 1186) يظهر الدين بالفرق، وإلى أكثر لا يظهر شيئاً', () => {
    const base = S();
    const less = run(base, { type: 'movement/edit', id: 'ح15ب', values: { amount: 50_000 } });
    expectInvariants(less, 'ح15ب: أقل');
    const line = less.debts.find((d) => d.linkedOrderId === '1186' && d.kind === 'saleRemainder' && !d.settled);
    expect(line?.remaining).toBe(35_000);
    const more = run(base, { type: 'movement/edit', id: 'ح15ب', values: { amount: 100_000 } });
    expectInvariants(more, 'ح15ب: أكثر');
    expect(more.debts.find((d) => d.linkedOrderId === '1186' && d.kind === 'saleRemainder' && !d.settled)).toBeUndefined();
    expect(more.orders.find((o) => o.id === '1186')?.status).toBe('completed');
  });

  /* ── طلبات تُنشأ في الاختبار بكل طريقة دفع ────────────────── */
  type PayMethod = 'none' | 'part' | 'full' | 'future' | 'nameless';

  function createWithMethod(method: PayMethod): { state: SimState; orderId: string } {
    const base = S();
    const customer = method === 'nameless' ? '' : 'أم ليث';
    if (method === 'full' || method === 'nameless') {
      const delivered = run(base, {
        type: 'order/saveDelivered',
        input: {
          customer,
          content: 'مقلوبة — صينيتان',
          price: 100_000,
          dueDate: '2026-11-27',
          time: null,
          durationMinutes: null,
          lines: [],
        },
        collect: { fund: 'cash', amount: 100_000 },
      });
      const orderId = delivered.orders[delivered.orders.length - 1]!.id;
      return { state: delivered, orderId };
    }
    const dueDate = method === 'future' ? '2026-12-30' : '2026-11-27';
    const saved = run(base, {
      type: 'order/save',
      input: { customer, content: 'مقلوبة — صينيتان', price: 100_000, dueDate, time: null, durationMinutes: null },
    });
    const orderId = saved.orders[saved.orders.length - 1]!.id;
    if (method === 'none') return { state: run(saved, { type: 'order/deliver', id: orderId }), orderId };
    // part وfuture: دفعة مقدمة مرتبطة بالطلب ثم التسليم
    const amount = method === 'part' ? 40_000 : 25_000;
    const withPrepaid = run(saved, {
      type: 'movement/save',
      input: {
        type: 'in',
        op: 'prepayment',
        fund: 'cash',
        amount,
        party: customer || null,
        note: 'دفعة مقدمة',
        linkedOrderId: orderId,
      },
    });
    return { state: run(withPrepaid, { type: 'order/deliver', id: orderId }), orderId };
  }

  const METHODS: PayMethod[] = ['none', 'part', 'full', 'future', 'nameless'];

  for (const method of METHODS) {
    it(`طلب بطريقة دفع «${method}» يحقق القاعدة بعد إنشائه`, () => {
      const { state } = createWithMethod(method);
      expectInvariants(state, `إنشاء ${method}`);
    });
  }

  it('كل حركات طلب أُنشئ بكل طريقة دفع: الدورة الكاملة عليها', () => {
    for (const method of METHODS) {
      const { state } = createWithMethod(method);
      for (const m of state.movements.filter((x) => x.saved && x.linkedOrderId !== undefined)) {
        const before = moneySnap(state);
        const cancelled = run(state, { type: 'movement/cancel', id: m.id, customerName: 'أم ليث' });
        expectInvariants(cancelled, `${method}: إلغاء ${m.id}`);
        const undone = run(cancelled, { type: 'movement/undoCancel', id: m.id });
        expect(moneySnap(undone), `${method}: تراجع ${m.id}`).toEqual(before);
        const amount = state.movements.find((x) => x.id === m.id)!.amount;
        const editedUp = run(state, {
          type: 'movement/edit',
          id: m.id,
          values: { amount: amount + 10_000 },
          customerName: 'أم ليث',
        });
        expectInvariants(editedUp, `${method}: أكثر ${m.id}`);
        const editedDown = run(state, {
          type: 'movement/edit',
          id: m.id,
          values: { amount: Math.max(1000, Math.floor(amount / 2)) },
          customerName: 'أم ليث',
        });
        expectInvariants(editedDown, `${method}: أقل ${m.id}`);
      }
    }
  });

  it('إلغاء قبض على بيع بلا اسم مسلَّم مدفوع كاملاً: بلا اسم لا يتغير شيء، والاسم يظهر الدين باسمه', () => {
    const base = S();
    // طلب بلا اسم، مسلَّم، دفع كاملاً وقت التسليم
    const saved = run(base, {
      type: 'order/save',
      input: { customer: '', content: 'بلا اسم — صينية', price: 80_000, dueDate: '2026-11-27', time: null, durationMinutes: null },
    });
    const orderId = saved.orders[saved.orders.length - 1]!.id;
    const paid = run(saved, {
      type: 'movement/save',
      input: { type: 'in', op: 'prepayment', fund: 'cash', amount: 80_000, party: null, note: 'تحصيل فوري', linkedOrderId: orderId },
    });
    const delivered = run(paid, { type: 'order/deliver', id: orderId });
    expectInvariants(delivered, 'بلا اسم: بعد التسليم');
    const collectId = delivered.movements.find((m) => m.linkedOrderId === orderId && m.op === 'prepayment')!.id;
    // بلا اسم: لا يتغير شيء
    const blocked = run(delivered, { type: 'movement/cancel', id: collectId });
    expect(moneySnap(blocked)).toEqual(moneySnap(delivered));
    // مع الاسم: الدين يظهر باسمه وحالة الطلب تتبع
    const named = run(delivered, { type: 'movement/cancel', id: collectId, customerName: 'ليلى الخطيب' });
    expectInvariants(named, 'بلا اسم: مع الاسم');
    const line = named.debts.find((d) => d.linkedOrderId === orderId && d.kind === 'saleRemainder' && !d.settled);
    expect(line?.remaining).toBe(80_000);
    expect(line?.party).toBe('ليلى الخطيب');
    expect(named.orders.find((o) => o.id === orderId)?.status).toBe('deliveredUnpaid');
    // التراجع يعيد الحالة الأولى كاملة: الخط يُحذف والمبلغ يعود مقبوضاً
    const undoneState = run(named, { type: 'movement/undoCancel', id: collectId });
    expect(moneySnap(undoneState)).toEqual(moneySnap(delivered));
    expect(undoneState.debts.some((d) => d.linkedOrderId === orderId && d.kind === 'saleRemainder')).toBe(false);
    expect(undoneState.orders.find((o) => o.id === orderId)?.status).toBe('completed');
  });

  it('طلب غير مسلَّم: إلغاء دفعته المقدمة ينقصها ولا ينشأ ديناً', () => {
    const base = S();
    const saved = run(base, {
      type: 'order/save',
      input: { customer: 'أم ليث', content: 'طلب مجدول', price: 90_000, dueDate: '2026-12-22', time: null, durationMinutes: null },
    });
    const orderId = saved.orders[saved.orders.length - 1]!.id;
    const withPrepaid = run(saved, {
      type: 'movement/save',
      input: { type: 'in', op: 'prepayment', fund: 'cash', amount: 30_000, party: 'أم ليث', note: 'دفعة مقدمة', linkedOrderId: orderId },
    });
    const prepayId = withPrepaid.movements.find((m) => m.linkedOrderId === orderId && m.op === 'prepayment')!.id;
    const cancelled = run(withPrepaid, { type: 'movement/cancel', id: prepayId });
    expectInvariants(cancelled, 'غير مسلَّم: إلغاء الدفعة');
    // الدفعة نقصت (لا حركة فعّالة) ولا دين
    const stillLinked = cancelled.movements.find((m) => m.linkedOrderId === orderId && m.op === 'prepayment');
    expect(stillLinked?.saved).toBe(false);
    expect(cancelled.debts.some((d) => d.linkedOrderId === orderId && d.kind === 'saleRemainder' && !d.settled)).toBe(false);
    expect(cancelled.orders.find((o) => o.id === orderId)?.status).not.toBe('deliveredUnpaid');
  });
});
