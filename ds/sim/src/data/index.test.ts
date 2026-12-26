/**
 * SA2 — the trial data (addendum §5.2) as the project model، الآن بمانج (MC2)
 * وعالم Zman Greens (القرار 92). The tests assert the addendum's own
 * arithmetic على الصندوقين: كل رصيد = مجموع حركاته بالضبط، درج الكاش
 * 892.750 د، والحساب 1.379.000 د، والإجمالي 2.271.750 د (الأرصدة
 * من مجموع الحركات — لا ثوابت رصيد).
 */
import { describe, expect, it } from 'vitest';
import {
  DEBTS,
  DELIVERIES,
  DRIVERS,
  OTHER_PARTIES,
  REVIEW_QUEUE,
  REPORTS_QUEUE,
  FUNDS,
  LISTINGS,
  MOVEMENTS,
  MOVEMENT_OP_WORDS,
  ORDERS,
  SIM_TODAY,
  debtAgeWord,
  debtsSummary,
  endOfDayBalances,
  fundBalance,
  incomeBetween,
  incomeByDay,
  lastUsedFund,
  monthStats,
  orderExpectedProfit,
  orderPaid,
  orderStatusOf,
  outBetween,
  partyIncomeTotals,
  totalBalance,
  visibleListings,
} from './index';
import { PREV_WEEK_END, PREV_WEEK_START, WEEK_END, WEEK_START } from './index';

const FILS = {
  cash: 892_750,
  account: 1_379_000,
  total: 2_271_750,
  weekIn: 409_750,
  weekInCount: 7,
  prevWeekIn: 310_750,
  weekOut: 92_500,
  weekOutCount: 5,
  monthIn: 1_170_500,
  monthOut: 460_000,
  monthOutCount: 8,
  forYou: 257_500,
  againstYou: 1_472_000,
} as const;

describe('SA2 · الصندوقان: الرصيد = المجموع الدقيق لحركاته (§5.2.2 — قرار المالك 24/12/2026: حُذفت المحفظة)', () => {
  it('درج الكاش is 892.750 د — مجموع حركاته (القرار 92: عالم Zman Greens)', () => {
    expect(FUNDS.find((f) => f.id === 'cash')!.name).toBe('درج الكاش');
    expect(fundBalance(MOVEMENTS, 'cash')).toBe(FILS.cash);
  });
  it('الحساب is 1.379.000 د — مجموع حركاته (قرار المالك: صندوقان فقط)', () => {
    expect(FUNDS.find((f) => f.id === 'account')!.name).toBe('الحساب');
    expect(fundBalance(MOVEMENTS, 'account')).toBe(FILS.account);
    expect(FUNDS).toHaveLength(2); // قرار المالك: صندوقان فقط
    expect(FUNDS.map((f) => f.id)).toEqual(['cash', 'account']); // لا محفظة في المحاكاة كلها
    // المجموع كما في الملحق دائماً — نقل المحفظة لا يمسه
    expect(FILS.cash + FILS.account).toBe(FILS.total);
  });
  it('the transfer counts once out of درج الكاش and once into الحساب', () => {
    const transfer = MOVEMENTS.find((m) => m.id === 'ح21')!;
    expect(transfer.type).toBe('transfer');
    const cashWith = fundBalance(MOVEMENTS, 'cash');
    const accountWith = fundBalance(MOVEMENTS, 'account');
    const movementsWithOutTransfer = MOVEMENTS.filter((m) => m.id !== 'ح21');
    expect(fundBalance(movementsWithOutTransfer, 'cash') - 45_000).toBe(cashWith);
    expect(fundBalance(movementsWithOutTransfer, 'account') + 45_000).toBe(accountWith);
  });
  it('رصيد سالب ممكن، والقاعدة نفسها تحسبه (اختبار على بيانات مُركّبة)', () => {
    // الحالة الصعبة (w.negative_box) تختبر على مجموع حركات سلبي — القاعدة
    // نفسها (الأرصدة = مجموع الحركات) هي ما ينتج السالب.
    const synthetic = [
      { id: 'س1', op: 'sale', date: '2026-11-27', time: '09:00', type: 'in', fund: 'account', amount: 10_000, party: null, note: '', saved: true },
      { id: 'س2', op: 'expense', date: '2026-11-27', time: '10:00', type: 'out', fund: 'account', amount: 15_000, party: null, note: '', saved: true },
    ] as const;
    expect(fundBalance(synthetic, 'account')).toBe(-5_000);
  });
  it('C-02/C-03 «آخر صندوق استُخدم»: أحدث حركة محفوظة، والتحويل بوجهته، والمسودة تُتجاوز، ولا شيء ← نقد', () => {
    expect(lastUsedFund(MOVEMENTS)).toBe('account'); // ح20 (أخيرة البذرة) من الحساب
    // تحويل أخير ← صندوق الوجهة (إليه استقر المال)
    const withTransferLast = [...MOVEMENTS.filter((m) => m.saved), { id: 'س9', op: 'transfer', date: '2026-11-28', time: '09:00', type: 'transfer', from: 'account', to: 'cash', amount: 5_000, party: null, note: '', saved: true }] as const;
    expect(lastUsedFund(withTransferLast)).toBe('cash');
    // مسودة غير محفوظة في الآخر تُتجاوز — الافتراضي يبقى آخر محفوظة
    const withDraftLast = [...withTransferLast, { id: 'س10', op: 'sale', date: '2026-11-28', time: '10:00', type: 'in', fund: 'account', amount: 1_000, party: null, note: '', saved: false }] as const;
    expect(lastUsedFund(withDraftLast)).toBe('cash'); // المسودة (حساب) لا تُحتسب
    // لا حركات أصلًا ← نقد
    expect(lastUsedFund([])).toBe('cash');
  });
});

describe('SA2 · الإجمالي والتاريخ المثبت', () => {
  it('the total across the two boxes is 2.271.750 د', () => {
    expect(totalBalance(MOVEMENTS)).toBe(FILS.total);
  });
  it('the simulation date is fixed at Friday 27/11/2026', () => {
    expect(SIM_TODAY).toBe('2026-11-27');
    expect(new Date(`${SIM_TODAY}T12:00:00Z`).getUTCDay()).toBe(5); // Friday
    expect(WEEK_START).toBe('2026-11-22'); // Sunday, weekStart = 0
    expect(WEEK_END).toBe('2026-11-28');
  });
});

describe('SA2 · the unsaved draft never counts', () => {
  it('the draft is out, cash, 7 د, «رول طباعة UV DTF — تجربة», and saved = false', () => {
    const draft = MOVEMENTS.find((m) => !m.saved)!;
    expect(draft.type).toBe('out');
    expect(draft.fund).toBe('cash');
    expect(draft.amount).toBe(7_000);
    expect(draft.note).toBe('رول طباعة UV DTF — تجربة');
  });
  it('removing it changes no balance (it was never inside)', () => {
    const without = MOVEMENTS.filter((m) => m.saved);
    expect(fundBalance(without, 'cash')).toBe(FILS.cash);
    expect(totalBalance(without)).toBe(FILS.total);
  });
});

describe('SA2 · §5.2.3 reference values', () => {
  it('this week (22–27/11) income is 409.750 د from 7 movements', () => {
    const r = incomeBetween(MOVEMENTS, WEEK_START, SIM_TODAY);
    expect(r.total).toBe(FILS.weekIn);
    expect(r.count).toBe(FILS.weekInCount);
  });
  it('last week (15–21/11) income is 310.750 د, so the diff is +32%', () => {
    const r = incomeBetween(MOVEMENTS, PREV_WEEK_START, PREV_WEEK_END);
    expect(r.total).toBe(FILS.prevWeekIn);
    const diff = (FILS.weekIn - FILS.prevWeekIn) / FILS.prevWeekIn;
    expect(Math.round(diff * 100)).toBe(32);
  });
  it('this week spending is 92.500 د from 5 movements', () => {
    const r = outBetween(MOVEMENTS, WEEK_START, SIM_TODAY);
    expect(r.total).toBe(FILS.weekOut);
    expect(r.count).toBe(FILS.weekOutCount);
  });
  it('daily income: Sun 30, Mon 2.250, Tue 0, Wed 150, Thu 175, Fri 52.500', () => {
    expect(incomeByDay(MOVEMENTS).map((d) => d.total)).toEqual([
      30_000,
      2_250,
      0,
      150_000,
      175_000,
      52_500,
    ]);
  });
  it('end-of-day totals: 1.954.500 1.961.500 1.918.750 1.918.750 2.068.750 2.240.750 2.271.750', () => {
    expect(endOfDayBalances(MOVEMENTS).map((d) => d.balance)).toEqual([
      1_954_500,
      1_961_500,
      1_918_750,
      1_918_750,
      2_068_750,
      2_240_750,
      2_271_750,
    ]);
  });
  it('November: income 1,170.500 د, spending 460 د from 8 movements', () => {
    const m = monthStats(MOVEMENTS);
    expect(m.income).toBe(FILS.monthIn);
    expect(m.out).toBe(FILS.monthOut);
    expect(m.outCount).toBe(FILS.monthOutCount);
  });
  it('top payer: رنا العبادي 1080 د from ح1 ح1ب ح7 ح10 ح16 (conf91 ج2: قبضا 1180/1186 المكتملين)', () => {
    const top = partyIncomeTotals(MOVEMENTS)[0];
    expect(top.party).toBe('رنا العبادي');
    expect(top.total).toBe(1_080_000);
    expect(top.movements).toEqual(['ح1', 'ح1ب', 'ح7', 'ح10', 'ح16']);
    expect(partyIncomeTotals(MOVEMENTS).map((p) => p.total)).toEqual([1_080_000, 327_500, 295_750]);
  });
});

describe('SA2 · أنواع العمليات على الصفوف (§3)', () => {
  it('كل حركة تحمل ورد مانج، والصفوف المجمّعة كما في R-28', () => {
    expect(MOVEMENTS.find((m) => m.id === 'ح1')!.op).toBe('deliver'); // تسليم طقم العرس كاملاً
    expect(MOVEMENTS.find((m) => m.id === 'ح15')!.op).toBe('deliver'); // تسليم مع تحصيل ← تسليم
    expect(MOVEMENTS.find((m) => m.id === 'ح5')!.op).toBe('prepayment');
    expect(MOVEMENTS.find((m) => m.id === 'ح10')!.op).toBe('collect');
    expect(MOVEMENTS.find((m) => m.id === 'ح13')!.op).toBe('collect');
    expect(MOVEMENTS.find((m) => m.id === 'ح14')!.op).toBe('saleDeliveryCost');
    expect(MOVEMENTS.find((m) => m.id === 'ح16')!.op).toBe('prepayment');
    expect(MOVEMENTS.find((m) => m.id === 'ح19')!.op).toBe('prepayment');
    expect(MOVEMENTS.find((m) => m.id === 'ح21')!.op).toBe('transfer');
    expect(MOVEMENT_OP_WORDS.sale).toBe('بيع أو طلب');
    expect(MOVEMENT_OP_WORDS.expense).toBe('مصروف أو شراء');
  });
  it('تصنيفات المصروف من §10.2 فقط، وتوصيل طلب من الطلب', () => {
    expect(MOVEMENTS.find((m) => m.id === 'ح2')!.category).toBe('materials_packaging');
    expect(MOVEMENTS.find((m) => m.id === 'ح4')!.category).toBe('utilities');
    expect(MOVEMENTS.find((m) => m.id === 'ح12')!.category).toBe('tools');
    expect(MOVEMENTS.find((m) => m.id === 'ح14')!.category).toBe('sale_delivery');
  });
});

describe('SA2 · المستحقات والالتزامات بأنواعها السبعة وعمرها (أ5/ب7)', () => {
  it('لك 257.500 د من 3 عملاء، وعليك 1,472 د من 4 أطراف', () => {
    const s = debtsSummary(DEBTS);
    expect(s.forYou).toBe(FILS.forYou);
    expect(s.forYouParties).toBe(3);
    expect(s.againstYou).toBe(FILS.againstYou);
    expect(s.againstYouParties).toBe(4);
  });
  it('الأنواع السبعة كلها موجودة في البيانات', () => {
    const kinds = new Set(DEBTS.map((d) => d.kind));
    expect(kinds).toEqual(new Set(['saleRemainder', 'priorReceivable', 'loan', 'supplier', 'priorPayable', 'borrowed', 'customerRefund']));
  });
  it('د1: سلمى متبقٍ على طلب، د2 متأخر مستحق سابق، د4 سُدّد', () => {
    expect(DEBTS.find((d) => d.id === 'د1')!.remaining).toBe(187_500);
    expect(DEBTS.find((d) => d.id === 'د1')!.kind).toBe('saleRemainder');
    expect(DEBTS.find((d) => d.id === 'د2')!.overdue).toBe(true);
    expect(DEBTS.find((d) => d.id === 'د2')!.kind).toBe('priorReceivable');
    expect(DEBTS.find((d) => d.id === 'د4')!.settled).toBe(true);
  });
  it('العمر بقواعد R-19 حرفيًا على بيانات التجربة', () => {
    // د2 since 25/11 → يومان; د5 since 13/11 → 14 يومًا ← أسبوعين;
    // د3 since 15/11 → 12 يومًا ← منذ 12 يوماً; د6 منذ 28/10 → 30 ← 4 أسابيع
    expect(debtAgeWord('2026-11-25')).toBe('منذ يومين');
    expect(debtAgeWord('2026-11-13')).toBe('منذ أسبوعين');
    expect(debtAgeWord('2026-11-15')).toBe('منذ 12 يوماً');
    expect(debtAgeWord('2026-10-28')).toBe('منذ 4 أسابيع');
    // حواف R-19 كاملة على تواريخ مُركّبة:
    expect(debtAgeWord('2026-11-27')).toBe('اليوم');
    expect(debtAgeWord('2026-11-26')).toBe('منذ يوم');
    expect(debtAgeWord('2026-11-20')).toBe('منذ 7 أيام');
    expect(debtAgeWord('2026-10-02')).toBe('منذ شهر'); // 56 يومًا ← شهر
    expect(debtAgeWord('2026-09-02')).toBe('منذ شهرين'); // 86 ← شهرين
  });
});

describe('SA2 · المدفوع والربح المتوقع للطلبات (أ9)', () => {
  it('المدفوع = القبض وحده: الدفعة المقدمة + التحصيلات − ما رُدّ (conf90 ج1-2 — حركة التسليم إيراد لا قبض)', () => {
    const o1172 = ORDERS.find((o) => o.id === '1172')!;
    expect(orderPaid(o1172, MOVEMENTS)).toBe(150_000); // ح13 تحصيل
    const o1195 = ORDERS.find((o) => o.id === '1195')!;
    expect(orderPaid(o1195, MOVEMENTS)).toBe(40_000); // ح19 الدفعة المقدمة
    const o1186 = ORDERS.find((o) => o.id === '1186')!;
    // conf91 ج2: 1186 «مكتمل» وله قبض تاريخي كامل (ح15ب، أكتوبر)
    // فالمدفوع = السعر (تسليم ح15 إيراد لا يُحسب قبضًا).
    expect(orderPaid(o1186, MOVEMENTS)).toBe(85_000);
  });
  it('الربح المتوقع = السعر − التكلفة حين يعرفان', () => {
    expect(orderExpectedProfit(ORDERS.find((o) => o.id === '1175')!)).toBe(20_000);
    expect(orderExpectedProfit(ORDERS.find((o) => o.id === '1198')!)).toBe(21_600);
    expect(orderExpectedProfit(ORDERS.find((o) => o.id === '1190')!)).toBeNull(); // لا سعر
  });
  it('الطلبات ببنود: منتج وكمية بكسور ووحدة وسعر', () => {
    const o1207 = ORDERS.find((o) => o.id === '1207')!;
    expect(o1207.lines![0]!.qty).toBe(12.5); // الكسور
    expect(o1207.lines![0]!.unit).toBe('متر');
    expect(o1207.prepaid).toBe(12_000); // دفعتها المقدمة (تُردّ — د8)
    expect(ORDERS.find((o) => o.id === '1195')!.lines![0]!.price).toBe(1_500);
  });
});

describe('SA2 · الطلبات بحالاتها الخمس (أ1/§4.1)', () => {
  it('38 workshop order (12 أصل + 15 طلباً يوم 2026-12-01 + 11 كثافة اليوم 27/11)؛ 1190 مجدول ببيانات غير مكتملة', () => {
    expect(ORDERS.filter((o) => o.project === 'yasmine')).toHaveLength(38);
    // كثافة اليوم (أمر المالك 26/12/2026): الجمعة 2026-11-27 — اليوم
    // الحالي صار فيه 13 طلباً (2 أصل + 11 جديداً مجدولاً بلا linked*)
    // فتبقى المطابقة وأرصدة الصناديق كما هي.
    const today = ORDERS.filter((o) => o.project === 'yasmine' && o.dueDate === '2026-11-27');
    expect(today).toHaveLength(13);
    expect(today.every((o) => o.status === 'scheduled')).toBe(true);
    // يوم الـ15 طلباً (الوكيل الرابع، طلب المالك): الثلاثاء 2026-12-01،
    // مستقبلي نسبة إلى SIM_TODAY فلا يكسر «لا يوجد متأخر» أدناه.
    const day = ORDERS.filter((o) => o.project === 'yasmine' && o.dueDate === '2026-12-01');
    expect(day).toHaveLength(15);
    expect(day.every((o) => o.status === 'scheduled')).toBe(true);
    // عناوين المنتج أولاً (القرار 83): العنوان هو ما يبيعه المشروع —
    // اسم المنتج مع «× ن» عند تكرار القطع، ولا يحمل اسم المستفيد.
    expect(day.every((o) => o.content.replace(/ × \d+/u, '') === o.lines![0]!.product)).toBe(true);
    expect(day.every((o) => !o.content.includes(o.customer))).toBe(true);
    const incomplete = ORDERS.find((o) => o.id === '1190')!;
    expect(incomplete.status).toBe('scheduled');
    expect(incomplete.price).toBeNull();
    expect(incomplete.dueDate).toBeNull();
    expect(incomplete.missing).toEqual(['السعر', 'الموعد']);
  });
  it('1172 مُسلّم – بانتظار الدفع، و1175 مجدول، و1180/1186 مكتملان، و1207 ملغى', () => {
    expect(ORDERS.find((o) => o.id === '1172')!.status).toBe('deliveredUnpaid');
    expect(ORDERS.find((o) => o.id === '1175')!.status).toBe('scheduled');
    expect(ORDERS.find((o) => o.id === '1180')!.status).toBe('completed');
    expect(ORDERS.find((o) => o.id === '1186')!.status).toBe('completed');
    expect(ORDERS.find((o) => o.id === '1207')!.status).toBe('cancelled');
  });
  it('«متأخر» مشتق لا يُخزّن: مجدول تاريخه مضى', () => {
    // لا يوجد في بيانات التجربة طلب متأخر — الاشتقاق يُختبر على حالة مُركّبة:
    expect(orderStatusOf({ status: 'scheduled', dueDate: '2026-11-25' })).toBe('overdue');
    expect(orderStatusOf({ status: 'scheduled', dueDate: '2026-11-28' })).toBe('scheduled');
    expect(orderStatusOf({ status: 'deliveredUnpaid', dueDate: '2026-11-20' })).toBe('deliveredUnpaid');
    expect(ORDERS.every((o) => o.status !== 'overdue')).toBe(true);
  });
  it('week items: Thu 26 one, Fri 27 thirteen (كثافة اليوم), Sat 28 two', () => {
    const byDate = (d: string) => ORDERS.filter((o) => o.project === 'yasmine' && o.dueDate === d);
    expect(byDate('2026-11-26')).toHaveLength(1);
    expect(byDate('2026-11-27')).toHaveLength(13);
    expect(byDate('2026-11-28')).toHaveLength(2);
  });
});

describe('SA2 · the market shows 5 listings', () => {
  it('visible: ع1 ع2 ع4 ع6 ع7; ع3 ع5 ع8 hidden', () => {
    const ids = visibleListings(LISTINGS).map((l) => l.id);
    expect(ids).toEqual(['ع1', 'ع2', 'ع4', 'ع6', 'ع7']);
  });
  it('ع2 carries the three price tiers', () => {
    const t = LISTINGS.find((l) => l.id === 'ع2')!.tiers!;
    expect(t.map((x) => x.price)).toEqual([2_500, 2_250, 2_000]);
    expect(t[2].max).toBeNull();
  });
  it('ع4 is approved with a 2.750 edit under review; ع5 rejected', () => {
    const p4 = LISTINGS.find((l) => l.id === 'ع4')!;
    expect(p4.status).toBe('approvedWithEdit');
    expect(p4.editedPrice).toBe(2_750);
    const p5 = LISTINGS.find((l) => l.id === 'ع5')!;
    expect(p5.status).toBe('rejected');
    expect(p5.rejectReason).toBe('الصور غير واضحة');
  });
});

describe('جولة المستخدم · the data is one coherent life across roles', () => {
  it('every movement link lands on an existing object', () => {
    for (const m of MOVEMENTS) {
      if (m.linkedOrderId) expect(ORDERS.some((o) => o.id === m.linkedOrderId)).toBe(true);
      if (m.linkedDebtId) expect(DEBTS.some((d) => d.id === m.linkedDebtId)).toBe(true);
      if (m.linkedDeliveryId) expect(DELIVERIES.some((d) => d.id === m.linkedDeliveryId)).toBe(true);
    }
  });
  it('every order and debt link lands on existing objects', () => {
    for (const o of ORDERS) {
      if (o.linkedDebtId) expect(DEBTS.some((d) => d.id === o.linkedDebtId)).toBe(true);
      if (o.linkedMovementId) expect(MOVEMENTS.some((m) => m.id === o.linkedMovementId)).toBe(true);
      if (o.linkedDeliveryId) expect(DELIVERIES.some((d) => d.id === o.linkedDeliveryId)).toBe(true);
    }
    for (const d of DEBTS) {
      if (d.linkedOrderId) expect(ORDERS.some((o) => o.id === d.linkedOrderId)).toBe(true);
      if (d.paidByMovement) expect(MOVEMENTS.some((m) => m.id === d.paidByMovement)).toBe(true);
    }
  });
  it('the review queue refs all resolve, and ع4 edit matches its own data', () => {
    for (const r of REVIEW_QUEUE) {
      if (r.kind === 'driver') expect(DRIVERS.some((d) => d.id === r.ref)).toBe(true);
      else expect(LISTINGS.some((l) => l.id === r.ref)).toBe(true);
    }
    const p4 = LISTINGS.find((l) => l.id === 'ع4')!;
    expect(p4.status).toBe('approvedWithEdit');
    expect(p4.editedPrice).toBeLessThan(p4.price!);
    for (const r of REPORTS_QUEUE) expect(LISTINGS.find((l) => l.id === r.ref)?.reports?.length).toBe(3);
  });
  it('the driver ت4 belongs to a real second owner (صالون لمسة)', () => {
    const t4 = DELIVERIES.find((d) => d.id === 'ت4')!;
    expect(t4.owner).toBe('صالون لمسة');
    expect(OTHER_PARTIES.salonLamsa).toBe('صالون لمسة');
  });
  it('the §5.1 buyer market stays 5 listings', () => {
    expect(visibleListings(LISTINGS).map((l) => l.id)).toEqual(['ع1', 'ع2', 'ع4', 'ع6', 'ع7']);
  });
  it('the hard cases exist: a long name, a negative rule, a missing value, a big amount', () => {
    // القرار 92: مورد Zman الطويل في الحركات والديون، وطول سوق المورّدين
    // الآخرين (الخطيب) في إعلانات السوق وحدها.
    const long = 'معمل النور للشمع الخام والفتائل والعطور';
    expect(MOVEMENTS.some((m) => m.party === long)).toBe(true);
    expect(DEBTS.some((d) => d.party === long && d.side === 'againstYou')).toBe(true);
    expect(LISTINGS.some((l) => l.supplier === 'مؤسسة الخطيب للأقمشة والأستك')).toBe(true);
    // السالب: القاعدة (الأرصدة = مجموع الحركات) تنتجه حين يكون المجموع سالبًا
    // — بيانات التجربة صندوقان موجبان، فالصعب يُختبر على مجموع مُركّب (فوق).
    // مفقود «—»: طلب بلا سعر
    expect(ORDERS.some((o) => o.price === null)).toBe(true);
    // كبير: 450 د (توزيعة العرس) و1,280 د (فاتورة معمل النور)
    expect(MOVEMENTS.some((m) => m.amount === 450_000)).toBe(true);
    expect(DEBTS.some((d) => d.total === 1_280_000)).toBe(true);
  });
  it('every debt tells its story', () => {
    for (const d of DEBTS) expect(d.note?.length ?? 0).toBeGreaterThan(8);
  });
});
