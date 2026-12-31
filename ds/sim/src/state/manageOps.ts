/**
 * manageOps.ts — منطق قيود مانج للعمليات الثلاث من الدفعة الأولى
 * (القرار 80ب): إلغاء طلب فيه دفعات (Q15)، والمرتجع بعد التسليم
 * (Q16)، والتحصيل الناقص/الشطب (Q17). المنطق والكلمات من
 * micro-final/manage/concept-final.md §13.4 (القاعدة الوحيدة) و
 * §13.5 (العمليات ← القيود)، وspec-final (OP-CANCEL-SALE و
 * OP-RETURN وOP-WRITE-OFF). الملف مستقل بلا أي ربط بالـreducer —
 * الربط في reducer.ts بأسطر قليلة (الوكيل الثالث يعدّل reducer أيضًا).
 *
 * الوحدة: فلس (fils) صحيح، والمبالغ موجبة والاتجاه في `type`.
 */
import type { DebtKind, FundId, Movement, MovementOp, MovementType } from '../data/types';

/** دلتا الصناديق (المفاتيح معرفات الصناديق الموجودة). */
export type FundDeltas = Partial<Record<string, number>>;

/** ما يفعله القيد بالصناديق والمستحقات والإيراد (للاختبار والعرض). */
export interface OpEffect {
  /** دلتا كل صندوق (موجبة أو سالبة). */
  fundDeltas: FundDeltas;
  /** دلتا الإيراد (REV في القيود). */
  revenueDelta: number;
  /** دلتا «لك» (AR) على الخط المستهدف. */
  receivableDelta?: number;
  /** دلتا PRE — دفعات الطلب المقدمة غير المستهلكة. */
  prepaidDelta?: number;
  /** دلتا الرصيد الافتتاحي (OPEN) — مستحق سابق فقط (Q17). */
  openingDelta?: number;
  /** دلتا السحب الشخصي (OWN_OUT) — سلفة فقط (Q17). */
  withdrawalDelta?: number;
  /** خط «عليك» جديد يولّده القيد (رد لعميل)، أو null. */
  newDebt: { kind: DebtKind; total: number; side: 'forYou' | 'againstYou' } | null;
  /** حركات القيد جاهزة للإلحاق بالسجل (بلا id — الملحق يعيّنها). */
  movements: Omit<Movement, 'id'>[];
}

export type RefundChoice =
  | { mode: 'now'; fund: FundId } // f.refund_now «رددته الآن» — من الصندوق
  | { mode: 'later' }; // f.refund_later «لاحقاً» — التزام رد لعميل

/** صناعة حركة واحدة (بلا id). */
function mv(
  op: MovementOp,
  type: MovementType,
  amount: number,
  date: string,
  party: string | null,
  note: string,
  extra: Partial<Omit<Movement, 'id' | 'op' | 'type' | 'amount' | 'date' | 'party' | 'note'>> = {},
): Omit<Movement, 'id'> {
  return {
    op,
    type,
    date,
    time: nowTimeSafe(),
    amount,
    party,
    note,
    saved: true,
    ...('fund' in extra ? { fund: extra.fund } : {}),
    ...('linkedOrderId' in extra ? { linkedOrderId: extra.linkedOrderId } : {}),
    ...('linkedDebtId' in extra ? { linkedDebtId: extra.linkedDebtId } : {}),
    ...('debtCredits' in extra ? { debtCredits: extra.debtCredits } : {}),
  } as Omit<Movement, 'id'>;
}

/** وقت الآن (24h) للسجل — خارج clock.ts ليبقى الملف مستقلًا. */
function nowTimeSafe(): string {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

/* ── Q15 — إلغاء طلب له دفعات (o, m محتفَظ به) ─────────────
 * concept §13.4: p = PRE[o]، و0 ≤ m ≤ p.
 * 1. PRE[o] −= m، REV += m بتاريخ الإلغاء (نوع: دفعات محتفَظ بها).
 * 2. الباقي r = p − m. [الآن] (k): BOX[k] −= r، PRE[o] −= r.
 *    [لاحقاً]: PRE[o] −= r وخط «عليك» نوع رد لعميل بقيمة r.
 * §13.5: إلغاء طلب دون دفعات ← لا قيد. الحالة «ملغى».
 */
export function cancelSaleEffect(input: {
  orderId: string;
  customer: string | null;
  prepaid: number;
  kept: number;
  refund: RefundChoice;
  date: string;
}): OpEffect {
  const p = Math.max(0, input.prepaid);
  const m = Math.min(Math.max(0, input.kept), p);
  const r = p - m;
  const fx: OpEffect = { fundDeltas: {}, revenueDelta: 0, prepaidDelta: 0, newDebt: null, movements: [] };
  if (p === 0) return fx; // بلا دفعات: لا قيد (13.5)
  fx.prepaidDelta = -m;
  if (input.refund.mode === 'now') fx.fundDeltas[input.refund.fund] = 0;
  if (m > 0) {
    fx.revenueDelta = m;
    fx.movements.push(
      mv('cancelSale', 'in', m, input.date, input.customer, 'دفعات محتفَظ بها', {
        linkedOrderId: input.orderId,
      }),
    );
  }
  if (r > 0) {
    fx.prepaidDelta = fx.prepaidDelta! - r;
    if (input.refund.mode === 'now') {
      fx.fundDeltas[input.refund.fund] = (fx.fundDeltas[input.refund.fund] ?? 0) - r;
      fx.movements.push(
        mv('cancelSale', 'out', r, input.date, input.customer, 'رد دفعة — تم الرد الآن', {
          fund: input.refund.fund,
          linkedOrderId: input.orderId,
        }),
      );
    } else {
      fx.newDebt = { kind: 'customerRefund', total: r, side: 'againstYou' };
    }
  }
  return fx;
}

/* ── Q16 — المرتجع بعد التسليم (o, r) ────────────────────────
 * concept §13.4: على طلب مُسلَّم، وr ≤ صافي إيراد الطلب.
 * 1. REV −= r بتاريخ المرتجع (نوع: مرتجع).
 * 2. x = min(r, AR المتبقي على الطلب): AR −= x.
 * 3. y = r − x. [الآن] (k): BOX[k] −= y. [لاحقاً]: خط «عليك»
 *    نوع رد لعميل بقيمة y.
 */
export function returnEffect(input: {
  orderId: string;
  customer: string | null;
  netRevenue: number;
  outstanding: number;
  amount: number;
  refund: RefundChoice;
  date: string;
  /** أمر المالك 29/12/2026 (الدَّين يُحسب): خط «متبقٍ على طلب» الذي
   *  خفّضه المرتجع (x) — يحمله القيد على الحركة (debtCredits) فيقرأه
   *  حساب الدين منها، وإلغاء المرتجع يعكسه. */
  debtId?: string;
}): OpEffect {
  const r = Math.min(Math.max(0, input.amount), Math.max(0, input.netRevenue));
  const x = Math.min(r, Math.max(0, input.outstanding));
  const y = r - x;
  const fx: OpEffect = {
    fundDeltas: {},
    revenueDelta: -r,
    receivableDelta: -x,
    newDebt: null,
    movements: [],
  };
  if (input.refund.mode === 'now') fx.fundDeltas[input.refund.fund] = 0;
  if (r === 0) return fx;
  fx.movements.push(
    mv('return', 'out', r, input.date, input.customer, 'مرتجع', {
      linkedOrderId: input.orderId,
      ...(input.debtId && x > 0 ? { debtCredits: { [input.debtId]: x } } : {}),
    }),
  );
  if (y > 0) {
    if (input.refund.mode === 'now') {
      fx.fundDeltas[input.refund.fund] = (fx.fundDeltas[input.refund.fund] ?? 0) - y;
      fx.movements.push(
        mv('return', 'out', y, input.date, input.customer, 'رد قيمة المرتجع — تم الرد الآن', {
          fund: input.refund.fund,
          linkedOrderId: input.orderId,
        }),
      );
    } else {
      fx.newDebt = { kind: 'customerRefund', total: y, side: 'againstYou' };
    }
  }
  return fx;
}

/* ── Q17 — لن يُحصَّل (d, a) ─────────────────────────────────
 * concept §13.4: a ≤ AR[d]. AR[d] −= a، ثم حسب نوع الخط:
 * - متبقٍ على طلب: REV −= a بتاريخ اليوم (نوع: خصم).
 * - مستحق سابق: OPEN −= a.
 * - سلفة: OWN_OUT += a (تُحتسب سحباً شخصياً).
 */
export function writeoffEffect(input: {
  debtId: string;
  party: string | null;
  amount: number;
  lineKind: 'saleRemainder' | 'priorReceivable' | 'loan';
  orderId?: string;
  date: string;
}): OpEffect {
  const a = Math.max(0, input.amount);
  const fx: OpEffect = {
    fundDeltas: {},
    revenueDelta: 0,
    receivableDelta: -a,
    newDebt: null,
    movements: [],
  };
  if (a === 0) return fx;
  if (input.lineKind === 'saleRemainder') fx.revenueDelta = -a;
  if (input.lineKind === 'priorReceivable') fx.openingDelta = -a;
  if (input.lineKind === 'loan') fx.withdrawalDelta = a;
  fx.movements.push(
    mv('writeoff', 'out', a, input.date, input.party, 'لن يُحصَّل — خصم', {
      linkedDebtId: input.debtId,
      ...(input.orderId ? { linkedOrderId: input.orderId } : {}),
    }),
  );
  return fx;
}

/** لقطة صناديق للاختبارات (المبالغ بالفلس). */
export interface FundSnapshot {
  funds: Record<string, number>;
}

/* ── Q5 — التسليم (o, P) ─────────────────────────────────────
 * concept §13.4: 1. REV += P بتاريخ التسليم الفعلي (حركة deliver).
 * 2. p = PRE[o]، وPRE[o] −= p (دفعات الطلب كلها تُستهلك).
 * 3. إذا P > p: خط «لك» نوع متبقٍ على طلب بقيمة P − p.
 * 4. إذا p > P: خط «عليك» نوع رد لعميل بقيمة p − P.
 */
export function deliverEffect(input: {
  orderId: string;
  customer: string | null;
  price: number;
  prepaid: number;
  date: string;
}): OpEffect {
  const P = Math.max(0, input.price);
  const p = Math.max(0, input.prepaid);
  const fx: OpEffect = {
    fundDeltas: {},
    revenueDelta: P,
    prepaidDelta: -p,
    newDebt: null,
    movements: [],
  };
  fx.movements.push(
    mv('deliver', 'in', P, input.date, input.customer, 'تسليم — إيراد', {
      linkedOrderId: input.orderId,
    }),
  );
  if (P > p) {
    fx.newDebt = { kind: 'saleRemainder', total: P - p, side: 'forYou' };
  }
  return fx;
}
