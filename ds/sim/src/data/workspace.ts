/**
 * MC2 — بيانات المحاكاة وكلماتها بمانج: صندوقان «نقد» و«حساب» (أ4)،
 * حالات الطلب الخمس (أ1)، أنواع العمليات على كل حركة (§3 من مرجع النصوص)،
 * المستحقات والالتزامات بأنواعها السبعة وعمرها (أ5/ب7)، وطلبات ببنود
 * ودفعة مقدمة وتكلفة (أ9). الأرصدة = مجموع الحركات بلا ثوابت رصيد:
 * نقد 271.250 د (كما في الملحق §5.2.2 نفسه)، وحساب 324.250 د (البنكي
 * + المحفظة −3 حسب المصطلحات: «صندوق الحساب (بنك أو محفظة إلكترونية)»)،
 * والإجمالي 595.500 د كما في الملحق. النصوص محظورة الكلمات (§7):
 * لا عربون (دفعة مقدمة)، ولا دين (تحصيل/سداد)، ولا محفظة كاسم صندوق.
 * المبالغ بالفلس الصحيح؛ التواريخ ISO وتُعرض أرقامًا dd/mm/yyyy (R-21).
 */
import type { Debt, Fund, Movement, Order, SimProject } from './types';

/** §5.2.1 المشاريع والأدوار. */
export const PROJECTS: readonly SimProject[] = [
  { id: 'yasmine', name: 'ورشة الياسمين للخياطة', role: 'مالك' },
  { id: 'reef', name: 'حلويات بيت الريف', role: 'مالك' },
];

/** Suppliers/projects that appear in the market data only (§5.2.1). */
export const OTHER_PARTIES = {
  supplierArafat: 'مطبخ أم خالد',
  supplierKhatib: 'مؤسسة الخطيب للأقمشة والأستك',
  salonLamsa: 'صالون لمسة',
} as const;

/** §5.2.2 كما في مواصفة البيانات — ثلاثة صناديق (القرار 75(ج) أعاد فصل
 *  المحفظة عن الحساب): درج الكاش، والحساب، والمحفظة. الأرصدة = مجموع
 *  الحركات: درج الكاش 271.250 د، والحساب 327.250 د، والمحفظة −3 د
 *  (ح8 داخل 20 − ح9 خارج 23 — سالبة فتصطبغ بلون المشكلة في البلطة)،
 *  والإجمالي 595.500 د كما في الملحق دائماً. */
export const FUNDS: readonly Fund[] = [
  { id: 'cash', name: 'درج الكاش', kind: 'fund-cash' },
  { id: 'account', name: 'الحساب', kind: 'fund-account' },
  { id: 'wallet', name: 'المحفظة', kind: 'fund-wallet' },
];

/** §5.2.3 الحركات (ورشة الياسمين) — الحرفية كما في الجدول، وورد مانج لكل صف.
 *  ح8/ح9 كانت في المحفظة → حساب (المصطلحات: بنك أو محفظة إلكترونية = حساب).
 *
 * لوحة المؤشرات (أمر المالك 12/2026): أشهر تجريبية سابقة لتاريخ الرسوم —
 * إيرادها حركات «تسليم» بلا صندوق (قيود Q5 القديمة: الإيراد وحده،
 * التحصيل خارج الدفتر القديم)، ومصاريفها وسحوباتها صندوقية. سدّادتان
 * افتتاحيتان (ح22/ح23، بتاريخ 2025-12-01) تعادلان أثر التاريخ على
 * الصندوقين بالضبط: صافي سدّادتي التاريخ + آثاره صفر، فلا يتغير أي رصيد
 * ولا مستحق ولا رقم معروض اليوم (نافذة خط الرصيد الثابتة في نوفمبر
 * تبقى بأرقامها نفسها)، وتبقى بيانات المالك المحفوظة من نسخة سابقة
 * تُقرأ كما هي (التاريخ إضافة بيانات لا تغيير مخطط). المحفظة بلا تاريخ
 * ولا سدّاد — رصيدها من ح8/ح9 وحدهما كما كان. */
export const MOVEMENTS: readonly Movement[] = [
  // ── السدّادتان الافتتاحيتان: صافي التاريخ على كل صندوق (بالفلس) ──
  { id: 'ح22', op: 'opening', date: '2025-12-01', time: '09:00', type: 'in', fund: 'cash', amount: 1418000, party: null, note: 'الرصيد الافتتاحي — درج الكاش قبل استخدام النظام', saved: true },
  { id: 'ح23', op: 'opening', date: '2025-12-01', time: '09:05', type: 'in', fund: 'account', amount: 1280000, party: null, note: 'الرصيد الافتتاحي — الحساب قبل استخدام النظام', saved: true },
  // ── 12/2025: ربح 170.000 د ──
  { id: 'ح24', op: 'deliver', date: '2025-12-08', time: '15:40', type: 'in', amount: 380000, party: null, note: 'تسليم — إيراد · معاطف شتوية دفعة أولى', saved: true },
  { id: 'ح25', op: 'expense', category: 'materials_packaging', date: '2025-12-10', time: '11:15', type: 'out', fund: 'cash', amount: 150000, party: 'مؤسسة الخطيب للأقمشة والأستك', note: 'قماش صوف وقماش قطن — دفعة الشتاء', saved: true },
  { id: 'ح26', op: 'expense', category: 'rent', date: '2025-12-31', time: '10:00', type: 'out', fund: 'account', amount: 60000, party: null, note: 'إيجار الورشة — كانون الأول', saved: true },
  // ── 01/2026: ربح 202.500 د ──
  { id: 'ح27', op: 'deliver', date: '2026-01-09', time: '16:20', type: 'in', amount: 420000, party: null, note: 'تسليم — إيراد · أطقم أعراس نهاية السنة', saved: true },
  { id: 'ح28', op: 'expense', category: 'materials_packaging', date: '2026-01-14', time: '12:30', type: 'out', fund: 'account', amount: 180000, party: 'مؤسسة الخطيب للأقمشة والأستك', note: 'ساتان ودانتيلة — فواتير كانون الثاني', saved: true },
  { id: 'ح29', op: 'expense', category: 'gas', date: '2026-01-20', time: '09:45', type: 'out', fund: 'cash', amount: 25000, party: null, note: 'اسطوانة غاز للتسخين', saved: true },
  { id: 'ح30', op: 'expense', category: 'utilities', date: '2026-01-31', time: '14:10', type: 'out', fund: 'cash', amount: 12500, party: null, note: 'فاتورة كهرباء ومياه — كانون الثاني', saved: true },
  // ── 02/2026: ربح 75.000 د ──
  { id: 'ح31', op: 'deliver', date: '2026-02-05', time: '13:35', type: 'in', amount: 350000, party: null, note: 'تسليم — إيراد · فساتين سواريه', saved: true },
  { id: 'ح32', op: 'expense', category: 'materials_packaging', date: '2026-02-12', time: '10:50', type: 'out', fund: 'cash', amount: 200000, party: 'مؤسسة الخطيب للأقمشة والأستك', note: 'خميط وأزرار وتغليف', saved: true },
  { id: 'ح33', op: 'expense', category: 'ads', date: '2026-02-15', time: '17:00', type: 'out', fund: 'cash', amount: 15000, party: null, note: 'إعلان ورشة على صفحة الحي', saved: true },
  { id: 'ح34', op: 'expense', category: 'rent', date: '2026-02-28', time: '10:00', type: 'out', fund: 'account', amount: 60000, party: null, note: 'إيجار الورشة — شباط', saved: true },
  // ── 03/2026: ربح 49.500 د ──
  { id: 'ح35', op: 'deliver', date: '2026-03-04', time: '12:10', type: 'in', amount: 300000, party: null, note: 'تسليم — إيراد · بدلات ربيعية', saved: true },
  { id: 'ح36', op: 'expense', category: 'materials_packaging', date: '2026-03-10', time: '15:25', type: 'out', fund: 'account', amount: 190000, party: 'مؤسسة الخطيب للأقمشة والأستك', note: 'أقمشة قطنية — دفعة الربيع', saved: true },
  { id: 'ح37', op: 'expense', category: 'tools', date: '2026-03-22', time: '11:40', type: 'out', fund: 'cash', amount: 48000, party: null, note: 'مقص احتياطي ومكانس فرش', saved: true },
  { id: 'ح38', op: 'expense', category: 'utilities', date: '2026-03-31', time: '14:05', type: 'out', fund: 'cash', amount: 12500, party: null, note: 'فاتورة كهرباء ومياه — آذار', saved: true },
  // ── 04/2026: ربح 10.000 د ──
  { id: 'ح39', op: 'deliver', date: '2026-04-02', time: '14:55', type: 'in', amount: 260000, party: null, note: 'تسليم — إيراد · ستائر ومرايل', saved: true },
  { id: 'ح40', op: 'expense', category: 'materials_packaging', date: '2026-04-09', time: '10:15', type: 'out', fund: 'cash', amount: 220000, party: 'مؤسسة الخطيب للأقمشة والأستك', note: 'أقمشة كتان — استعدادات أعراس الصيف', saved: true },
  { id: 'ح41', op: 'expense', category: 'gas', date: '2026-04-19', time: '09:30', type: 'out', fund: 'cash', amount: 30000, party: null, note: 'غاز — بدء التشغيل الكثيف للمكائن', saved: true },
  // ── 05/2026: ربح 80.000 د (فيها معدات 90.000) ──
  { id: 'ح42', op: 'deliver', date: '2026-05-06', time: '16:45', type: 'in', amount: 410000, party: null, note: 'تسليم — إيراد · تخريجات وأطقم', saved: true },
  { id: 'ح43', op: 'expense', category: 'materials_packaging', date: '2026-05-11', time: '11:20', type: 'out', fund: 'account', amount: 240000, party: 'مؤسسة الخطيب للأقمشة والأستك', note: 'ساتان وترتر — موسم الأعراس', saved: true },
  { id: 'ح44', op: 'expense', category: 'equipment', date: '2026-05-18', time: '13:05', type: 'out', fund: 'cash', amount: 90000, party: null, note: 'مكينة حياية جديدة — القسط الأول', saved: true },
  // ── 06/2026: خسارة 102.500 د ──
  { id: 'ح45', op: 'deliver', date: '2026-06-03', time: '15:10', type: 'in', amount: 180000, party: null, note: 'تسليم — إيراد · تعديلات صيفية', saved: true },
  { id: 'ح46', op: 'expense', category: 'materials_packaging', date: '2026-06-08', time: '10:40', type: 'out', fund: 'cash', amount: 210000, party: 'مؤسسة الخطيب للأقمشة والأستك', note: 'أقمشة خفيفة — دفعة حزيران', saved: true },
  { id: 'ح47', op: 'expense', category: 'rent', date: '2026-06-30', time: '10:00', type: 'out', fund: 'account', amount: 60000, party: null, note: 'إيجار الورشة — حزيران', saved: true },
  { id: 'ح48', op: 'expense', category: 'utilities', date: '2026-06-30', time: '14:20', type: 'out', fund: 'cash', amount: 12500, party: null, note: 'فاتورة كهرباء ومياه — حزيران', saved: true },
  // ── 07/2026: ربح 240.000 د ──
  { id: 'ح49', op: 'deliver', date: '2026-07-02', time: '17:15', type: 'in', amount: 520000, party: null, note: 'تسليم — إيراد · أطقم أعراس الصيف', saved: true },
  { id: 'ح50', op: 'expense', category: 'materials_packaging', date: '2026-07-09', time: '11:55', type: 'out', fund: 'cash', amount: 260000, party: 'مؤسسة الخطيب للأقمشة والأستك', note: 'ساتان وحرير — ذروة الموسم', saved: true },
  { id: 'ح51', op: 'expense', category: 'ads', date: '2026-07-14', time: '16:30', type: 'out', fund: 'account', amount: 20000, party: null, note: 'إعلانات تموز — لوحات الطريق', saved: true },
  // ── 08/2026: ربح 300.000 د ──
  { id: 'ح52', op: 'deliver', date: '2026-08-05', time: '12:25', type: 'in', amount: 610000, party: null, note: 'تسليم — إيراد · تخريجات آب', saved: true },
  { id: 'ح53', op: 'expense', category: 'materials_packaging', date: '2026-08-12', time: '10:35', type: 'out', fund: 'cash', amount: 310000, party: 'مؤسسة الخطيب للأقمشة والأستك', note: 'أقمشة أعراس — دفعة آب', saved: true },
  { id: 'ح54', op: 'withdraw', date: '2026-08-20', time: '18:00', type: 'out', fund: 'cash', amount: 150000, party: null, note: 'سحب شخصي — مساعدة أهل البيت', saved: true },
  // ── 09/2026: ربح 187.500 د ──
  { id: 'ح55', op: 'deliver', date: '2026-09-03', time: '15:50', type: 'in', amount: 450000, party: null, note: 'تسليم — إيراد · فساتين أيلول', saved: true },
  { id: 'ح56', op: 'expense', category: 'materials_packaging', date: '2026-09-10', time: '11:05', type: 'out', fund: 'account', amount: 250000, party: 'مؤسسة الخطيب للأقمشة والأستك', note: 'أقمشة خريفية', saved: true },
  { id: 'ح57', op: 'expense', category: 'utilities', date: '2026-09-21', time: '14:15', type: 'out', fund: 'cash', amount: 12500, party: null, note: 'فاتورة كهرباء ومياه — أيلول', saved: true },
  { id: 'ح58', op: 'withdraw', date: '2026-09-25', time: '17:40', type: 'out', fund: 'account', amount: 120000, party: null, note: 'سحب شخصي — مصاريف المدارس', saved: true },
  // ── 10/2026 (حتى 10-19، خارج نافذة خط الرصيد الثابتة): ربح 135.000 د ──
  { id: 'ح59', op: 'deliver', date: '2026-10-07', time: '13:45', type: 'in', amount: 330000, party: null, note: 'تسليم — إيراد · معاطف أول الخريف', saved: true },
  { id: 'ح60', op: 'expense', category: 'materials_packaging', date: '2026-10-13', time: '10:25', type: 'out', fund: 'cash', amount: 170000, party: 'مؤسسة الخطيب للأقمشة والأستك', note: 'صوف وقماش مطر', saved: true },
  { id: 'ح61', op: 'expense', category: 'gas', date: '2026-10-18', time: '09:20', type: 'out', fund: 'cash', amount: 25000, party: null, note: 'اسطوانة غاز', saved: true },
  { id: 'ح62', op: 'withdraw', date: '2026-10-19', time: '16:10', type: 'out', fund: 'account', amount: 100000, party: null, note: 'سحب شخصي', saved: true },
  { id: 'ح1', op: 'deliver', date: '2026-11-14', time: '11:20', type: 'in', fund: 'account', amount: 450000, party: 'رنا العبادي', note: 'طقم عرس · طلب 1180', linkedOrderId: '1180', saved: true },
  { id: 'ح1ب', op: 'collect', date: '2026-10-16', time: '10:00', type: 'in', fund: 'cash', amount: 450000, party: 'رنا العبادي', note: 'تحصيل كامل · طلب 1180', linkedOrderId: '1180', saved: true },
  { id: 'ح15ب', op: 'collect', date: '2026-10-28', time: '09:30', type: 'in', fund: 'cash', amount: 85000, party: 'خالد الزعبي', note: 'تحصيل كامل · طلب 1186', linkedOrderId: '1186', saved: true },
  { id: 'ح2', op: 'expense', category: 'materials_packaging', date: '2026-11-15', time: '13:05', type: 'out', fund: 'account', amount: 320000, party: 'مؤسسة الخطيب للأقمشة والأستك', note: 'قماش ساتان أبيض — 8 لفات لفساتين الخطوبة', saved: true },
  { id: 'ح3', op: 'sale', date: '2026-11-17', time: '17:40', type: 'in', fund: 'cash', amount: 85000, party: 'خالد الزعبي', note: 'تقصير بدلة رجالية — قص وتشكيل', saved: true },
  { id: 'ح4', op: 'expense', category: 'utilities', date: '2026-11-18', time: '10:15', type: 'out', fund: 'cash', amount: 12500, party: null, note: 'فاتورة كهرباء تشرين الثاني', saved: true },
  { id: 'ح5', op: 'prepayment', date: '2026-11-19', time: '12:30', type: 'in', fund: 'account', amount: 145750, party: 'سلمى الحوراني', note: 'فستان خطوبة — الدفعة الثانية', saved: true },
  { id: 'ح6', op: 'expense', category: 'materials_packaging', date: '2026-11-20', time: '09:50', type: 'out', fund: 'cash', amount: 35000, party: 'أبو محمد (بقالة النور)', note: 'مستلزمات خياطة — خرز ومشابك وبربلة', saved: true },
  { id: 'ح7', op: 'sale', date: '2026-11-21', time: '16:10', type: 'in', fund: 'cash', amount: 60000, party: 'رنا العبادي', note: 'تعديل فستان — تشكيل عند الكتف', saved: true },
  { id: 'ح8', op: 'sale', date: '2026-11-21', time: '18:30', type: 'in', fund: 'wallet', amount: 20000, party: 'خالد الزعبي', note: 'قميص — تسليم يد', saved: true },
  { id: 'ح9', op: 'expense', category: 'transport', date: '2026-11-22', time: '11:00', type: 'out', fund: 'wallet', amount: 23000, party: null, note: 'توصيل قماش للمتعاونة — من المحفظة', saved: true },
  { id: 'ح10', op: 'collect', date: '2026-11-22', time: '14:45', type: 'in', fund: 'account', amount: 30000, party: 'رنا العبادي', note: 'تحصيل — الجزء الثاني', linkedDebtId: 'د4', saved: true },
  { id: 'ح11', op: 'sale', date: '2026-11-23', time: '10:05', type: 'in', fund: 'cash', amount: 2250, party: null, note: 'خيط حرير وأزرار صدف', saved: true },
  { id: 'ح12', op: 'expense', category: 'tools', date: '2026-11-23', time: '15:20', type: 'out', fund: 'account', amount: 45000, party: null, note: 'صيانة مكينة التطريز — الفني من الشميساني', saved: true },
  { id: 'ح13', op: 'collect', date: '2026-11-25', time: '13:00', type: 'in', fund: 'cash', amount: 35000, party: 'سلمى الحوراني', note: 'تحصيل · طلب 1172', linkedOrderId: '1172', linkedDebtId: 'د1', saved: true },
  { id: 'ح14', op: 'saleDeliveryCost', category: 'sale_delivery', date: '2026-11-26', time: '17:30', type: 'out', fund: 'cash', amount: 3000, party: 'عمر الزعبي', note: 'توصيل طلب 1186', linkedDeliveryId: 'ت2', linkedOrderId: '1186', saved: true },
  { id: 'ح15', op: 'deliver', date: '2026-11-26', time: '17:35', type: 'in', fund: 'cash', amount: 85000, party: 'خالد الزعبي', note: 'تسليم طلب 1186', linkedOrderId: '1186', saved: true },
  { id: 'ح16', op: 'prepayment', date: '2026-11-26', time: '19:10', type: 'in', fund: 'cash', amount: 90000, party: 'رنا العبادي', note: 'فستان سهرة — دفعة مقدمة', saved: true },
  // The transfer comes between ح16 and ح17 in the table's own order.
  { id: 'ح21', op: 'transfer', date: '2026-11-26', time: '21:00', type: 'transfer', from: 'cash', to: 'account', amount: 45000, party: null, note: 'تحويل نهاية الأسبوع إلى الحساب', saved: true },
  { id: 'ح17', op: 'sale', date: '2026-11-27', time: '09:40', type: 'in', fund: 'cash', amount: 12500, party: 'خالد الزعبي', note: 'تعديل بنطال — جاهز نفس اليوم', saved: true },
  { id: 'ح18', op: 'expense', category: 'transport', date: '2026-11-27', time: '10:20', type: 'out', fund: 'cash', amount: 3000, party: null, note: 'مواصلات — سرفيسين للزرقاء', saved: true },
  { id: 'ح19', op: 'prepayment', date: '2026-11-27', time: '11:05', type: 'in', fund: 'account', amount: 40000, party: 'خالد الزعبي', note: 'دفعة مقدمة قميصين رسميين (الطلب 1195)', linkedOrderId: '1195', saved: true },
  { id: 'ح20', op: 'expense', category: 'materials_packaging', date: '2026-11-27', time: '12:10', type: 'out', fund: 'account', amount: 18500, party: 'مؤسسة الخطيب للأقمشة والأستك', note: 'خيوط وإبر — فاتورة الشهر', saved: true },
  // The unsaved draft: never inside any balance or sum; it shows in «يحتاجك»
  // and its dot rides the درج الكاش tile (§5.2.3).
  { id: 'draft-1', op: 'expense', category: 'materials_packaging', date: '2026-11-27', time: '12:00', type: 'out', fund: 'cash', amount: 7000, party: null, note: 'طباعة ملصق أسعار', saved: false },
];

/**
 * أ5 — المستحقات والالتزامات بأنواعها السبعة وعمرها (§4.2 + R-19).
 * since = يوم فتح الرصيد، والعمر يُحسب منه بقواعد R-19 في المحددات.
 */
export const DEBTS: readonly Debt[] = [
  { id: 'د1', kind: 'saleRemainder', since: '2026-11-20', party: 'سلمى الحوراني', side: 'forYou', total: 80000, paid: 35000, paidByMovement: 'ح13', remaining: 45000, dueDate: '2026-11-30', overdue: false, settled: false, linkedOrderId: '1172', note: 'العباءة سُلّمت 20/11 — وعدت سلمى بسداد الباقي مطلع كانون الأول' },
  { id: 'د2', kind: 'priorReceivable', since: '2026-11-25', party: 'أبو محمد (بقالة النور)', side: 'forYou', total: 12500, paid: 0, remaining: 12500, dueDate: '2026-11-25', overdue: true, settled: false, note: 'مرايل عمل لفرن محله — وعد يدفع بعد صفقة الستائر التي أُلغيت (طلب 1207)' },
  { id: 'د3', kind: 'supplier', since: '2026-11-15', party: 'مؤسسة الخطيب للأقمشة والأستك', side: 'againstYou', total: 1280000, paid: 0, remaining: 1280000, dueDate: null, overdue: false, settled: false, note: 'فاتورة قماش الشتاء — نصفها عند الاستلام ونصفها عند التسليم' },
  { id: 'د4', kind: 'priorReceivable', since: '2026-11-22', party: 'رنا العبادي', side: 'forYou', total: 30000, paid: 30000, paidByMovement: 'ح10', remaining: 0, dueDate: null, overdue: false, settled: true, note: 'سُدِّد كاملًا يوم 22/11' },
  { id: 'د5', kind: 'loan', since: '2026-11-13', party: 'خالد الزعبي', side: 'forYou', total: 25000, paid: 0, remaining: 25000, dueDate: '2026-12-01', overdue: false, settled: false, note: 'سلفة لخالد الزعبي يردّها مطلع كانون الأول' },
  { id: 'د6', kind: 'priorPayable', since: '2026-10-28', party: 'أم جهاد', side: 'againstYou', total: 30000, paid: 0, remaining: 30000, dueDate: null, overdue: false, settled: false, note: 'أجور تفصيل خارجي — سُجلت قبل استخدام النظام' },
  { id: 'د7', kind: 'borrowed', since: '2026-11-16', party: 'سامر (أخي)', side: 'againstYou', total: 150000, paid: 0, remaining: 150000, dueDate: '2026-12-20', overdue: false, settled: false, note: 'استدنتُه لتغطية فاتورة قماش الشتاء — يُسدد بعد تحصيل مستحقات كانون الأول' },
  { id: 'د8', kind: 'customerRefund', since: '2026-11-24', party: 'أبو محمد (بقالة النور)', side: 'againstYou', total: 12000, paid: 0, remaining: 12000, dueDate: null, overdue: false, settled: false, note: 'ستائر المحل أُلغيت (طلب 1207) — الدفعة المقدمة تُردّ له، وتُخصم من مرايل العمل عند التحصيل' },
];

/** §5.2.5 الطلبات (ورشة الياسمين) — الحالات الخمس وبنود كل طلب (أ9). */
export const ORDERS: readonly Order[] = [
  { id: '1172', project: 'yasmine', customer: 'سلمى الحوراني', content: 'عباءة مطرزة — خيط ذهبي', price: 80000, dueDate: '2026-11-20', time: null, durationMinutes: null, status: 'deliveredUnpaid', lines: [{ product: 'عباءة مطرزة', qty: 1, unit: 'قطعة', price: 80000 }], linkedDebtId: 'د1' },
  { id: '1175', project: 'yasmine', customer: 'سلمى الحوراني', location: { governorate: 'الزرقاء', area: 'حي معصوم', address: 'بناية 12، الطابق الثاني' }, content: 'فستان سهرة — بتالة كتف', price: 45000, dueDate: '2026-11-27', time: '16:00', durationMinutes: null, status: 'scheduled', lines: [{ product: 'فستان سهرة', qty: 1, unit: 'قطعة', price: 45000 }], cost: 25000, linkedDeliveryId: 'ت1' },
  { id: '1180', project: 'yasmine', customer: 'رنا العبادي', content: 'طقم عرس كامل — 7 قطع', price: 450000, dueDate: '2026-11-14', time: null, durationMinutes: null, status: 'completed', lines: [{ product: 'طقم عرس — 7 قطع', qty: 1, unit: 'طقم', price: 450000 }], linkedMovementId: 'ح1' },
  { id: '1186', project: 'yasmine', customer: 'خالد الزعبي', content: 'تقصير بدلة — قص وتشكيل', price: 85000, dueDate: '2026-11-26', time: '17:00', durationMinutes: null, status: 'completed', lines: [{ product: 'تقصير بدلة', qty: 1, unit: 'قطعة', price: 85000 }], linkedMovementId: 'ح15', linkedDeliveryId: 'ت2' },
  { id: '1190', project: 'yasmine', customer: 'سلمى الحوراني', location: { governorate: 'الزرقاء', area: 'حي معصوم', address: 'بناية 12، الطابق الثاني' }, content: 'تعديل فستان', price: null, dueDate: null, time: null, durationMinutes: null, status: 'scheduled', lines: [{ product: 'تعديل فستان', qty: 1, unit: 'قطعة', price: null }], missing: ['السعر', 'الموعد'] },
  { id: '1192', project: 'yasmine', customer: 'رنا العبادي', location: { governorate: 'عمّان', area: 'تلاع العلي', address: 'عمارة النخيل، الطابق الثاني' }, content: 'فستان خطوبة مقاس 38', price: 120000, dueDate: '2026-11-28', time: '10:00', durationMinutes: 30, status: 'scheduled', lines: [{ product: 'فستان خطوبة', qty: 1, unit: 'قطعة', price: 120000 }], cost: 40000 },
  { id: '1195', project: 'yasmine', customer: 'خالد الزعبي', location: { governorate: 'عمّان', area: 'طبربور', address: 'بناية 4، مقابل مدرسة النخيل' }, content: 'قميص رسمي × 2 — قماش العميل', price: 70000, dueDate: '2026-11-29', time: '12:00', durationMinutes: null, status: 'scheduled', lines: [{ product: 'قميص رسمي', qty: 2, unit: 'قطعة', price: 35000 }], cost: 8000 },
  { id: '1198', project: 'yasmine', customer: 'أبو محمد (بقالة النور)', location: { governorate: 'عمّان', area: 'ماركا الشمالية', address: 'البقالة نفسها — خلف المخبز' }, content: 'مرايل عمل × 6 — شعار المحل يُطرّز', price: 36000, dueDate: '2026-11-28', time: null, durationMinutes: null, status: 'scheduled', lines: [{ product: 'مرايل عمل', qty: 6, unit: 'قطعة', price: 6000 }], cost: 21000 },
  { id: '1203', project: 'yasmine', customer: 'خالد الزعبي', location: { governorate: 'عمّان', area: 'طبربور', address: 'بناية 4، مقابل مدرسة النخيل' }, content: 'بدلة كاملة — سواريه', price: 120000, dueDate: '2026-11-30', time: null, durationMinutes: null, status: 'scheduled', lines: [{ product: 'بدلة كاملة', qty: 1, unit: 'قطعة', price: 120000 }], cost: 55000 },
  { id: '1205', project: 'yasmine', customer: 'رنا العبادي', location: { governorate: 'عمّان', area: 'تلاع العلي', address: 'عمارة النخيل، الطابق الثاني' }, content: 'تقصير عباءة', price: 15000, dueDate: null, time: null, durationMinutes: null, status: 'scheduled', lines: [{ product: 'تقصير عباءة', qty: 1, unit: 'قطعة', price: 15000 }], reason: 'العميلة مسافرة' },
  { id: '1207', project: 'yasmine', customer: 'أبو محمد (بقالة النور)', content: 'ستائر محل', price: 60000, dueDate: null, time: null, durationMinutes: null, status: 'cancelled', lines: [{ product: 'ستائر محل', qty: 12.5, unit: 'متر', price: 4800 }], prepaid: 12000 },
  { id: '1210', project: 'yasmine', customer: 'سلمى الحوراني', location: { governorate: 'الزرقاء', area: 'حي معصوم', address: 'بناية 12، الطابق الثاني' }, content: 'جلسة قياس', price: 10000, dueDate: '2026-11-27', time: '11:00', durationMinutes: 45, status: 'scheduled', lines: [{ product: 'جلسة قياس', qty: 1, unit: 'جلسة', price: 10000 }] },
  /* الجزء 4 (الوكيل الرابع، 24/12/2026) — يوم 15 طلباً: الثلاثاء
   * 1/12/2026، مستقبلي فلا يعدّ في «متأخرة»، لا يعتمد عليه اختبار قائم،
   * وبلا أي حركة مالية مرتبطة (linked* بلا شيء) فأرقام figures.test.ts
   * كما هي. العناوين بالمنتج أولاً (القرار 83 — PRODUCT-FIRST-NAMING):
   * العنوان ما يبيعه المشروع والاسم سطر ثانوي. الأسعار فلساً كما البذرة. */
  { id: '1211', project: 'yasmine', customer: 'رنا العبادي', content: 'فستان خطوبة — ساتان أبيض', price: 95000, dueDate: '2026-12-01', time: '09:00', durationMinutes: 30, status: 'scheduled', lines: [{ product: 'فستان خطوبة — ساتان أبيض', qty: 1, unit: 'قطعة', price: 95000 }], cost: 35000 },
  { id: '1212', project: 'yasmine', customer: 'سلمى الحوراني', content: 'عباءة كاجوال — كريب أسود', price: 42000, dueDate: '2026-12-01', time: '09:30', durationMinutes: null, status: 'scheduled', lines: [{ product: 'عباءة كاجوال — كريب أسود', qty: 1, unit: 'قطعة', price: 42000 }], cost: 18000 },
  { id: '1213', project: 'yasmine', customer: 'خالد الزعبي', content: 'تعديل بنطال — تضييق أسفل', price: 8000, dueDate: '2026-12-01', time: '10:00', durationMinutes: null, status: 'scheduled', lines: [{ product: 'تعديل بنطال — تضييق أسفل', qty: 1, unit: 'قطعة', price: 8000 }] },
  { id: '1214', project: 'yasmine', customer: 'خالد الزعبي', content: 'قميص رسمي — كتان أزرق', price: 12000, dueDate: '2026-12-01', time: '10:30', durationMinutes: null, status: 'scheduled', lines: [{ product: 'قميص رسمي — كتان أزرق', qty: 1, unit: 'قطعة', price: 12000 }], cost: 5000 },
  { id: '1215', project: 'yasmine', customer: 'رنا العبادي', content: 'طقم أطفال × 2 — قطن مطبّع', price: 26000, dueDate: '2026-12-01', time: '11:00', durationMinutes: null, status: 'scheduled', lines: [{ product: 'طقم أطفال — قطن مطبّع', qty: 2, unit: 'طقم', price: 13000 }], cost: 12000 },
  { id: '1216', project: 'yasmine', customer: 'سلمى الحوراني', content: 'تقصير أكمام جاكيت صوف', price: 7000, dueDate: '2026-12-01', time: '11:30', durationMinutes: null, status: 'scheduled', lines: [{ product: 'تقصير أكمام جاكيت صوف', qty: 1, unit: 'قطعة', price: 7000 }] },
  { id: '1217', project: 'yasmine', customer: 'رنا العبادي', content: 'فستان سهرة مطرز — قصّ حر', price: 150000, dueDate: '2026-12-01', time: '12:00', durationMinutes: 45, status: 'scheduled', lines: [{ product: 'فستان سهرة مطرز — قصّ حر', qty: 1, unit: 'قطعة', price: 150000 }], cost: 60000 },
  { id: '1218', project: 'yasmine', customer: 'خالد الزعبي', content: 'سروال رياضي × 3 — مطاط خصري', price: 24000, dueDate: '2026-12-01', time: '13:00', durationMinutes: null, status: 'scheduled', lines: [{ product: 'سروال رياضي — مطاط خصري', qty: 3, unit: 'قطعة', price: 8000 }], cost: 9000 },
  { id: '1219', project: 'yasmine', customer: 'سلمى الحوراني', content: 'عباءة مطرزة — خيط ذهبي عريض', price: 88000, dueDate: '2026-12-01', time: '13:30', durationMinutes: null, status: 'scheduled', lines: [{ product: 'عباءة مطرزة — خيط ذهبي عريض', qty: 1, unit: 'قطعة', price: 88000 }], cost: 30000 },
  { id: '1220', project: 'yasmine', customer: 'أبو محمد (بقالة النور)', content: 'كوفية — هامش مخيط', price: 15000, dueDate: '2026-12-01', time: '14:00', durationMinutes: null, status: 'scheduled', lines: [{ product: 'كوفية — هامش مخيط', qty: 1, unit: 'قطعة', price: 15000 }], cost: 6000 },
  { id: '1221', project: 'yasmine', customer: 'خالد الزعبي', content: 'بدلة كلاسيكية — صوف رمادي', price: 220000, dueDate: '2026-12-01', time: '15:00', durationMinutes: 60, status: 'scheduled', lines: [{ product: 'بدلة كلاسيكية — صوف رمادي', qty: 1, unit: 'طقم', price: 220000 }], cost: 95000 },
  { id: '1222', project: 'yasmine', customer: 'رنا العبادي', content: 'تنورة ميدي — بليسيه', price: 38000, dueDate: '2026-12-01', time: '15:30', durationMinutes: null, status: 'scheduled', lines: [{ product: 'تنورة ميدي — بليسيه', qty: 1, unit: 'قطعة', price: 38000 }], cost: 15000 },
  { id: '1223', project: 'yasmine', customer: 'رنا العبادي', content: 'تعديل فستان عرس — إعادة حزام', price: 10000, dueDate: '2026-12-01', time: '16:00', durationMinutes: null, status: 'scheduled', lines: [{ product: 'تعديل فستان عرس — إعادة حزام', qty: 1, unit: 'قطعة', price: 10000 }] },
  { id: '1224', project: 'yasmine', customer: 'خالد الزعبي', content: 'قميص قطن × 2 — أبيض رسمي', price: 16000, dueDate: '2026-12-01', time: '16:30', durationMinutes: null, status: 'scheduled', lines: [{ product: 'قميص قطن — أبيض رسمي', qty: 2, unit: 'قطعة', price: 8000 }], cost: 6000 },
  { id: '1225', project: 'yasmine', customer: 'أبو محمد (بقالة النور)', content: 'مريول مطبخ × 2 — قماش مشمّع', price: 9000, dueDate: '2026-12-01', time: '17:00', durationMinutes: null, status: 'scheduled', lines: [{ product: 'مريول مطبخ — قماش مشمّع', qty: 2, unit: 'قطعة', price: 4500 }], cost: 4000 },
];

/** §5.2.5 حلويات بيت الريف (للتبديل فقط) — صندوق واحد «نقد» (أ4: بصندوق
 *  واحد يختفي الاختيار تمامًا). */
export const REEF: {
  cashBalance: number;
  movements: readonly Movement[];
  orders: readonly Order[];
} = {
  cashBalance: 170000,
  movements: [
    { id: 'ر1', op: 'prepayment', date: '2026-11-25', time: '12:00', type: 'in', fund: 'cash', amount: 120000, party: 'خالد الزعبي', note: 'كنافة نابلسية — تنفيذ طلب 2041', linkedOrderId: '2041', saved: true },
    { id: 'ر2', op: 'expense', category: 'materials_packaging', date: '2026-11-26', time: '12:00', type: 'out', fund: 'cash', amount: 35000, party: null, note: 'سكر وسمنة للمعمول', saved: true },
    { id: 'ر3', op: 'prepayment', date: '2026-11-27', time: '12:00', type: 'in', fund: 'cash', amount: 85000, party: 'رنا العبادي', note: 'معمول تمر — تنفيذ طلب 2042', linkedOrderId: '2042', saved: true },
  ],
  orders: [
    { id: '2041', project: 'reef', customer: 'خالد الزعبي', location: { governorate: 'عمّان', area: 'طبربور', address: 'بناية 4، مقابل مدرسة النخيل' }, content: 'صينية كنافة نابلسية', price: 25000, dueDate: '2026-11-28', time: '18:00', durationMinutes: null, status: 'scheduled', lines: [{ product: 'صينية كنافة', qty: 1, unit: 'صينية', price: 25000 }] },
    { id: '2042', project: 'reef', customer: 'رنا العبادي', content: 'معمول تمر 3 كغ', price: null, dueDate: null, time: null, durationMinutes: null, status: 'scheduled', lines: [{ product: 'معمول تمر', qty: 3, unit: 'كغ', price: null }], missing: ['السعر', 'الموعد'] },
  ],
};
