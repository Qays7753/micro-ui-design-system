/**
 * Trial data — the §5.2 model assembled, plus pure selectors over it.
 * The selectors are the single source of every computed number the screens
 * and the Ask answers show (SA4's test asserts they match the addendum).
 * MC2: الأرصدة = مجموع الحركات (لا ثوابت رصيد)، ومشتق «متأخر» (§4.1)،
 * وعمر المستحق بقواعد R-19، والمدفوع من الحركات المرتبطة.
 */
import { DEBTS, FUNDS, MOVEMENTS, ORDERS, OTHER_PARTIES, PROJECTS, REEF } from './workspace';
import { DELIVERIES, DRIVERS, QUOTE_EXPIRY_MINUTES } from './delivery';
import { LISTINGS, NOTIFICATIONS, REVIEW_QUEUE, DRIVERS_QUEUE, REPORTS_QUEUE } from './market';
import { PRODUCTS } from './products';
import { OWNER_CONTACT_PHONE } from './contact';
import type { Debt, DebtKind, FundId, Listing, Movement, MovementOp, Order, OrderStatus } from './types';
import { SIM_TODAY, WEEK_END, WEEK_START } from './types';

export { PROJECTS, FUNDS, MOVEMENTS, DEBTS, ORDERS, REEF, DELIVERIES, DRIVERS, QUOTE_EXPIRY_MINUTES, LISTINGS, REVIEW_QUEUE, DRIVERS_QUEUE, REPORTS_QUEUE, NOTIFICATIONS, OTHER_PARTIES, PRODUCTS, OWNER_CONTACT_PHONE };
// طبقة بيانات التوصيل 3.3 (bookings.ts) — بيانات محاكاة بلا شاشات؛
// الشاشات تنتظر ds-v0.7.0 (PLAN-DELIVERY 4ج) والمكوّنات (أ5–أ10) بعده.
export * from './bookings';
export { SIM_TODAY, WEEK_START, WEEK_END };
export type * from './types';
export type { Product, ProductComponent } from './products';
export { productUnitCost } from './products';

/** The movement's signed effect on a fund (fils). Transfers touch two funds.
 *  قرار المالك 24/12/2026 (حذف المحفظة): الترحيل قد يترك تحويلاً كان
 *  من المحفظة إلى الحساب فيصير من الحساب إلى نفسه — أثره صفر بالضبط
 *  (يخرج ويدخل)، فالطرفان يُجمعان لا يُرجع الأول وحده. */
export function movementEffectOnFund(m: Movement, fund: FundId): number {
  if (!m.saved) return 0;
  if (m.type === 'in' && m.fund === fund) return m.amount;
  if (m.type === 'out' && m.fund === fund) return -m.amount;
  if (m.type === 'transfer') {
    return (m.from === fund ? -m.amount : 0) + (m.to === fund ? m.amount : 0);
  }
  return 0;
}

/** All movements that touch a fund (saved only — drafts never count). */
export function movementsOfFund(movements: readonly Movement[], fund: FundId): Movement[] {
  return movements.filter((m) => m.saved && movementEffectOnFund(m, fund) !== 0);
}

/* ── الدَّين يُحسب ولا يُحفظ (أمر المالك 29/12/2026) ────────────────────
 * المدفوع والمتبقي من كل دين يُحسبان من العمليات الفعّالة المرتبطة به:
 * الحركة الفعّالة (saved — الإلغاء يجعلها false فتسقط) تسدّد خطها
 * المرتبط — بmap debtCredits إن وُجدت (قبض موزَّع على خطوط، أو مرتجع
 * خفّض المتبقي بجزئه x)، وإلا بخريطة الربط: linkedDebtId، أو متبقٍّ على
 * طلبها لقبض الطلب. الإلغاء يعكس العملية كلها، والتعديل يعكس القديم
 * ويسجل الجديد، والرفع (undo) يسقطها — كلها تسقط من المجموع وحدها. */

/** هل الحركة من عمليات التسديد (تسدّد خطاً ما). */
function isDebtCreditOp(m: Movement): boolean {
  return (
    (m.op === 'collect' && m.type === 'in') ||
    (m.op === 'pay' && m.type === 'out') ||
    m.op === 'writeoff' ||
    (m.op === 'return' && m.type === 'out') ||
    (m.op === 'priorReceivable' && m.type === 'in') ||
    (m.op === 'priorPayable' && m.type === 'out')
  );
}

/** ما تسدّده الحركة الفعّالة من كل دين: [{id, amount}] — الحركة غير
 *  الفعّالة (مسودة أو ملغاة) لا تسدّد شيئاً. */
export function debtCreditsOf(m: Movement, debts: readonly Debt[]): ReadonlyArray<{ id: string; amount: number }> {
  if (!m.saved || !isDebtCreditOp(m)) return [];
  if (m.debtCredits) return Object.entries(m.debtCredits).map(([id, amount]) => ({ id, amount }));
  if (m.linkedDebtId && debts.some((d) => d.id === m.linkedDebtId)) {
    return [{ id: m.linkedDebtId, amount: m.amount }];
  }
  if (m.linkedOrderId && m.op === 'collect') {
    // قبض الطلب يصل خط «متبقٍ على طلب» (Q6) — المفتوح أولاً.
    const line =
      debts.find((d) => d.linkedOrderId === m.linkedOrderId && d.kind === 'saleRemainder' && !d.settled) ??
      debts.find((d) => d.linkedOrderId === m.linkedOrderId && d.kind === 'saleRemainder');
    if (line) return [{ id: line.id, amount: m.amount }];
  }
  return [];
}

/** الدين بحسابه من العمليات: المدفوع مجموع تسديدات خطه الفعّالة،
 *  والمبطَل (voided) مغلق بمجموع صفر. هذا هو المصدر — الحقول المخزنة
 *  تُمسك محسوبة بهذه الدالة بعد كل فعل (reducer يلف بها). */
export function computedDebts(debts: readonly Debt[], movements: readonly Movement[]): Debt[] {
  const credits = new Map<string, number>();
  for (const m of movements) {
    for (const c of debtCreditsOf(m, debts)) credits.set(c.id, (credits.get(c.id) ?? 0) + c.amount);
  }
  let changed = false;
  const out = debts.map((d) => {
    const paid = Math.min(d.total, credits.get(d.id) ?? 0);
    const remaining = d.voided === true ? 0 : Math.max(0, d.total - paid);
    const settled = d.voided === true || remaining === 0;
    if (d.paid === paid && d.remaining === remaining && d.settled === settled) return d;
    changed = true;
    return { ...d, paid, remaining, settled };
  });
  /* الهوية محفوظة حين لا يتغير شيء: الأفعال العابرة (ui/…) تعيد الحالة
   * نفسها لا نسخة جديدة (لا-عملية = نفس الكائن). */
  return changed ? out : (debts as Debt[]);
}

/** إعادة توزيع تسديد حركة موزَّعة على خطوط (debtCredits) على مبلغها
 *  الجديد — الأقدم أولاً (ترتيب الخريطة ترتيب التوزيع الأصلي) وبسعة
 *  كل خط قبل هذه الحركة (الكلي − ما سدّده غيرها). التعديل في
 *  reducer والسؤال عن الاسم في namelessReopenedBy يستعملانها. */
export function redistributeDebtCredits(
  m: Movement,
  newAmount: number,
  debts: readonly Debt[],
): Record<string, number> {
  let left = newAmount;
  const credits: Record<string, number> = {};
  for (const [lineId, oldTake] of Object.entries(m.debtCredits ?? {})) {
    if (left <= 0) break;
    const line = debts.find((d) => d.id === lineId);
    if (!line) continue;
    const capacity = Math.max(0, line.total - (line.paid - oldTake));
    const take = Math.min(left, capacity);
    if (take > 0) {
      credits[lineId] = take;
      left -= take;
    }
  }
  return credits;
}

/** أمر المالك 29/12/2026 (البند 9): عمليات التحصيل والسداد الفعّالة
 *  المسجَّلة على خط دين سابق — تصحيحه (debt/fixPrior) يُرفض بها
 *  (تُعرض العمليات المانعة في صفحة الدين). */
export function priorDebtBlockers(movements: readonly Movement[], debtId: string): Movement[] {
  return movements.filter((m) => {
    if (!m.saved || m.cancelled) return false;
    if (m.op !== 'collect' && m.op !== 'pay') return false;
    if (m.linkedDebtId === debtId) return true;
    const credits = m.debtCredits as Record<string, number> | undefined;
    return credits !== undefined && credits[debtId] !== undefined;
  });
}

/** أمر المالك 29/12/2026 (البند 4 — الدين لازم له اسم): الخطوط التي
 *  يعيد فتحها عكس هذه الحركة وبلا اسم لها — إلغاؤها أو تعديلها إلى
 *  أقل يسقط تسديداتها من خطوطها فيعود المبلغ ديناً، وكل دين يعود
 *  بلا اسم مرفوض: يُطلب الاسم قبل التنفيذ (customerName مع الفعل)
 *  وبلا اسم لا يتغير شيء. تُحسب بالمحاكاة نفسها (computedDebts ثم
 *  syncSaleDebts على الحركة معطَّلة أو بمبلغها الجديد — الجولة
 *  الرابعة: المتبقي على الطلب المسلَّم محسوب من العمليات فإلغاء قبض
 *  طلب مدفوع كاملاً يفتح خطاً جديداً بلا سطر قائم) فلا فرق بين
 *  السؤال والتنفيذ. */
export function namelessReopenedBy(
  orders: readonly Order[],
  debts: readonly Debt[],
  movements: readonly Movement[],
  id: string,
  newAmount?: number,
): Debt[] {
  const m = movements.find((x) => x.id === id);
  if (!m || !m.saved || m.cancelled) return [];
  const before = syncSaleDebts(orders, computedDebts(debts, movements), movements).debts;
  const modified = movements.map((x) => {
    if (x.id !== id) return x;
    if (newAmount === undefined) return { ...x, saved: false };
    return {
      ...x,
      amount: newAmount,
      ...(m.debtCredits ? { debtCredits: redistributeDebtCredits(m, newAmount, before) } : {}),
    };
  });
  const after = syncSaleDebts(orders, computedDebts(before, modified), modified).debts;
  const reopened: Debt[] = [];
  for (const a of after) {
    if (a.voided === true || a.party.trim()) continue;
    const b = before.find((d) => d.id === a.id);
    // خط جديد ظهر (b === undefined) أو خط قائم زاد متبقيه: مبلغ عاد ديناً
    if (b === undefined || a.remaining > b.remaining) reopened.push(a);
  }
  return reopened;
}

/** The fund's balance = the exact sum of its movements (§5.2.2's rule). */
export function fundBalance(movements: readonly Movement[], fund: FundId): number {
  return movements.reduce((sum, m) => sum + movementEffectOnFund(m, fund), 0);
}

/** The total across the two boxes (أ4): نقد 271.250 د + حساب 324.250 د. */
export function totalBalance(movements: readonly Movement[]): number {
  return FUNDS.reduce((sum, f) => sum + fundBalance(movements, f.id), 0);
}

/**
 * C-02/C-03 — «آخر صندوق استُخدم» (الكونسبت §6): الافتراضي لاختيار
 * الصندوق ومصدر الدفع في النماذج. أحدث حركة محفوظة تمسّ صندوقًا: للوارد/
 * الصادر صندوقها نفسه، وللتحويل صندوق الوجهة (إليه استقر المال آخر مرة).
 * المسودات لا تُحتسب، ولا حركات أصلًا ← «نقد».
 */
export function lastUsedFund(movements: readonly Movement[]): FundId {
  for (let i = movements.length - 1; i >= 0; i--) {
    const m = movements[i]!;
    if (!m.saved) continue;
    if (m.fund) return m.fund;
    if (m.to) return m.to; // تحويل: الصندوق الذي انتهى إليه المبلغ
  }
  return 'cash';
}

/**
 * §4.1 — حالة الطلب المعروضة من الخمس: «متأخر» لا يُخزّن أبدًا — هو مجدول
 * تاريخه المخطط مضى (بمعزل اليوم المثبت للمحاكاة).
 */
export function orderStatusOf(o: Pick<Order, 'status' | 'dueDate'>, today: string = SIM_TODAY): OrderStatus {
  if (o.status === 'scheduled' && o.dueDate && o.dueDate < today) return 'overdue';
  return o.status;
}

/** أ9 — المدفوع على الطلب = الدفعة المقدمة + مجموع حركاته المرتبطة المحفوظة. */
export function orderPaid(o: Pick<Order, 'id' | 'prepaid'>, movements: readonly Movement[]): number {
  // conf90 ج1-2 — المدفوع هو القبض وحده (concept §13.4): الدفعات
  // المقدمة والتحصيلات، ناقص ما رُدّ للعميل منها نقداً (قيمة مرتجع
  // رُدّت أو رد دفعة — حركة خروج من صندوق). حركة «تسليم» إيراد لا
  // قبض (Q5) فلا تُعدّ مدفوعًا، والمرتجع بلا صندوق (البضاعة عادت)
  // يخفّض ما على الزبون من السعر لا ما دفعه فعلاً (أمر المالك —
  // الجولة الرابعة: هو حساب orderSaleFigures نفسه).
  const PAID_OPS = new Set(['prepayment', 'collect']);
  const linked = movements
    .filter((m) => m.saved && m.linkedOrderId === o.id)
    .reduce(
      (sum, m) =>
        sum +
        (m.type === 'in' && PAID_OPS.has(m.op)
          ? m.amount
          : m.type === 'out' && (m.op === 'return' || m.op === 'cancelSale') && m.fund
            ? -m.amount
            : 0),
      0,
    );
  return Math.max(0, (o.prepaid ?? 0) + linked);
}

/* ── أمر المالك (الجولة الرابعة — عيب المال): المتبقي على كل طلب
 *  مسلَّم يُحسب من العمليات لا من سطر محفوظ ────────────────────────
 *  إلغاء القبض على طلب مسلَّم مدفوع كاملاً بلا سطر دين (saleRemainder)
 *  كان يُخفي المبلغ: الحركة تُلغى وحدها والطلب يبقى «مكتمل». الآن:
 *  المتبقي = السعر − المرتجع − المشطوب − المقبوض الفعّال المرتبط به
 *  (التحصيل والدفعات المقدمة، بعد رد أي مبلغ). إن صار أكبر من صفر:
 *  يظهر دين على الزبون (خط مفتوح) وتصير حالة الطلب «مُسلّم — بانتظار
 *  الدفع»، والاسم لازم (البند 4 — حرز المنع في الreducer). إن رجع إلى
 *  صفر: يكتمل الطلب ويختفي الدين. والطلب غير المسلَّم تنقص دفعته
 *  المقدمة ولا ينشأ دين. الحركات المحسوبة: المرتبطة بالطلب أو
 *  المسدَّدة لخطه (تحصيل بالاسم وزّعته الحركة على خطوط الاسم). */

/** أرقام الطلب المسلَّم من العمليات (بالفلس) — الحساب الواحد الذي
 *  تُقرأ منه كل الأماكن (صفحة الطلب و«مين عليه لك» ومربع «لك»
 *  و«يحتاجك» والتقارير عبر الخط المتزامن وحالة الطلب). */
export interface SaleFigures {
  /** السعر. */
  price: number;
  /** المقبوض الفعّال: الدفعة المقدمة + القبض والدفعات المرتبطة،
   *  ناقص ما رُدّ للعميل نقداً. */
  collected: number;
  /** المرتجع: حركات المرتجع الخارجة بلا صندوق (البضاعة عادت). */
  returned: number;
  /** المشطوب: حركات «لن يُحصّل» الخارجة. */
  writtenOff: number;
  /** المتبقي = السعر − المرتجع − المشطوب − المقبوض (لا يقل عن صفر). */
  remaining: number;
}

export function orderSaleFigures(
  o: Pick<Order, 'id' | 'prepaid' | 'price'>,
  movements: readonly Movement[],
  debtId?: string,
): SaleFigures | null {
  if (o.price === null) return null; // بلا سعر لا متبقي محسوب
  let collected = o.prepaid ?? 0;
  let returned = 0;
  let writtenOff = 0;
  for (const m of movements) {
    if (!m.saved) continue;
    /* ما تحسبه الحركة على الطلب: كامل مبلغها إن كانت مرتبطة به (أو
     * مقفولة على خطه)، ونصيب خطه وحده إن كانت تحصيلاً موزَّعاً بالاسم
     * على خطوط متعددة (debtCredits) — فلا يدخل على الطلب ما سُدِّد
     * لخط غيره. */
    let amount: number;
    if (m.linkedOrderId === o.id || (debtId !== undefined && m.linkedDebtId === debtId)) amount = m.amount;
    else if (debtId !== undefined && m.debtCredits !== undefined && m.debtCredits[debtId] !== undefined)
      amount = m.debtCredits[debtId];
    else continue;
    if (m.type === 'in' && (m.op === 'prepayment' || m.op === 'collect')) collected += amount;
    else if (m.type === 'out' && m.op === 'return' && !m.fund) returned += amount;
    else if (m.type === 'out' && (m.op === 'return' || m.op === 'cancelSale') && m.fund) collected -= amount;
    else if (m.type === 'out' && m.op === 'writeoff') writtenOff += amount;
  }
  const remaining = Math.max(0, o.price - returned - writtenOff - collected);
  return { price: o.price, collected, returned, writtenOff, remaining };
}

/** معرّف الخط التالي: دN فوق أعلى رقم قائم (توليد الخطوط المتزامنة
 *  والخطوط الجديدة على القاعدة نفسها). */
export function nextDebtId(debts: readonly Debt[]): string {
  const max = debts.reduce((m, x) => {
    if (!x.id.startsWith('د')) return m;
    const n = Number.parseInt(x.id.slice(1), 10);
    return Number.isFinite(n) && n > m ? n : m;
  }, 0);
  return `د${max + 1}`;
}

/** مزامنة خطوط «متبقٍ على طلب» وحالة كل طلب مسلَّم مع حسابه من
 *  العمليات — تُلف بها reducer بعد كل فعل (بعد computedDebts). هوية
 *  الحالة محفوظة حين لا يتغير شيء (الأفعال العابرة لا تنسخ). */
export function syncSaleDebts(
  orders: readonly Order[],
  debts: readonly Debt[],
  movements: readonly Movement[],
): { debts: Debt[]; orders: Order[] } {
  let nextDebts = debts as Debt[];
  let debtsChanged = false;
  let nextOrders = orders as Order[];
  let ordersChanged = false;
  for (const o of orders) {
    if (o.status !== 'deliveredUnpaid' && o.status !== 'completed') continue; // غير المسلَّم بلا دين
    if (o.price === null) continue; // بلا سعر لا متبقي محسوب
    const line = nextDebts.find((d) => d.linkedOrderId === o.id && d.kind === 'saleRemainder' && d.voided !== true);
    const fig = orderSaleFigures(o, movements, line?.id)!;
    if (fig.remaining > 0) {
      const total = Math.max(0, fig.price - fig.returned - fig.writtenOff);
      const paid = Math.min(fig.collected, total);
      if (line) {
        if (line.total !== total || line.paid !== paid || line.remaining !== fig.remaining || line.settled) {
          nextDebts = nextDebts.map((d) =>
            d.id === line.id ? { ...d, total, paid, remaining: fig.remaining, settled: false } : d,
          );
          debtsChanged = true;
        }
      } else {
        // الخط المتزامن: يظهر حين يبقى مبلغ بلا خط، ويُحذف حين يرجع
        // المتبقي إلى صفر — فيعيد التراجع الحالة الأولى كاملة.
        const since =
          movements.find((m) => m.saved && m.linkedOrderId === o.id)?.date ?? o.dueDate ?? SIM_TODAY;
        nextDebts = [
          ...nextDebts,
          {
            id: nextDebtId(nextDebts),
            party: o.customer?.trim() ?? '',
            kind: 'saleRemainder',
            since,
            side: 'forYou',
            total,
            paid,
            remaining: fig.remaining,
            dueDate: null,
            overdue: false,
            settled: false,
            synced: true,
            linkedOrderId: o.id,
          },
        ];
        debtsChanged = true;
      }
      if (o.status !== 'deliveredUnpaid') {
        nextOrders = nextOrders.map((x) => (x.id === o.id ? { ...x, status: 'deliveredUnpaid' as const } : x));
        ordersChanged = true;
      }
    } else {
      // المتبقي صفر: الطلب يكتمل والدين يختفي — الخط المتزامن يُحذف،
      // والخط القائم يبقى مسدَّداً بأرقامه المشتقة من العمليات.
      if (line) {
        if (line.synced === true) {
          nextDebts = nextDebts.filter((d) => d.id !== line.id);
          debtsChanged = true;
        } else {
          const total = Math.max(0, fig.price - fig.returned - fig.writtenOff);
          const paid = Math.min(fig.collected, total);
          if (line.total !== total || line.paid !== paid || line.remaining !== 0 || !line.settled) {
            nextDebts = nextDebts.map((d) =>
              d.id === line.id ? { ...d, total, paid, remaining: 0, settled: true } : d,
            );
            debtsChanged = true;
          }
        }
      }
      if (o.status !== 'completed') {
        nextOrders = nextOrders.map((x) => (x.id === o.id ? { ...x, status: 'completed' as const } : x));
        ordersChanged = true;
      }
    }
  }
  return {
    debts: debtsChanged ? nextDebts : (debts as Debt[]),
    orders: ordersChanged ? nextOrders : (orders as Order[]),
  };
}

/** أ9 — الربح المتوقع حسب تكلفة منتجاتك (لا يدخل صافي الربح). */
export function orderExpectedProfit(o: Pick<Order, 'price' | 'cost'>): number | null {
  return o.price !== null && o.cost != null ? o.price - o.cost : null;
}

/** ورد نوع الرصيد حرفيًا (§4.2) — في بطاقة المستحق/الالتزام وفي فلاترها. */
export const DEBT_KIND_WORDS: Record<DebtKind, string> = {
  saleRemainder: 'متبقٍ على طلب',
  priorReceivable: 'مستحق سابق',
  loan: 'سلفة لشخص',
  supplier: 'مورد',
  priorPayable: 'التزام سابق',
  borrowed: 'مبلغ مستدان من شخص',
  customerRefund: 'مبلغ يُرد لزبون',
};

/** ورد نوع العملية حرفيًا (§3) — أول ورد في صف الحركة. */
export const MOVEMENT_OP_WORDS: Record<MovementOp, string> = {
  opening: 'الرصيد الافتتاحي',
  priorReceivable: 'مستحق سابق',
  priorPayable: 'التزام سابق',
  sale: 'بيع أو طلب',
  prepayment: 'دفعة مقدمة',
  deliver: 'تسليم',
  cancelSale: 'إلغاء طلب',
  return: 'مرتجع',
  priceCorrection: 'تصحيح السعر',
  undoDelivery: 'إلغاء التسليم',
  collect: 'تحصيل',
  writeoff: 'لن يُحصّل',
  pay: 'سداد',
  expense: 'مصروف أو شراء',
  saleDeliveryCost: 'توصيل طلب',
  deposit: 'إيداع',
  withdraw: 'سحب',
  transfer: 'تحويل',
  reconcile: 'مطابقة الرصيد',
};

/**
 * ب7/R-19 — عمر المستحق بقواعد مانج حرفيًا: اليوم، منذ يوم، منذ يومين،
 * منذ N أيام (3–10)، منذ N يوماً (11–13)، أسابيع 2+ من اليوم 14 (أسبوعين
 * ثم N أسابيع)، وأشهر 1+ من اليوم 56 (شهر، شهرين، N أشهر، N شهراً).
 */
export function debtAgeWord(since: string, today: string = SIM_TODAY): string {
  const days = Math.max(
    0,
    Math.round((Date.parse(`${today}T00:00:00Z`) - Date.parse(`${since}T00:00:00Z`)) / 86_400_000),
  );
  if (days === 0) return 'اليوم';
  if (days === 1) return 'منذ يوم';
  if (days === 2) return 'منذ يومين';
  if (days <= 10) return `منذ ${days} أيام`;
  if (days <= 13) return `منذ ${days} يوماً`;
  if (days <= 55) {
    const weeks = Math.floor(days / 7);
    return weeks === 2 ? 'منذ أسبوعين' : `منذ ${weeks} أسابيع`;
  }
  const months = Math.floor(days / 30);
  if (months === 1) return 'منذ شهر';
  if (months === 2) return 'منذ شهرين';
  return months <= 10 ? `منذ ${months} أشهر` : `منذ ${months} شهراً`;
}

/** أ5 — مفتوح المستحقات/الالتزامات بأنواعها، والأقدم عمرًا أولًا. */
export function openBalances(debts: readonly Debt[], side: Debt['side']): Array<Debt & { age: string }> {
  return debts
    .filter((d) => d.side === side && !d.settled)
    .map((d) => ({ ...d, age: debtAgeWord(d.since) }))
    .sort((a, b) => a.since.localeCompare(b.since));
}

/** Income (type 'in') between two ISO dates inclusive. */
export function incomeBetween(movements: readonly Movement[], from: string, to: string): { total: number; count: number } {
  const rows = movements.filter((m) => m.saved && m.type === 'in' && m.date >= from && m.date <= to);
  return { total: rows.reduce((s, m) => s + m.amount, 0), count: rows.length };
}

/** Spending (type 'out') between two ISO dates inclusive. */
export function outBetween(movements: readonly Movement[], from: string, to: string): { total: number; count: number } {
  const rows = movements.filter((m) => m.saved && m.type === 'out' && m.date >= from && m.date <= to);
  return { total: rows.reduce((s, m) => s + m.amount, 0), count: rows.length };
}

/** The previous calendar week (15/11–21/11) relative to the fixed week. */
export const PREV_WEEK_START = '2026-11-15';
export const PREV_WEEK_END = '2026-11-21';

/** Daily income for the current week, Sunday → Friday (§5.2.3's per-day values). */
export function incomeByDay(movements: readonly Movement[]): Array<{ date: string; total: number }> {
  const days: string[] = [];
  for (let i = 0; i < 6; i++) {
    const d = new Date(`${WEEK_START}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() + i);
    days.push(d.toISOString().slice(0, 10));
  }
  return days.map((date) => ({
    date,
    total: movements
      .filter((m) => m.saved && m.type === 'in' && m.date === date)
      .reduce((s, m) => s + m.amount, 0),
  }));
}

/** End-of-day TOTAL balances for 21/11 → 27/11 (§5.2.3's reference list). */
export function endOfDayBalances(movements: readonly Movement[]): Array<{ date: string; balance: number }> {
  const days: string[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(`${PREV_WEEK_END}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() + i);
    days.push(d.toISOString().slice(0, 10));
  }
  return days.map((date) => ({
    date,
    balance: movements.reduce((sum, m) => {
      if (!m.saved || m.date > date) return sum;
      return (
        sum +
        FUNDS.reduce((s, f) => s + movementEffectOnFund(m, f.id), 0)
      );
    }, 0),
  }));
}

/** November totals: income, spending and its movement count (§5.2.3). */
export function monthStats(movements: readonly Movement[]): { income: number; out: number; outCount: number } {
  const rows = movements.filter((m) => m.saved && m.date >= '2026-11-01' && m.date <= '2026-11-30');
  const inRows = rows.filter((m) => m.type === 'in');
  const outRows = rows.filter((m) => m.type === 'out');
  return {
    income: inRows.reduce((s, m) => s + m.amount, 0),
    out: outRows.reduce((s, m) => s + m.amount, 0),
    outCount: outRows.length,
  };
}

/** Per-party income totals (س8's answer ranks them). */
export function partyIncomeTotals(movements: readonly Movement[]): Array<{ party: string; total: number; movements: string[] }> {
  const map = new Map<string, { total: number; movements: string[] }>();
  for (const m of movements) {
    if (!m.saved || m.type !== 'in' || !m.party) continue;
    const entry = map.get(m.party) ?? { total: 0, movements: [] };
    entry.total += m.amount;
    entry.movements.push(m.id);
    map.set(m.party, entry);
  }
  return [...map.entries()]
    .map(([party, v]) => ({ party, total: v.total, movements: [...v.movements] }))
    .sort((a, b) => b.total - a.total);
}

/** The debts summary (§5.2.4's DebtSummary numbers). */
export function debtsSummary(debts: readonly {
  side: 'forYou' | 'againstYou';
  remaining: number;
  settled: boolean;
  overdue: boolean;
}[]): { forYou: number; forYouParties: number; againstYou: number; againstYouParties: number } {
  const open = debts.filter((d) => !d.settled);
  const forYou = open.filter((d) => d.side === 'forYou');
  const against = open.filter((d) => d.side === 'againstYou');
  return {
    forYou: forYou.reduce((s, d) => s + d.remaining, 0),
    forYouParties: forYou.length,
    againstYou: against.reduce((s, d) => s + d.remaining, 0),
    againstYouParties: against.length,
  };
}

/** Orders of one project. */
export function ordersOf(orders: readonly Order[], project: 'yasmine' | 'reef'): Order[] {
  return orders.filter((o) => o.project === project);
}

/** The market's VISIBLE listings for buyers (§5.2.7): ع1 ع2 ع4(المنشورة) ع6 ع7 = 5. */
export function visibleListings(listings: readonly Listing[]): Listing[] {
  // جولة المستخدم: «أوقف العرض» يخفيه عن كل المشترين دون حذفه.
  return listings.filter(
    (l) => !l.stopped && (l.status === 'approved' || l.status === 'approvedWithEdit'),
  );
}

/** «يحتاجك» of the project-today screen, in the addendum's fixed order. */
export function todayNeedsYou(): { kind: string; ref: string; reason: string }[] {
  return [
    { kind: 'quote', ref: 'ت1', reason: 'عروض أسعار سارية' },
    { kind: 'overdueReceivable', ref: 'د2', reason: 'مستحقات متأخرة' },
    { kind: 'incomplete', ref: '1190', reason: 'بيانات غير مكتملة' },
    { kind: 'deliveredUnpaid', ref: '1172', reason: 'طلبات بقيت لك' },
    { kind: 'proposal', ref: 'ت3', reason: 'مقترحات تعذّر' },
    { kind: 'draft', ref: 'draft-1', reason: 'مسودات' },
  ];
}
