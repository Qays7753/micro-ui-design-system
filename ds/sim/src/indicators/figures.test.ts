/**
 * figures.test.ts — معادلات §8 بالفلس الصحيح على بذرة المحاكاة نفسها
 * (بأرقامها المحسوبة)، وعلى حالات اصطناعية للمرتجع والشطب والفرق غير
 * المفسَّر وتحذير المواد والافتتاحي غير المعروف. لا رقم خارج §8/§8.2.
 */
import { describe, expect, it } from 'vitest';
import { DEBTS, FUNDS, MOVEMENTS, ORDERS, SIM_TODAY } from '../data';
import type { Debt, Movement } from '../data/types';
import {
  daySalesOf,
  expensesByCategory,
  holdings,
  netWorthFigures,
  periodFigures,
  periodRange,
  prepayments,
  topSellersAndProfit,
  type FiguresInput,
} from './index';
import { profitBars } from './periods';

const FIRST = '2025-12-01'; // أول حركة في البذرة (السدّادة الافتتاحية)
const input: FiguresInput = {
  movements: MOVEMENTS,
  debts: DEBTS,
  orders: ORDERS,
  funds: FUNDS,
  today: SIM_TODAY,
};
const month = () => periodRange('month', SIM_TODAY, FIRST);
const sinceStart = () => periodRange('sinceStart', SIM_TODAY, FIRST);

describe('لوحة المؤشرات §8 — الفترة شهر 11/2026 على بذرة المحاكاة', () => {
  it('المبيعات والمصاريف وصافي الربح بالفلس (كل معادلة §8)', () => {
    const f = periodFigures(input, month(), { unknownOpening: false });
    // المبيعات: تسليم طقم العرس 450 + تسليم 1186 (85) + بيع مباشر
    // (85 + 60 + 20 + 2.25 + 12.5) — لا تحصيل ولا دفعة مقدمة ولا سدّادة.
    expect(f.sales).toBe(714_750);
    expect(f.returnsAndDiscounts).toBe(0);
    expect(f.netSales).toBe(714_750);
    // المصاريف: كل حركات المصروف وتوصيل الطلب في الشهر.
    expect(f.expenses).toBe(460_000);
    expect(f.netProfit).toBe(254_750);
    // round(net_profit × 10 / net_sales, 1) — قرار المالك: 3.6.
    expect(f.per10).toBe(3.6);
    // لا معدات في الشهر ⇒ السطر يختفي (null لا صفر).
    expect(f.equipment).toBeNull();
    // لا سحوبات في الشهر (السحوبات التاريخية في أشهرها).
    expect(f.withdrawals).toBe(0);
    expect(f.biggestExpense).toEqual({ category: 'materials_packaging', amount: 373_500 });
    // المواد 373.500 > نصف صافي المبيعات 357.375 ⇒ التحذير.
    expect(f.materialsAlert).toBe(true);
    expect(f.unexplained).toBe(0);
    expect(f.incomplete).toBe(false);
  });

  it('الفترة أسبوع: 99.750 مبيعات و30.250 ربحاً', () => {
    const f = periodFigures(input, periodRange('week', SIM_TODAY, FIRST), { unknownOpening: false });
    expect(f.sales).toBe(99_750);
    expect(f.expenses).toBe(69_500);
    expect(f.netProfit).toBe(30_250);
    expect(f.per10).toBe(3);
    expect(f.biggestExpense).toEqual({ category: 'tools', amount: 45_000 });
  });

  it('منذ البداية: التاريخ كله + الشهر، والمعدات والسحوبات فيهما', () => {
    const f = periodFigures(input, sinceStart(), { unknownOpening: false });
    expect(f.sales).toBe(7_472_250);
    expect(f.expenses).toBe(4_943_000);
    expect(f.netProfit).toBe(2_529_250);
    expect(f.per10).toBe(3.4);
    expect(f.equipment).toBe(90_000); // مكينة أيار
    expect(f.withdrawals).toBe(370_000); // آب + أيلول + تشرين
    expect(f.netSales).toBe(f.sales); // لا مرتجعات في المحاكاة اليوم
  });

  it('المصاريف بتصنيفاتها تنازلياً ومجموعها يساوي «المصاريف» (معيار 24)', () => {
    const byCat = expensesByCategory(input, month());
    expect(byCat.map((c) => c.category)).toEqual([
      'materials_packaging',
      'tools',
      'transport',
      'utilities',
      'sale_delivery',
    ]);
    expect(byCat.reduce((s, c) => s + c.amount, 0)).toBe(460_000);
  });

  it('أعمدة الشهر: اثنا عشر، حزيران سالب، والأقدم يميناً (§3.5)', () => {
    const bars = profitBars('month', SIM_TODAY, FIRST);
    const values = bars.map((b) => periodFigures(input, b.range, { unknownOpening: false }).netProfit);
    expect(values).toEqual([
      285_000, 435_000, 15_000, 97_000, 82_500, 60_000, -95_000, 270_000, 615_000, 295_000, 215_000, 254_750,
    ]);
    // التاريخ لا يمس نافذة خط الرصيد الثابتة: أعمدة ما بعد 10-19
    // (تشرين الثاني وحده) من حركات البذرة الأصلية.
    expect(values[11]).toBe(254_750);
  });
});

describe('لوحة المؤشرات §8 — البيع المباشر والمرتجع والشطب (اصطناعي)', () => {
  const M = (m: Partial<Movement>): Movement => ({
    id: m.id ?? 'ت1',
    op: m.op ?? 'expense',
    date: m.date ?? SIM_TODAY,
    time: m.time ?? '10:00',
    type: m.type ?? 'out',
    amount: m.amount ?? 0,
    party: m.party ?? null,
    note: m.note ?? '',
    saved: m.saved ?? true,
    ...('category' in m ? { category: m.category } : {}),
    ...('fund' in m ? { fund: m.fund } : {}),
    ...('linkedOrderId' in m ? { linkedOrderId: m.linkedOrderId } : {}),
    ...('linkedDebtId' in m ? { linkedDebtId: m.linkedDebtId } : {}),
    ...('unexplained' in m ? { unexplained: m.unexplained } : {}),
  } as Movement);
  const debt = (d: Partial<Debt>): Debt => ({
    id: d.id ?? 'دت',
    party: d.party ?? 'زبون',
    kind: d.kind ?? 'saleRemainder',
    since: d.since ?? SIM_TODAY,
    side: d.side ?? 'forYou',
    total: d.total ?? 0,
    paid: 0,
    remaining: d.remaining ?? d.total ?? 0,
    dueDate: null,
    overdue: false,
    settled: false,
  } as Debt);

  it('معادلة الجملة §8 بالأمثلة: 700÷1150 = 6.1 لا 6 (قرار المالك)', () => {
    const f = periodFigures(
      {
        movements: [
          M({ op: 'deliver', type: 'in', amount: 1_150_000, date: SIM_TODAY }),
          M({ op: 'expense', type: 'out', fund: 'cash', amount: 450_000, date: SIM_TODAY }),
        ],
        debts: [],
        orders: [],
        funds: FUNDS,
        today: SIM_TODAY,
      },
      { start: `${SIM_TODAY.slice(0, 7)}-01`, end: SIM_TODAY },
      { unknownOpening: false },
    );
    expect(f.sales).toBe(1_150_000);
    expect(f.expenses).toBe(450_000);
    expect(f.netProfit).toBe(700_000);
    expect(f.per10).toBe(6.1);
    expect(f.biggestExpense).toEqual({ category: 'other', amount: 450_000 });
  });

  it('صافي مبيعات ≤ 0: لا جملة نسبة (per10 null) — الشهر بمصروف بلا بيع', () => {
    const f = periodFigures(
      {
        movements: [M({ op: 'expense', type: 'out', fund: 'cash', amount: 100_000 })],
        debts: [],
        orders: [],
        funds: FUNDS,
        today: SIM_TODAY,
      },
      { start: `${SIM_TODAY.slice(0, 7)}-01`, end: SIM_TODAY },
      { unknownOpening: false },
    );
    expect(f.sales).toBe(0);
    expect(f.per10).toBeNull();
    expect(f.netProfit).toBe(-100_000); // ربح سالب بلا جملة نسبة
  });

  it('المرتجع (Q16): رجل الإيراد بلا صندوق يخصم، ورجل الرد النقدي لا يمس الربح', () => {
    const f = periodFigures(
      {
        movements: [
          M({ op: 'deliver', type: 'in', amount: 100_000, linkedOrderId: 'س1' }),
          // رجل الإيراد −50 (بلا صندوق) ثم رجل الرد النقدي −20 (صندوقي).
          M({ op: 'return', type: 'out', amount: 50_000, linkedOrderId: 'س1', note: 'مرتجع' }),
          M({ op: 'return', type: 'out', amount: 20_000, fund: 'cash', linkedOrderId: 'س1' }),
        ],
        debts: [],
        orders: [],
        funds: FUNDS,
        today: SIM_TODAY,
      },
      { start: `${SIM_TODAY.slice(0, 7)}-01`, end: SIM_TODAY },
      { unknownOpening: false },
    );
    expect(f.sales).toBe(100_000);
    expect(f.returnsAndDiscounts).toBe(-50_000);
    expect(f.netSales).toBe(50_000);
  });

  it('MICRO-R8 البند 1 — الدالة الواحدة: التسليم بيع بسعره الكامل مرة واحدة، والعربون والدفعات المحتفَظ بها ليست مبيعات', () => {
    const f = periodFigures(
      {
        movements: [
          // «حفظ وتم التسليم» بسعر كامل: حركة التحصيل prepayment وحركة
          // التسليم deliver بالمبلغ نفسه — البيع مرة واحدة لا مرتين.
          M({ op: 'deliver', type: 'in', amount: 25_000, linkedOrderId: 'س1' }),
          M({ op: 'prepayment', type: 'in', fund: 'cash', amount: 25_000, linkedOrderId: 'س1' }),
          // عربون وحده على طلب لم يُسلَّم: ليس بيعاً.
          M({ op: 'prepayment', type: 'in', fund: 'cash', amount: 40_000, linkedOrderId: 'س2' }),
          // إلغاء بيع بدفعة محتفَظ بها: إيراد في صافي المبيعات وليس مبيعات.
          M({ op: 'cancelSale', type: 'in', amount: 12_000, linkedOrderId: 'س3' }),
        ],
        debts: [],
        orders: [],
        funds: FUNDS,
        today: SIM_TODAY,
      },
      { start: `${SIM_TODAY.slice(0, 7)}-01`, end: SIM_TODAY },
      { unknownOpening: false },
    );
    expect(f.sales).toBe(25_000);
    expect(f.keptPrepayments).toBe(12_000);
    expect(f.returnsAndDiscounts).toBe(0);
    expect(f.netSales).toBe(37_000);
    // واليوم الواحد بالدالة نفسها (بطاقة «مبيعات اليوم»).
    expect(daySalesOf([M({ op: 'deliver', type: 'in', amount: 25_000, linkedOrderId: 'س1' }), M({ op: 'prepayment', type: 'in', fund: 'cash', amount: 25_000, linkedOrderId: 'س1' })], SIM_TODAY)).toBe(25_000);
    expect(daySalesOf([M({ op: 'prepayment', type: 'in', fund: 'cash', amount: 40_000, linkedOrderId: 'س2' })], SIM_TODAY)).toBe(0);
  });

  it('MICRO-R8 البند 1 — عكس التسليم يُطرح فيُحسب البيع مرة واحدة (إبطال تسليم أو تصحيح سعر)', () => {
    const f = periodFigures(
      {
        movements: [
          M({ op: 'deliver', type: 'in', amount: 100_000, linkedOrderId: 'س1' }),
          // إبطال التسليم: عكس الإيراد القديم (deliver/out).
          M({ op: 'deliver', type: 'out', amount: 100_000, linkedOrderId: 'س1' }),
          // تصحيح السعر: الإيراد الجديد بالسعر المصحَّح.
          M({ op: 'priceCorrection', type: 'in', amount: 120_000, linkedOrderId: 'س1' }),
        ],
        debts: [],
        orders: [],
        funds: FUNDS,
        today: SIM_TODAY,
      },
      { start: `${SIM_TODAY.slice(0, 7)}-01`, end: SIM_TODAY },
      { unknownOpening: false },
    );
    expect(f.sales).toBe(120_000);
    expect(f.returnsAndDiscounts).toBe(0); // العكس ليس مرتجعاً — طرح من المبيعات
    expect(f.netSales).toBe(120_000);
  });

  it('الشطب (Q17): خصم «متبقٍ على طلب» إيرادٌ، والسابق لا، والسلفة سحب شخصي', () => {
    const mk = (kind: Debt['kind']) =>
      periodFigures(
        {
          movements: [
            M({ op: 'deliver', type: 'in', amount: 100_000, linkedOrderId: 'س1' }),
            M({ op: 'writeoff', type: 'out', amount: 30_000, linkedDebtId: 'دت' }),
          ],
          debts: [debt({ kind, remaining: 30_000, total: 30_000 })],
          orders: [],
          funds: FUNDS,
          today: SIM_TODAY,
        },
        { start: `${SIM_TODAY.slice(0, 7)}-01`, end: SIM_TODAY },
        { unknownOpening: false },
      );
    const saleRem = mk('saleRemainder');
    expect(saleRem.returnsAndDiscounts).toBe(-30_000); // REV −a
    expect(saleRem.withdrawals).toBe(0);
    const prior = mk('priorReceivable');
    expect(prior.returnsAndDiscounts).toBe(0); // OPEN −a: خارج الربح
    const loan = mk('loan');
    expect(loan.returnsAndDiscounts).toBe(0); // OWN_OUT +a
    expect(loan.withdrawals).toBe(30_000);
  });

  it('الفرق غير المفسَّر (Q19): مجموع إشارات حركات unexplained وحدها', () => {
    const f = periodFigures(
      {
        movements: [
          M({ op: 'reconcile', type: 'in', fund: 'cash', amount: 12_000, unexplained: true }),
          M({ op: 'reconcile', type: 'out', fund: 'cash', amount: 5_000, unexplained: true }),
          // حركة مطابقة بلا علم: ليست فرقاً غير مفسَّر.
          M({ op: 'reconcile', type: 'in', fund: 'cash', amount: 100_000 }),
        ],
        debts: [],
        orders: [],
        funds: FUNDS,
        today: SIM_TODAY,
      },
      { start: `${SIM_TODAY.slice(0, 7)}-01`, end: SIM_TODAY },
      { unknownOpening: false },
    );
    expect(f.unexplained).toBe(7_000);
    expect(f.netProfit).toBe(0); // Q19 لا يدخل الربح أبداً (الثابت I5)
  });

  it('تحذير المواد: يظهر فوق النصف بالضبط فقط (المساواة لا تكفي)', () => {
    const mk = (materials: number) =>
      periodFigures(
        {
          movements: [
            M({ op: 'deliver', type: 'in', amount: 100_000 }),
            M({ op: 'expense', type: 'out', fund: 'cash', amount: materials, category: 'materials_packaging' }),
          ],
          debts: [],
          orders: [],
          funds: FUNDS,
          today: SIM_TODAY,
        },
        { start: `${SIM_TODAY.slice(0, 7)}-01`, end: SIM_TODAY },
        { unknownOpening: false },
      );
    expect(mk(50_000).materialsAlert).toBe(false); // = 50% بالضبط: لا
    expect(mk(50_001).materialsAlert).toBe(true);
  });

  it('الافتتاحي غير المعروف: بيانات غير مكتملة، وصافي القيمة ومصادره مجهولة', () => {
    const f = periodFigures(input, month(), { unknownOpening: true });
    expect(f.incomplete).toBe(true);
    const nw = netWorthFigures(input, { unknownOpening: true });
    expect(nw.netWorth).toBeNull();
    expect(nw.sources).toBeNull();
  });

  it('فجوة الانقطاع absenceGap (الجزء 3 §8 — إقفال اللوحة): العلامة وحدها، لا رقم يتغير', () => {
    // بلا فجوة (كما كان كل نداء قائم قبل 187ce987 — undefined)
    const clean = periodFigures(input, month(), { unknownOpening: false });
    // بفجوة انقطاع غير محسومة في الفترة
    const gapped = periodFigures(input, month(), { unknownOpening: false, absenceGap: true });
    // كل الأرقام كما هي حرفياً — العلم لا يمس أي معادلة
    expect(gapped.sales).toBe(clean.sales);
    expect(gapped.returnsAndDiscounts).toBe(clean.returnsAndDiscounts);
    expect(gapped.netSales).toBe(clean.netSales);
    expect(gapped.expenses).toBe(clean.expenses);
    expect(gapped.netProfit).toBe(clean.netProfit);
    expect(gapped.per10).toBe(clean.per10);
    expect(gapped.withdrawals).toBe(clean.withdrawals);
    expect(gapped.equipment).toBe(clean.equipment);
    expect(gapped.biggestExpense).toEqual(clean.biggestExpense);
    expect(gapped.materialsAlert).toBe(clean.materialsAlert);
    expect(gapped.unexplained).toBe(clean.unexplained);
    // والفرق الوحيد: تعليم الفترة غير مكتملة
    expect(clean.incomplete).toBe(false);
    expect(gapped.incomplete).toBe(true);
  });
});

describe('لوحة المؤشرات §8 — الأعلى مبيعاً والأعلى ربحاً', () => {
  it('شهر البذرة: توزيعة العرس ثم الصبارية — والأعلى ربحاً فارغ (كل التكاليف مجهولة)', () => {
    const { topSellers, topProfit } = topSellersAndProfit(input, month());
    expect(topSellers.map((t) => [t.product, t.value, t.qty])).toEqual([
      ['توزيعة عرس — عصاريات وشموع', 450_000, 200],
      ['صبارية — عبوة كونكريت', 85_000, 34],
    ]);
    // معيار 15: كل التكاليف غير معروفة ⇒ يختفي «الأعلى ربحاً» وحده.
    expect(topProfit).toEqual([]);
  });

  it('طلب بمندوب واحد وتكلفة معروفة: الربح والوحدة — وطالبات اليوم تعرف الكمية (§8: Σ line value)', () => {
    // 1198 صبار صغير: 24 قطعة بـ1.500 د وتكلفة الطلب 14.400 ⇒ للوحدة 600.
    const synthetic: FiguresInput = {
      movements: [
        { ...MOVEMENTS[0]!, id: 'تج1', op: 'deliver', type: 'in', amount: 36_000, date: SIM_TODAY, fund: undefined, linkedOrderId: '1198', party: null, note: '' },
      ],
      debts: [],
      orders: ORDERS.filter((o) => o.id === '1198'),
      funds: FUNDS,
      today: SIM_TODAY,
    };
    const { topSellers, topProfit } = topSellersAndProfit(synthetic, month());
    expect(topSellers).toHaveLength(1);
    expect(topSellers[0]!.qty).toBe(24);
    expect(topSellers[0]!.value).toBe(36_000);
    expect(topProfit).toHaveLength(1);
    expect(topProfit[0]!.profit).toBe(36_000 - 14_400); // 21.600 د
    expect(topProfit[0]!.unitCost).toBe(600); // 14.400 ÷ 24
  });

  it('أي مرتجع فعّال يستثني الطلب من الترتيبين (قرار المالك)', () => {
    const synthetic: FiguresInput = {
      movements: [
        { ...MOVEMENTS[0]!, id: 'تج2', op: 'deliver', type: 'in', amount: 36_000, date: SIM_TODAY, linkedOrderId: '1198', party: null, note: '', fund: undefined },
        { ...MOVEMENTS[0]!, id: 'تج3', op: 'return', type: 'out', amount: 6_000, date: SIM_TODAY, linkedOrderId: '1198', party: null, note: 'مرتجع' },
      ],
      debts: [],
      orders: ORDERS.filter((o) => o.id === '1198'),
      funds: FUNDS,
      today: SIM_TODAY,
    };
    const { topSellers, topProfit } = topSellersAndProfit(synthetic, month());
    expect(topSellers).toEqual([]);
    expect(topProfit).toEqual([]);
  });
});

describe('لوحة المؤشرات §8.2 — ما لديك وما عليك وصافي القيمة ومصادره', () => {
  it('الصندوقان بأسمائهما والمستحقات لك (البند 16: صف لكل صندوق مفعّل — قرار المالك 24/12/2026: حُذفت المحفظة وح8/ح9 في الحساب)', () => {
    const h = holdings(input);
    expect(h.boxes.map((b) => [b.name, b.balance])).toEqual([
      ['الكاش', 892_750],
      ['الحساب', 1_379_000],
    ]);
    expect(h.receivables).toBe(257_500);
    expect(h.whatYouHave).toBe(2_529_250);
  });

  it('صندوق تحت الصفر يظهر رصيده السالب في «ما لديك» (قرار المالك: اختبارات تحت الصفر ببيانات اختبار فيها صندوق سالب)', () => {
    // بيانات اختبار مركّبة: الكاش يدخل 10 ويخرج 30 — رصيده −20.000 د
    // يظهر في الصناديق بالسالب ولا يُخفى ولا يُقلب موجباً.
    const synthetic: FiguresInput = {
      movements: [
        { ...MOVEMENTS[0]!, id: 'سص1', op: 'sale', type: 'in', fund: 'cash', amount: 10_000, date: SIM_TODAY, party: null, note: '', saved: true },
        { ...MOVEMENTS[0]!, id: 'سص2', op: 'expense', type: 'out', fund: 'cash', amount: 30_000, date: SIM_TODAY, party: null, note: '', saved: true },
      ],
      debts: [],
      orders: [],
      funds: FUNDS,
      today: SIM_TODAY,
    };
    const h = holdings(synthetic);
    const cash = h.boxes.find((b) => b.name === 'الكاش')!;
    expect(cash.balance).toBe(-20_000);
  });

  it('ما عليك بتفصيل أنواعه ودفعات PRE مفصولة (P-30)', () => {
    const h = holdings(input);
    expect(h.owed).toEqual({
      suppliers: 1_280_000,
      borrowed: 150_000,
      customerRefunds: 12_000,
      priorPayables: 30_000,
      total: 1_472_000,
      prepayments: 275_750,
    });
    expect(h.whatYouOwe).toBe(1_747_750);
    // PRE: دفعة 1195 المرتبطة المجدولة + دفعتان غير مرتبطتان (ح5/ح16)؛
    // دفعة 1207 الملغاة ردٌّ (د8) لا دفعة قادمة.
    expect(prepayments(input)).toBe(275_750);
  });

  it('صافي القيمة ومصادره: الرقمان متطابقان والمصادر تتوازن حرفياً (معيار 25)', () => {
    const nw = netWorthFigures(input, { unknownOpening: false });
    const h = holdings(input);
    expect(nw.netWorth).toBe(h.whatYouHave - h.whatYouOwe);
    expect(nw.netWorth).toBe(781_500);
    expect(nw.sources!.netProfitSinceStart).toBe(2_529_250);
    expect(nw.sources!.personalWithdrawals).toBe(370_000);
    expect(nw.sources!.personalDeposits).toBe(0);
    expect(nw.sources!.unexplained).toBe(0);
    // §8: OPEN + OWN_IN − OWN_OUT + netProfit + UNEXP = صافي القيمة.
    const { personalDeposits, personalWithdrawals, netProfitSinceStart, unexplained } = nw.sources!;
    const opening = nw.sources!.opening!;
    expect(opening + personalDeposits - personalWithdrawals + netProfitSinceStart + unexplained).toBe(
      nw.netWorth,
    );
  });

  it('تاريخ اللوحة (القرار 92): «منذ البداية» يشمل كل الأشهر الكثيفة', () => {
    // الرصيد الكلي (2.271.750 د) وأرصدة الصناديق: من مجموع الحركات —
    // سدّادتا التاريخ (ح22/ح23) تضبطان الأرصدة النهائية.
    const h = holdings(input);
    expect(h.boxes.reduce((s, b) => s + b.balance, 0)).toBe(2_271_750);
    // صافي الربح منذ البداية يشمل الأشهر التجريبية (2.274.500) + تشرين.
    expect(periodFigures(input, sinceStart(), { unknownOpening: false }).netProfit).toBe(2_529_250);
  });
});
