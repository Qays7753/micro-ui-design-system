/**
 * figures.ts — حسابات لوحة المؤشرات النقية (spec-final §8 و§8.2 حرفياً،
 * MICRO-DASHBOARD-1.0 §3.4 وقرارات المالك 12/2026). كل رقم بمعادلته
 * في §8 بالفلس الصحيح، ولا رقم خارج §8 و§8.2.
 *
 * عقد الحركات (كما تسجّله المحاكاة — manageOps وrecon يكتبانه):
 * - الإيراد (REV) في حركات بلا صندوق: «تسليم — إيراد» (deliver)، و«دفعات
 *   محتفَظ بها» (cancelSale)، ورجل المرتجع «مرتجع» (return)، ورجل خصم
 *   «لن يُحصَّل — خصم» (writeoff على خط «متبقٍ على طلب»). البذرة القديمة
 *   تحمل «بيع» (sale) صندوقياً — حركتها صندوق وإيراد معاً.
 * - المصروف (EXP): حركات op «مصروف أو شراء» و«توصيل طلب» بصندوق أو بلا
 *   صندوق (الآجل بلا صندوق — Q9 يفتح خط «عليك» لا يمس الصندوق).
 * - السحب الشخصي (OWN_OUT): «سحب» + شطب خط «سلفة لشخص» (Q17).
 * - الفرق غير المفسَّر (UNEXP): حركات op «المطابقة» الموسومة unexplained
 *   — عقد الوكيل الثالث: مجموع إشاراتها وحده هو الفرق للفترة.
 *
 * تسجيل حدود البيانات (لا رقم يُخترع — أمر المالك 12/2026):
 * - الأعلى مبيعاً/ربحاً يقرآن بنود الطلبات المُسلَّمة فقط؛ البيع المباشر
 *   بلا طلب (op «sale») لا بنود له فلا يدخل الترتيب.
 * - تكلفة الوحدة معروفة فقط لطلب بمندوب واحد وcost معروف (المحاكي يحمل
 *   التكلفة للطلب كله) — طلب متعدد البنود تكلفته مجهولة التوزيع فلا
 *   يدخل الأعلى ربحاً.
 * - الافتتاحي للعرض مشتق من معادلة المصادر نفسها (§8: المصادر = صافي
 *   القيمة) فتتوازن دائماً؛ بذرة المحاكاة قوائم واجهة لا دفتر كامل
 *   (فاتورة المورد د3 بلا قيد مصروف مثلاً) فاستُخلص الافتتاحي رصيداً
 *   لا ثابتاً.
 *
 * دالة المبيعات الواحدة (MICRO-R8 القسم 4 — البند 1، قرار المالك
 * 30/12/2026): البيع المسلَّم يُحسب مرة واحدة بسعره كاملاً ولو بقي منه
 * دين، والطلب غير المسلَّم والعربون وحده ليسا بيعاً. «مبيعات اليوم» في
 * البطاقة و«أعلى من أمس» والخط الصغير و«أرقام مشروعك» كلها من salesOf
 * وحدها — لا حساب موازٍ في شاشة.
 */
import type { Debt, ExpenseCategory, Fund, FundId, Movement, Order } from '../data/types';
import { movementEffectOnFund } from '../data';
import { inRange, type PeriodRange } from './periods';

/* ── دالة المبيعات الواحدة ──────────────────────────────────────────
 * عمليات البيع: «بيع» مباشر (sale)، وتسليم طلب (deliver — حركة إيراد
 * بالسعر كله ولو بقي منه دين)، وتصحيح السعر (priceCorrection — الإيراد
 * الجديد). وعكس التسليم (deliver/out — إبطال تسليم أو عكس إيراد قديم
 * في تصحيح السعر) يُطرح فيُحسب البيع مرة واحدة لا مرتين.
 * ليست مبيعات: الدفعة المقدمة (prepayment — عربون على طلب غير مسلَّم)،
 * والدفعات المحتفَظ بها من إلغاء بيع (cancelSale — عربون بقي بعد
 * الإلغاء)، والتحصيل (collect — دين قديم يُقبض لا بيع جديد).
 */

/** هل الحركة من عمليات البيع (رجل الإيراد)؟ — saved وحده كافٍ: الملغاة
 *  saved=false (V05) فتسقط من كل المجاميع. */
function isSaleRevenue(m: Movement): boolean {
  return m.type === 'in' && (m.op === 'sale' || m.op === 'deliver' || m.op === 'priceCorrection');
}

/** عكس التسليم (deliver/out) — يُطرح من المبيعات لا يُحسب بيعاً سالباً. */
function isSaleReversal(m: Movement): boolean {
  return m.op === 'deliver' && m.type === 'out';
}

/** المبيعات في فترة — الدالة الواحدة لكل شاشة تحسب مبيعات (MICRO-R8
 *  القسم 4 — البند 1). */
export function salesOf(movements: readonly Movement[], range: PeriodRange): number {
  let total = 0;
  for (const m of movements) {
    if (!m.saved || !inRange(m.date, range)) continue;
    if (isSaleRevenue(m)) total += m.amount;
    else if (isSaleReversal(m)) total -= m.amount;
  }
  return total;
}

/** مبيعات يوم واحد بالدالة الواحدة — البطاقة و«أعلى من أمس» والخط الصغير. */
export function daySalesOf(movements: readonly Movement[], iso: string): number {
  return salesOf(movements, { start: iso, end: iso });
}

/** مدخلات الحساب: ما في الحالة من بيانات (نقية — لا تعتمد على React). */
export interface FiguresInput {
  movements: readonly Movement[];
  debts: readonly Debt[];
  orders: readonly Order[];
  funds: readonly Fund[];
  /** اليوم المثبت للمحاكاة (ISO). */
  today: string;
}

/** تصنيف عائلة الإيراد الباقية خارج الدالة الواحدة — حسب op لا حسب
 *  الصندوق. عمليات البيع نفسها (sale/deliver/priceCorrection وعكس
 *  التسليم deliver/out) في salesOf وحدها، وهنا ما حولها: الدفعات
 *  المحتفَظ بها (إيراد ليس مبيعات)، والمرتجع، والخصم. */
type RevKind = 'kept_prepayment' | 'return' | 'write_off' | null;

function revKind(m: Movement, debts: readonly Debt[]): RevKind {
  switch (m.op) {
    case 'cancelSale':
      // Q15: دفعة محتفَظ بها من إلغاء بيع — إيراد في صافي المبيعات
      // وليست مبيعات (عربون بقي بعد إلغاء — MICRO-R8 البند 1). ورجل
      // الرد النقدي (cancelSale/out) ليس إيراداً.
      return m.type === 'in' ? 'kept_prepayment' : null;
    case 'return':
      // رجل الإيراد بلا صندوق («مرتجع»)؛ رجل الرد النقدي يحمل صندوقاً.
      return m.fund === undefined ? 'return' : null;
    case 'writeoff': {
      // خصم إيراد فقط على خط «متبقٍ على طلب» (Q17)؛ السابق يخصم
      // الافتتاحي والسلفة سحب شخصي — كلاهما خارج الربح.
      const d = debts.find((x) => x.id === m.linkedDebtId);
      return m.fund === undefined && d?.kind === 'saleRemainder' ? 'write_off' : null;
    }
    default:
      return null;
  }
}

/** الحركة المصروفية — EXP بكل تصنيفاته (يشمل توصيل الطلب). */
function isExpense(m: Movement): boolean {
  return (m.op === 'expense' || m.op === 'saleDeliveryCost') && m.type === 'out';
}

/** سهم صندوق الحركة (موجب داخل، سالب خارج) — للفرق غير المفسَّر. */
function signedAmount(m: Movement): number {
  if (m.type === 'in') return m.amount;
  if (m.type === 'out') return -m.amount;
  return 0;
}

/** قيم فترة واحدة — كلها بمعادلات §8 (فلس صحيح). */
export interface PeriodFigures {
  /** المبيعات بالدالة الواحدة salesOf (MICRO-R8 البند 1): البيع المسلَّم
   *  بسعره كاملاً ولو بقي منه دين، وعكس التسليم يُطرح — والعربون
   *  والدفعات المحتفَظ بها ليست مبيعات. */
  sales: number;
  /** المرتجعات والخصومات: −Σ REV بفئة return وwrite_off (سالب أو صفر). */
  returnsAndDiscounts: number;
  /** الدفعات المحتفَظ بها من إلغاء بيع (Q15) — إيراد في صافي المبيعات
   *  وليست مبيعات (عربون بقي بعد إلغاء — MICRO-R8 البند 1). */
  keptPrepayments: number;
  /** صافي المبيعات = المبيعات + الدفعات المحتفَظ بها + المرتجعات والخصومات. */
  netSales: number;
  /** المصاريف: Σ EXP (يشمل توصيل الطلب). */
  expenses: number;
  /** صافي الربح = صافي المبيعات − المصاريف. */
  netProfit: number;
  /** «من كل 10 دنانير»: round(netProfit × 10 / netSales, 1) — null حين
   *  صافي المبيعات ≤ 0 (قرار المالك: خانة عشرية واحدة، 700÷1150 = 6.1). */
  per10: number | null;
  /** منها معدات: Σ EXP[equipment] — null حين صفر (السطر يختفي). */
  equipment: number | null;
  /** السحوبات الشخصية: Σ OWN_OUT (سحب + شطب سلفة). */
  withdrawals: number;
  /** أكبر بند مصروف — null بلا مصاريف. */
  biggestExpense: { category: ExpenseCategory; amount: number } | null;
  /** تحذير المواد: Σ EXP[materials_packaging] > 50% من صافي المبيعات. */
  materialsAlert: boolean;
  /** الفرق غير المفسَّر: Σ UNEXP (موقّع؛ يُعرض فقط إن ≠ 0). */
  unexplained: number;
  /** بيانات غير مكتملة (§8: حدث غياب غير مكتمل أو افتتاحي غير معروف). */
  incomplete: boolean;
}

/** قيم فترة واحدة من البيانات — كل معادلات §8. */
export function periodFigures(
  input: FiguresInput,
  range: PeriodRange,
  opts: { unknownOpening: boolean; /** الجزء 3 (§8): فجوة انقطاع غير محسومة في الفترة. */ absenceGap?: boolean },
): PeriodFigures {
  const inPeriod = (m: Movement) => m.saved && inRange(m.date, range);
  // المبيعات من الدالة الواحدة وحدها (MICRO-R8 البند 1) — لا طبقة موازية.
  const sales = salesOf(input.movements, range);
  let keptPrepayments = 0;
  let returnsAndDiscounts = 0;
  const byCategory = new Map<ExpenseCategory, number>();
  let withdrawals = 0;
  let materials = 0;
  for (const m of input.movements) {
    if (!inPeriod(m)) continue;
    switch (revKind(m, input.debts)) {
      case 'kept_prepayment':
        keptPrepayments += m.amount;
        break;
      case 'return':
      case 'write_off':
        returnsAndDiscounts -= m.amount;
        break;
      default:
        break;
    }
    if (isExpense(m)) {
      const c = (m.category ?? 'other') as ExpenseCategory;
      byCategory.set(c, (byCategory.get(c) ?? 0) + m.amount);
      if (c === 'materials_packaging') materials += m.amount;
    }
    if (m.op === 'withdraw' && m.type === 'out') withdrawals += m.amount;
    if (m.op === 'writeoff' && m.fund === undefined) {
      const d = input.debts.find((x) => x.id === m.linkedDebtId);
      if (d?.kind === 'loan') withdrawals += m.amount; // Q17: السلفة سحب شخصي
    }
  }
  const netSales = sales + keptPrepayments + returnsAndDiscounts;
  const expenses = [...byCategory.values()].reduce((s, v) => s + v, 0);
  const netProfit = netSales - expenses;
  const per10 =
    netSales > 0 ? Math.round((netProfit * 100) / netSales) / 10 : null; // round(x, 1) (قرار 13: 700÷1150 ⇒ 6.1)
  let biggest: { category: ExpenseCategory; amount: number } | null = null;
  for (const [category, amount] of byCategory) {
    if (!biggest || amount > biggest.amount) biggest = { category, amount };
  }
  const equipmentSum = byCategory.get('equipment') ?? 0;
  const unexplained = input.movements
    .filter(inPeriod)
    .filter((m) => m.unexplained === true)
    .reduce((s, m) => s + signedAmount(m), 0);
  return {
    sales,
    returnsAndDiscounts,
    keptPrepayments,
    netSales,
    expenses,
    netProfit,
    per10,
    equipment: equipmentSum > 0 ? equipmentSum : null,
    withdrawals,
    biggestExpense: biggest,
    materialsAlert: netSales > 0 && materials > netSales / 2,
    unexplained,
    // §8: افتتاحي غير معروف، أو (الجزء 3 — راجع فلوسك) فجوة انقطاع
    // (14 يوماً بلا تسجيل) داخل الفترة لم تُحسم بمراجعة عودة نظيفة.
    incomplete: opts.unknownOpening || opts.absenceGap === true,
  };
}

/** منتج مرتّب — «الأعلى مبيعاً» (§8: بنود الطلبات المُسلَّمة). */
export interface RankedProduct {
  product: string;
  /** Σ قيمة البنود (فلس) — qty × price حين يعرف السعر. */
  value: number;
  /** Σ الكمية. */
  qty: number;
  /** وحدة البند («قطعة»، «طقم») — لجملة الكمية «40 صحناً». */
  unit: string;
  /** الربح المتوقع (فلس) — null حين التكلفة مجهولة (الأعلى ربحاً فقط). */
  profit: number | null;
  /** تكلفة الوحدة (فلس) — للجملة «للوحدة». */
  unitCost: number | null;
}

/** الطلبات المُسلَّمة داخل الفترة (حركة تسليم بصندوق أو بلا صندوق
 *  تربط الطلب بتاريخه) — وبلا مرتجع فعّال (§8: أي مرتجع يستثني الطلب). */
function deliveredOrdersIn(input: FiguresInput, range: PeriodRange): Map<string, Order> {
  const byId = new Map(input.orders.map((o) => [o.id, o]));
  const delivered = new Map<string, Order>();
  const returned = new Set<string>();
  for (const m of input.movements) {
    if (!m.saved || !m.linkedOrderId) continue;
    if (m.op === 'deliver' && inRange(m.date, range)) {
      const o = byId.get(m.linkedOrderId);
      if (o) delivered.set(o.id, o);
    }
    if (m.op === 'return') returned.add(m.linkedOrderId);
  }
  for (const id of returned) delivered.delete(id);
  return delivered;
}

/** «من أين تأتي مبيعاتك» و«الأعلى ربحاً» (§8) — تنازلياً بالقيمة/الربح. */
export function topSellersAndProfit(
  input: FiguresInput,
  range: PeriodRange,
): { topSellers: RankedProduct[]; topProfit: RankedProduct[] } {
  const acc = new Map<string, RankedProduct & { lines: number }>();
  for (const o of deliveredOrdersIn(input, range).values()) {
    // تكلفة الوحدة معروفة فقط لطلب بمندوب واحد (المحاكي يحمل تكلفة
    // الطلب كله — التوزيع على البنود اختراع فلا يُفعل).
    const knownCost = o.cost != null && (o.lines?.length ?? 0) === 1;
    const line = o.lines?.[0] ?? null;
    const unitCost = knownCost && line && line.qty > 0 ? o.cost! / line.qty : null;
    for (const l of o.lines ?? []) {
      if (l.price === null) continue; // بلا سعر لا قيمة للبند (لا يُخترع)
      const cur = acc.get(l.product) ?? {
        product: l.product,
        value: 0,
        qty: 0,
        unit: l.unit,
        profit: 0,
        unitCost,
        lines: 0,
      };
      cur.value += l.qty * l.price;
      cur.qty += l.qty;
      cur.lines += 1;
      // الربح معروف فقط حين تعرف تكلفة الوحدة — وأي بند مجهول التكلفة
      // يجعل ربح المنتج كله مجهولاً (لا يُخترع).
      if (knownCost && unitCost !== null && cur.profit !== null) {
        cur.profit += l.qty * (l.price - unitCost);
      } else {
        cur.profit = null;
      }
      if (!knownCost) cur.unitCost = null;
      acc.set(l.product, cur);
    }
  }
  const rows = [...acc.values()].map(({ lines, ...r }) => {
    void lines;
    return r;
  });
  rows.sort((a, b) => b.value - a.value);
  const topSellers = rows;
  const topProfit = rows
    .filter((r) => r.profit !== null)
    .sort((a, b) => (b.profit ?? 0) - (a.profit ?? 0));
  return { topSellers, topProfit };
}

/** «ما لديك» و«ما عليك» (§8.2 + البند 15/16 من القرارات). */
export interface Holdings {
  /** صف لكل صندوق مفعّل باسمه (البند 16). */
  boxes: { id: FundId; name: string; balance: number }[];
  /** المستحقات لك: Σ المتبقي من خطوط «لك». */
  receivables: number;
  /** «ما لديك» = Σ الصناديق + المستحقات لك. */
  whatYouHave: number;
  /** «ما عليك» بتفصيل أنواعه (§4.3) — القيم المتبقية. */
  owed: {
    suppliers: number;
    borrowed: number;
    customerRefunds: number;
    priorPayables: number;
    /** Σ خطوط «عليك». */
    total: number;
    /** دفعات مقدمة لطلبات قادمة (Σ PRE — تُعرض مفصولة). */
    prepayments: number;
  };
  /** «ما عليك» كله = Σ خطوط «عليك» + Σ PRE (§8: Payables). */
  whatYouOwe: number;
}

/** دفعات PRE: دفعات الطلبات المجدولة (الحركات المرتبطة أو حقل الطلب)
 *  + الدفعات غير المرتبطة (زبائن دفعوا لطلبات قادمة لم تدخل النظام). */
export function prepayments(input: FiguresInput): number {
  const scheduled = new Set(
    input.orders.filter((o) => o.status === 'scheduled').map((o) => o.id),
  );
  let sum = 0;
  for (const m of input.movements) {
    if (!m.saved || m.op !== 'prepayment' || m.type !== 'in') continue;
    if (m.linkedOrderId === undefined || scheduled.has(m.linkedOrderId)) sum += m.amount;
  }
  for (const o of input.orders) {
    if (o.status !== 'scheduled') continue;
    const hasLinked = input.movements.some((m) => m.linkedOrderId === o.id);
    if (!hasLinked) sum += o.prepaid ?? 0;
  }
  return sum;
}

export function holdings(input: FiguresInput): Holdings {
  const boxes = input.funds.map((f) => ({
    id: f.id,
    name: f.name,
    balance: input.movements.reduce((s, m) => s + movementEffectOnFund(m, f.id), 0),
  }));
  const out = (side: Debt['side'], kind?: Debt['kind']) =>
    input.debts
      .filter((d) => d.side === side && !d.settled && (kind === undefined || d.kind === kind))
      .reduce((s, d) => s + d.remaining, 0);
  const pre = prepayments(input);
  const owedLines =
    out('againstYou', 'supplier') +
    out('againstYou', 'borrowed') +
    out('againstYou', 'customerRefund') +
    out('againstYou', 'priorPayable');
  const receivables = out('forYou');
  return {
    boxes,
    receivables,
    whatYouHave: boxes.reduce((s, b) => s + b.balance, 0) + receivables,
    owed: {
      suppliers: out('againstYou', 'supplier'),
      borrowed: out('againstYou', 'borrowed'),
      customerRefunds: out('againstYou', 'customerRefund'),
      priorPayables: out('againstYou', 'priorPayable'),
      total: owedLines,
      prepayments: pre,
    },
    whatYouOwe: owedLines + pre,
  };
}

/** صافي القيمة ومصادره (§8) — الرقم نفسه في اللوحة والصفحتين دائماً. */
export interface NetWorthFigures {
  /** Σ BOX + Σ AR − Σ AP − Σ PRE — null حين الافتتاحي غير معروف
   *  («غير معروف حتى المطابقة» — لا يُعرض رقم جزئي أبداً). */
  netWorth: number | null;
  /** المصادر (§4.4) — null components حين الافتتاحي غير معروف. */
  sources: {
    opening: number;
    personalDeposits: number;
    personalWithdrawals: number;
    /** صافي الربح منذ البداية. */
    netProfitSinceStart: number;
    /** الفرق غير المفسَّر منذ البداية (يُعرض فقط إن ≠ 0). */
    unexplained: number;
  } | null;
}

export function netWorthFigures(
  input: FiguresInput,
  opts: { unknownOpening: boolean },
): NetWorthFigures {
  if (opts.unknownOpening) return { netWorth: null, sources: null };
  const h = holdings(input);
  const all: PeriodRange = { start: '0000-01-01', end: input.today };
  const f = periodFigures(input, all, opts);
  const ownIn = input.movements
    .filter((m) => m.saved && m.op === 'deposit' && m.type === 'in')
    .reduce((s, m) => s + m.amount, 0);
  const netWorth = h.whatYouHave - h.whatYouOwe;
  // §8: المصادر = OPEN + OWN_IN − OWN_OUT + netProfit + UNEXP. بذرة
  // المحاكاة قوائم واجهة لا دفتر مغلق، فاستُخلص الافتتاحي من المعادلة
  // نفسها — فتوازن «مصادر صافي القيمة» دائماً (الرقم الأخير = صافي
  // القيمة حرفياً)، ويمتص ما لا قيد له في القوائم.
  const opening = netWorth - f.netProfit - f.unexplained - ownIn + f.withdrawals;
  return {
    netWorth,
    sources: {
      opening,
      personalDeposits: ownIn,
      personalWithdrawals: f.withdrawals,
      netProfitSinceStart: f.netProfit,
      unexplained: f.unexplained,
    },
  };
}

/** المصاريف بكل تصنيف تنازلياً (§8.2 — الشريط المقسوم والورقة). */
export function expensesByCategory(
  input: FiguresInput,
  range: PeriodRange,
): { category: ExpenseCategory; amount: number }[] {
  const byCategory = new Map<ExpenseCategory, number>();
  for (const m of input.movements) {
    if (!m.saved || !inRange(m.date, range) || !isExpense(m)) continue;
    const c = (m.category ?? 'other') as ExpenseCategory;
    byCategory.set(c, (byCategory.get(c) ?? 0) + m.amount);
  }
  return [...byCategory.entries()]
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount);
}
