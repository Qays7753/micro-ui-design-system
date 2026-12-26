/**
 * MC2 — بيانات المحاكاة وكلماتها بمانج: صندوقان «نقد» و«حساب» (أ4)،
 * حالات الطلب الخمس (أ1)، أنواع العمليات على كل حركة (§3 من مرجع النصوص)،
 * المستحقات والالتزامات بأنواعها السبعة وعمرها (أ5/ب7)، وطلبات ببنود
 * ودفعة مقدمة وتكلفة (أ9). الأرصدة = مجموع الحركات بلا ثوابت رصيد:
 * درج الكاش 892_750 د، والحساب 1_379_000 د،
 * والإجمالي 2_271_750 د. النصوص محظورة الكلمات (§7):
 * لا عربون (دفعة مقدمة)، ولا دين (تحصيل/سداد)، ولا محفظة كاسم صندوق.
 * المبالغ بالفلس الصحيح؛ التواريخ ISO وتُعرض أرقامًا dd/mm/yyyy (R-21).
 *
 * القرار 92 (المالك، 25/12/2026): المشروع الأساسي هو Zman Greens —
 * مشروع منزلي يبيع توزيعات عصاريات وصباريات وشموعاً في عبوات كونكريت
 * (1.500–3.000 د للقطعة)، وحسب الطلب أشكال تغليف وطباعة UV DTF
 * واستيكرات. يحل محل «ورشة الياسمين للخياطة» (معرّف المشروع الداخلي
 * 'yasmine' باقٍ كما هو — لا يظهر للمالك). المرجع
 * docs/design-system/ZMAN-GREENS.md.
 */
import type { Debt, Fund, Movement, Order, SimProject } from './types';

/** §5.2.1 المشاريع والأدوار. */
export const PROJECTS: readonly SimProject[] = [
  { id: 'yasmine', name: 'Zman Greens', role: 'مالك' },
  { id: 'reef', name: 'حلويات بيت الريف', role: 'مالك' },
];

/** Suppliers/projects that appear in the market data only (§5.2.1). */
export const OTHER_PARTIES = {
  supplierArafat: 'مطبخ أم خالد',
  supplierKhatib: 'مؤسسة الخطيب للأقمشة والأستك',
  salonLamsa: 'صالون لمسة',
} as const;

/** §5.2.2 كما في مواصفة البيانات — صندوقان فقط (قرار المالك 24/12/2026:
 *  حُذفت «المحفظة» من المحاكاة كلها): درج الكاش والحساب. الأرصدة =
 *  مجموع الحركات: درج الكاش 892_750 د، والحساب 1_379_000 د،
 *  والإجمالي 2_271_750 د. */
export const FUNDS: readonly Fund[] = [
  { id: 'cash', name: 'درج الكاش', kind: 'fund-cash' },
  { id: 'account', name: 'الحساب', kind: 'fund-account' },
];

/** §5.2.3 الحركات (Zman Greens) — الحرفية كما في الجدول، وورد مانج لكل صف.
 *
 * لوحة المؤشرات (أمر المالك 12/2026): أشهر تجريبية سابقة لتاريخ الرسوم —
 * إيرادها حركات «تسليم» بلا صندوق (قيود Q5 القديمة: الإيراد وحده،
 * التحصيل خارج الدفتر القديم)، ومصاريفها وسحوباتها صندوقية. سدّادتان
 * افتتاحيتان (ح22/ح23، بتاريخ 2025-12-01) تعادلان أثر التاريخ على
 * الصندوقين بالضبط، وتبقى بيانات المالك المحفوظة من نسخة سابقة
 * تُقرأ كما هي (التاريخ إضافة بيانات لا تغيير مخطط). القرار 92:
 * مالية كثيفة على أشهر (12/2025 → 10/2026): مشتريات زريعة وشمع
 * وتغليف، وإيجار، وغاز، وكهرباء، ومعدات، وسحوبات — ولا رصيد سالب
 * في أي يوم (يفحصه zman_design.py واختبار المطابقة). */
export const MOVEMENTS: readonly Movement[] = [
  // ── السدّادتان الافتتاحيتان: صافي التاريخ على كل صندوق (بالفلس) ──
  { id: 'ح22', op: 'opening', date: '2025-12-01', time: '09:00', type: 'in', fund: 'cash', amount: 2864500, party: null, note: 'الرصيد الافتتاحي — درج الكاش قبل استخدام النظام', saved: true },
  { id: 'ح23', op: 'opening', date: '2025-12-01', time: '09:05', type: 'in', fund: 'account', amount: 3014750, party: null, note: 'الرصيد الافتتاحي — الحساب قبل استخدام النظام', saved: true },
  // ── التاريخ: 12/2025 → 10/2026 (مالية كثيفة — القرار 92) ──
  // ── 2025-12: صافي 285_000 د ──
  { id: 'ح24', op: 'deliver', date: '2025-12-08', time: '15:40', type: 'in', amount: 570000, party: null, note: 'تسليم — إيراد · توزيعات وشموع كانون الأول 2025', saved: true },
  { id: 'ح25', op: 'expense', category: 'materials_packaging', date: '2025-12-31', time: '11:15', type: 'out', fund: 'cash', amount: 225000, party: 'مشتل الزيتونة للزرايع', note: 'زريعة وتربة وأحجار زينة — دفعة الشتاء', saved: true },
  { id: 'ح26', op: 'expense', category: 'rent', date: '2025-12-31', time: '11:15', type: 'out', fund: 'account', amount: 60000, party: null, note: 'إيجار المخزن — كانون الأول', saved: true },
  // ── 2026-01: صافي 435_000 د ──
  { id: 'ح27', op: 'deliver', date: '2026-01-09', time: '15:40', type: 'in', amount: 742500, party: null, note: 'تسليم — إيراد · توزيعات وشموع كانون الثاني 2026', saved: true },
  { id: 'ح28', op: 'expense', category: 'materials_packaging', date: '2026-01-31', time: '11:15', type: 'out', fund: 'account', amount: 270000, party: 'معمل النور للشمع الخام والفتائل والعطور', note: 'شمع خام وفتائل وعطور — فواتير كانون الثاني', saved: true },
  { id: 'ح29', op: 'expense', category: 'gas', date: '2026-01-31', time: '11:15', type: 'out', fund: 'cash', amount: 25000, party: null, note: 'اسطوانة غاز لصهر الشمع', saved: true },
  { id: 'ح30', op: 'expense', category: 'utilities', date: '2026-01-31', time: '11:15', type: 'out', fund: 'cash', amount: 12500, party: null, note: 'فاتورة كهرباء ومياه — كانون الثاني', saved: true },
  // ── 2026-02: صافي 15_000 د ──
  { id: 'ح31', op: 'deliver', date: '2026-02-05', time: '15:40', type: 'in', amount: 390000, party: null, note: 'تسليم — إيراد · توزيعات وشموع شباط 2026', saved: true },
  { id: 'ح32', op: 'expense', category: 'materials_packaging', date: '2026-02-28', time: '11:15', type: 'out', fund: 'cash', amount: 300000, party: 'مؤسسة الغلاف — علب وأكياس وشرائط', note: 'علب وأكياس وشرائط ورولات طباعة — دفعة الشتاء', saved: true },
  { id: 'ح33', op: 'expense', category: 'ads', date: '2026-02-14', time: '16:30', type: 'out', fund: 'cash', amount: 15000, party: null, note: 'إعلان المشروع على صفحة الحي', saved: true },
  { id: 'ح34', op: 'expense', category: 'rent', date: '2026-02-28', time: '11:15', type: 'out', fund: 'account', amount: 60000, party: null, note: 'إيجار المخزن — شباط', saved: true },
  // ── 2026-03: صافي 97_000 د ──
  { id: 'ح35', op: 'deliver', date: '2026-03-04', time: '15:40', type: 'in', amount: 442500, party: null, note: 'تسليم — إيراد · توزيعات وشموع آذار 2026', saved: true },
  { id: 'ح36', op: 'expense', category: 'materials_packaging', date: '2026-03-31', time: '11:15', type: 'out', fund: 'account', amount: 285000, party: 'مشتل الزيتونة للزرايع', note: 'زريعة وصباريات — دفعة الربيع', saved: true },
  { id: 'ح37', op: 'expense', category: 'tools', date: '2026-03-31', time: '11:15', type: 'out', fund: 'cash', amount: 48000, party: null, note: 'قوالب كونكريت جديدة ومجرفة تعبئة', saved: true },
  { id: 'ح38', op: 'expense', category: 'utilities', date: '2026-03-31', time: '11:15', type: 'out', fund: 'cash', amount: 12500, party: null, note: 'فاتورة كهرباء ومياه — آذار', saved: true },
  // ── 2026-04: صافي 82_500 د ──
  { id: 'ح39', op: 'deliver', date: '2026-04-04', time: '15:40', type: 'in', amount: 622500, party: null, note: 'تسليم — إيراد · توزيعات وشموع نيسان 2026', saved: true },
  { id: 'ح40', op: 'expense', category: 'materials_packaging', date: '2026-04-30', time: '11:15', type: 'out', fund: 'cash', amount: 330000, party: 'معمل النور للشمع الخام والفتائل والعطور', note: 'شمع وخلاله — موسم الأعراس', saved: true },
  { id: 'ح41', op: 'expense', category: 'gas', date: '2026-04-30', time: '11:15', type: 'out', fund: 'cash', amount: 30000, party: null, note: 'غاز — تشغيل كثيف لصهر الشمع', saved: true },
  { id: 'ح42', op: 'expense', category: 'materials_packaging', date: '2026-04-30', time: '11:15', type: 'out', fund: 'cash', amount: 180000, party: 'مؤسسة الغلاف — علب وأكياس وشرائط', note: 'علب تغليف فاخرة — طلبات الأعراس', saved: true },
  // ── 2026-05: صافي 60_000 د ──
  { id: 'ح43', op: 'deliver', date: '2026-05-04', time: '15:40', type: 'in', amount: 510000, party: null, note: 'تسليم — إيراد · توزيعات وشموع أيار 2026', saved: true },
  { id: 'ح44', op: 'expense', category: 'materials_packaging', date: '2026-05-31', time: '11:15', type: 'out', fund: 'account', amount: 360000, party: 'مشتل الزيتونة للزرايع', note: 'زريعة وتربة — ذروة الربيع', saved: true },
  { id: 'ح45', op: 'expense', category: 'equipment', date: '2026-05-18', time: '13:05', type: 'out', fund: 'cash', amount: 90000, party: null, note: 'خلاطة كونكريت جديدة — القسط الأول', saved: true },
  // ── 2026-06: صافي -95_000 د ──
  { id: 'ح46', op: 'deliver', date: '2026-06-04', time: '15:40', type: 'in', amount: 292500, party: null, note: 'تسليم — إيراد · توزيعات وشموع حزيران 2026', saved: true },
  { id: 'ح47', op: 'expense', category: 'materials_packaging', date: '2026-06-30', time: '11:15', type: 'out', fund: 'cash', amount: 315000, party: 'معمل النور للشمع الخام والفتائل والعطور', note: 'شمع خام — دفعة حزيران', saved: true },
  { id: 'ح48', op: 'expense', category: 'rent', date: '2026-06-30', time: '11:15', type: 'out', fund: 'account', amount: 60000, party: null, note: 'إيجار المخزن — حزيران', saved: true },
  { id: 'ح49', op: 'expense', category: 'utilities', date: '2026-06-30', time: '11:15', type: 'out', fund: 'cash', amount: 12500, party: null, note: 'فاتورة كهرباء ومياه — حزيران', saved: true },
  // ── 2026-07: صافي 270_000 د ──
  { id: 'ح50', op: 'deliver', date: '2026-07-04', time: '15:40', type: 'in', amount: 930000, party: null, note: 'تسليم — إيراد · توزيعات وشموع تموز 2026', saved: true },
  { id: 'ح51', op: 'expense', category: 'materials_packaging', date: '2026-07-31', time: '11:15', type: 'out', fund: 'cash', amount: 390000, party: 'مؤسسة الغلاف — علب وأكياس وشرائط', note: 'تغليف ورولات — ذروة الموسم', saved: true },
  { id: 'ح52', op: 'expense', category: 'ads', date: '2026-07-14', time: '16:30', type: 'out', fund: 'account', amount: 20000, party: null, note: 'إعلانات تموز — لوحات الطريق', saved: true },
  { id: 'ح53', op: 'expense', category: 'materials_packaging', date: '2026-07-31', time: '11:15', type: 'out', fund: 'account', amount: 250000, party: 'مشتل الزيتونة للزرايع', note: 'عصاريات — دفعة تموز', saved: true },
  // ── 2026-08: صافي 615_000 د ──
  { id: 'ح54', op: 'deliver', date: '2026-08-04', time: '15:40', type: 'in', amount: 1080000, party: null, note: 'تسليم — إيراد · توزيعات وشموع آب 2026', saved: true },
  { id: 'ح55', op: 'expense', category: 'materials_packaging', date: '2026-08-31', time: '11:15', type: 'out', fund: 'cash', amount: 465000, party: 'معمل النور للشمع الخام والفتائل والعطور', note: 'شمع خام وعطور — دفعة آب', saved: true },
  { id: 'ح56', op: 'withdraw', date: '2026-08-20', time: '18:00', type: 'out', fund: 'cash', amount: 150000, party: null, note: 'سحب شخصي — مساعدة أهل البيت', saved: true },
  // ── 2026-09: صافي 295_000 د ──
  { id: 'ح57', op: 'deliver', date: '2026-09-04', time: '15:40', type: 'in', amount: 682500, party: null, note: 'تسليم — إيراد · توزيعات وشموع أيلول 2026', saved: true },
  { id: 'ح58', op: 'expense', category: 'materials_packaging', date: '2026-09-30', time: '11:15', type: 'out', fund: 'account', amount: 375000, party: 'مشتل الزيتونة للزرايع', note: 'زريعة خريفية وبودرة حجر تركي', saved: true },
  { id: 'ح59', op: 'expense', category: 'utilities', date: '2026-09-30', time: '11:15', type: 'out', fund: 'cash', amount: 12500, party: null, note: 'فاتورة كهرباء ومياه — أيلول', saved: true },
  { id: 'ح60', op: 'withdraw', date: '2026-09-20', time: '18:00', type: 'out', fund: 'account', amount: 120000, party: null, note: 'سحب شخصي — مصاريف المدارس', saved: true },
  // ── 2026-10: صافي 215_000 د ──
  { id: 'ح61', op: 'deliver', date: '2026-10-04', time: '15:40', type: 'in', amount: 495000, party: null, note: 'تسليم — إيراد · توزيعات وشموع تشرين الأول 2026', saved: true },
  { id: 'ح62', op: 'expense', category: 'materials_packaging', date: '2026-10-31', time: '11:15', type: 'out', fund: 'cash', amount: 255000, party: 'مؤسسة الغلاف — علب وأكياس وشرائط', note: 'علب وأكياس — دفعة تشرين', saved: true },
  { id: 'ح63', op: 'expense', category: 'gas', date: '2026-10-31', time: '11:15', type: 'out', fund: 'cash', amount: 25000, party: null, note: 'اسطوانة غاز', saved: true },
  { id: 'ح64', op: 'withdraw', date: '2026-10-20', time: '18:00', type: 'out', fund: 'account', amount: 100000, party: null, note: 'سحب شخصي', saved: true },
  // ── نافذة تشرين الثاني 14–27/11/2026 ──
  { id: 'ح1', op: 'deliver', date: '2026-11-14', time: '11:20', type: 'in', fund: 'account', amount: 450000, party: 'رنا العبادي', note: 'تسليم توزيعات عرس — عصاريات وشموع · طلب 1180', linkedOrderId: '1180', saved: true },
  { id: 'ح1ب', op: 'collect', date: '2026-10-16', time: '10:00', type: 'in', fund: 'cash', amount: 450000, party: 'رنا العبادي', note: 'تحصيل كامل · طلب 1180', linkedOrderId: '1180', saved: true },
  { id: 'ح15ب', op: 'collect', date: '2026-10-28', time: '09:30', type: 'in', fund: 'cash', amount: 85000, party: 'خالد الزعبي', note: 'تحصيل كامل · طلب 1186', linkedOrderId: '1186', saved: true },
  { id: 'ح2', op: 'expense', category: 'materials_packaging', date: '2026-11-15', time: '13:05', type: 'out', fund: 'account', amount: 320000, party: 'معمل النور للشمع الخام والفتائل والعطور', note: 'شمع خام وفتائل وعطور — 8 صناديق لطلبات الأعراس', saved: true },
  { id: 'ح3', op: 'sale', date: '2026-11-17', time: '17:40', type: 'in', fund: 'cash', amount: 85000, party: 'خالد الزعبي', note: 'صباريات — هدايا موظفين · تسليم يد', saved: true },
  { id: 'ح4', op: 'expense', category: 'utilities', date: '2026-11-18', time: '10:15', type: 'out', fund: 'cash', amount: 12500, party: null, note: 'فاتورة كهرباء تشرين الثاني', saved: true },
  { id: 'ح5', op: 'prepayment', date: '2026-11-19', time: '12:30', type: 'in', fund: 'account', amount: 145750, party: 'سلمى الحوراني', note: 'توزيعات شموع — زفاف · الدفعة الثانية', saved: true },
  { id: 'ح6', op: 'expense', category: 'materials_packaging', date: '2026-11-20', time: '09:50', type: 'out', fund: 'cash', amount: 35000, party: 'مؤسسة الغلاف — علب وأكياس وشرائط', note: 'علب وأكياس وشرائط — تجهيز طلبات الأسبوع', saved: true },
  { id: 'ح7', op: 'sale', date: '2026-11-21', time: '16:10', type: 'in', fund: 'cash', amount: 60000, party: 'رنا العبادي', note: 'طباعة UV DTF — شعار على 24 عبوة', saved: true },
  { id: 'ح8', op: 'sale', date: '2026-11-21', time: '18:30', type: 'in', fund: 'account', amount: 20000, party: 'خالد الزعبي', note: 'شموع معطرة — 8 قطع تسليم يد', saved: true },
  { id: 'ح9', op: 'expense', category: 'transport', date: '2026-11-22', time: '11:00', type: 'out', fund: 'account', amount: 23000, party: null, note: 'توصيل زريعة وتربة من المشتل', saved: true },
  { id: 'ح10', op: 'collect', date: '2026-11-22', time: '14:45', type: 'in', fund: 'account', amount: 30000, party: 'رنا العبادي', note: 'تحصيل — الجزء الثاني', linkedDebtId: 'د4', saved: true },
  { id: 'ح11', op: 'sale', date: '2026-11-23', time: '10:05', type: 'in', fund: 'cash', amount: 2250, party: null, note: 'توزيعة عصارية — قطعة واحدة', saved: true },
  { id: 'ح12', op: 'expense', category: 'tools', date: '2026-11-23', time: '15:20', type: 'out', fund: 'account', amount: 45000, party: null, note: 'صيانة خلاطة الكونكريت وتغيير الشفرات', saved: true },
  { id: 'ح13', op: 'collect', date: '2026-11-25', time: '13:00', type: 'in', fund: 'cash', amount: 150000, party: 'سلمى الحوراني', note: 'تحصيل · طلب 1172', linkedOrderId: '1172', linkedDebtId: 'د1', saved: true },
  { id: 'ح14', op: 'saleDeliveryCost', category: 'sale_delivery', date: '2026-11-26', time: '17:30', type: 'out', fund: 'cash', amount: 3000, party: 'عمر الزعبي', note: 'توصيل طلب 1186', linkedOrderId: '1186', linkedDeliveryId: 'ت2', saved: true },
  { id: 'ح15', op: 'deliver', date: '2026-11-26', time: '17:35', type: 'in', fund: 'cash', amount: 85000, party: 'خالد الزعبي', note: 'تسليم طلب 1186', linkedOrderId: '1186', saved: true },
  { id: 'ح16', op: 'prepayment', date: '2026-11-26', time: '19:10', type: 'in', fund: 'cash', amount: 90000, party: 'رنا العبادي', note: 'توزيعات عصاريات — دفعة مقدمة', saved: true },
  // The transfer comes between ح16 and ح17 in the table's own order.
  { id: 'ح21', op: 'transfer', date: '2026-11-26', time: '21:00', type: 'transfer', from: 'cash', to: 'account', amount: 45000, party: null, note: 'تحويل نهاية الأسبوع إلى الحساب', saved: true },
  { id: 'ح17', op: 'sale', date: '2026-11-27', time: '09:40', type: 'in', fund: 'cash', amount: 12500, party: 'خالد الزعبي', note: 'شموع معطرة — 5 قطع تسليم يد', saved: true },
  { id: 'ح18', op: 'expense', category: 'transport', date: '2026-11-27', time: '10:20', type: 'out', fund: 'cash', amount: 3000, party: null, note: 'مواصلات — توصيل طلبات للزرقاء', saved: true },
  { id: 'ح19', op: 'prepayment', date: '2026-11-27', time: '11:05', type: 'in', fund: 'account', amount: 40000, party: 'خالد الزعبي', note: 'دفعة مقدمة استيكرات (الطلب 1195)', linkedOrderId: '1195', saved: true },
  { id: 'ح20', op: 'expense', category: 'materials_packaging', date: '2026-11-27', time: '12:10', type: 'out', fund: 'account', amount: 18500, party: 'مشتل الزيتونة للزرايع', note: 'زريعة وتربة — فاتورة الشهر', saved: true },
  // The unsaved draft: never inside any balance or sum; it shows in «يحتاجك»
  // and its dot rides the درج الكاش tile (§5.2.3).
  { id: 'draft-1', op: 'expense', category: 'materials_packaging', date: '2026-11-27', time: '12:00', type: 'out', fund: 'cash', amount: 7000, party: null, note: 'رول طباعة UV DTF — تجربة', saved: false },
];

/**
 * أ5 — المستحقات والالتزامات بأنواعها السبعة وعمرها (§4.2 + R-19).
 * since = يوم فتح الرصيد، والعمر يُحسب منه بقواعد R-19 في المحددات.
 */
export const DEBTS: readonly Debt[] = [
  { id: 'د1', kind: 'saleRemainder', since: '2026-11-20', party: 'سلمى الحوراني', side: 'forYou', total: 337500, paid: 150000, paidByMovement: 'ح13', remaining: 187500, dueDate: '2026-11-30', overdue: false, settled: false, linkedOrderId: '1172', note: 'التوزيعات سُلّمت يوم 20 تشرين الثاني — وعدت سلمى بسداد الباقي مطلع كانون الأول على دفعتين' },
  { id: 'د2', kind: 'priorReceivable', since: '2026-11-25', party: 'أبو محمد (محل النور للهدايا)', side: 'forYou', total: 45000, paid: 0, remaining: 45000, dueDate: '2026-11-25', overdue: true, settled: false, note: 'صباريات لمحله — وعد السداد بعد نهاية الشهر (طلب 1207 أُلغي قبله)' },
  { id: 'د3', kind: 'supplier', since: '2026-11-15', party: 'معمل النور للشمع الخام والفتائل والعطور', side: 'againstYou', total: 1280000, paid: 0, remaining: 1280000, dueDate: null, overdue: false, settled: false, note: 'فاتورة الشمع الخام والفتائل والعطور — نصفها عند الاستلام ونصفها عند التسليم' },
  { id: 'د4', kind: 'priorReceivable', since: '2026-11-22', party: 'رنا العبادي', side: 'forYou', total: 30000, paid: 30000, paidByMovement: 'ح10', remaining: 0, dueDate: null, overdue: false, settled: true, note: 'سُدِّد كاملًا يوم 22 تشرين الثاني' },
  { id: 'د5', kind: 'loan', since: '2026-11-13', party: 'خالد الزعبي', side: 'forYou', total: 25000, paid: 0, remaining: 25000, dueDate: '2026-12-01', overdue: false, settled: false, note: 'سلفة لخالد الزعبي يردّها مطلع كانون الأول' },
  { id: 'د6', kind: 'priorPayable', since: '2026-10-28', party: 'أم جهاد', side: 'againstYou', total: 30000, paid: 0, remaining: 30000, dueDate: null, overdue: false, settled: false, note: 'أجور تغليف خارجي — سُجلت قبل استخدام النظام' },
  { id: 'د7', kind: 'borrowed', since: '2026-11-16', party: 'سامر (أخي)', side: 'againstYou', total: 150000, paid: 0, remaining: 150000, dueDate: '2026-12-20', overdue: false, settled: false, note: 'استدنتُه لتغطية فاتورة الشمع الخام — يُسدد بعد تحصيل مستحقات كانون الأول' },
  { id: 'د8', kind: 'customerRefund', since: '2026-11-24', party: 'أبو محمد (محل النور للهدايا)', side: 'againstYou', total: 12000, paid: 0, remaining: 12000, dueDate: null, overdue: false, settled: false, note: 'توزيعات الافتتاح أُلغيت (طلب 1207) — الدفعة المقدمة تُردّ له، وتُخصم من صباريات المحل عند التحصيل' },
];

/** §5.2.5 الطلبات (Zman Greens) — الحالات الخمس وبنود كل طلب (أ9). */
export const ORDERS: readonly Order[] = [
  { id: '1172', project: 'yasmine', customer: 'سلمى الحوراني', content: 'توزيعة عصارية — عبوة كونكريت × 150', price: 337500, dueDate: '2026-11-20', time: null, durationMinutes: null, status: 'deliveredUnpaid', lines: [{ product: 'توزيعة عصارية — عبوة كونكريت', qty: 150, unit: 'قطعة', price: 2250 }], linkedDebtId: 'د1' },
  { id: '1175', project: 'yasmine', customer: 'سلمى الحوراني', location: { governorate: 'الزرقاء', area: 'حي معصوم', address: 'بناية 12، الطابق الثاني' }, content: 'شمعة معطرة — قارورة كونكريت × 18', price: 45000, dueDate: '2026-11-27', time: '16:00', durationMinutes: null, status: 'scheduled', lines: [{ product: 'شمعة معطرة — قارورة كونكريت', qty: 18, unit: 'قطعة', price: 2500 }], cost: 25000, linkedDeliveryId: 'ت1' },
  { id: '1180', project: 'yasmine', customer: 'رنا العبادي', content: 'توزيعة عرس — عصاريات وشموع × 200', price: 450000, dueDate: '2026-11-14', time: null, durationMinutes: null, status: 'completed', lines: [{ product: 'توزيعة عرس — عصاريات وشموع', qty: 200, unit: 'قطعة', price: 2250 }], linkedMovementId: 'ح1' },
  { id: '1186', project: 'yasmine', customer: 'خالد الزعبي', content: 'صبارية — عبوة كونكريت × 34', price: 85000, dueDate: '2026-11-26', time: '17:00', durationMinutes: null, status: 'completed', lines: [{ product: 'صبارية — عبوة كونكريت', qty: 34, unit: 'قطعة', price: 2500 }], linkedMovementId: 'ح15', linkedDeliveryId: 'ت2' },
  { id: '1190', project: 'yasmine', customer: 'سلمى الحوراني', location: { governorate: 'الزرقاء', area: 'حي معصوم', address: 'بناية 12، الطابق الثاني' }, content: 'توزيعة مخصصة — أشكال تغليف', price: null, dueDate: null, time: null, durationMinutes: null, status: 'scheduled', lines: [{ product: 'توزيعة مخصصة — أشكال تغليف', qty: 1, unit: 'طلب', price: null }], missing: ['السعر', 'الموعد'] },
  { id: '1192', project: 'yasmine', customer: 'رنا العبادي', location: { governorate: 'عمّان', area: 'تلاع العلي', address: 'عمارة النخيل، الطابق الثاني' }, content: 'شمعة معطرة — قارورة كونكريت × 150', price: 375000, dueDate: '2026-11-28', time: '10:00', durationMinutes: 30, status: 'scheduled', lines: [{ product: 'شمعة معطرة — قارورة كونكريت', qty: 150, unit: 'قطعة', price: 2500 }], cost: 140000 },
  { id: '1195', project: 'yasmine', customer: 'خالد الزعبي', location: { governorate: 'عمّان', area: 'طبربور', address: 'بناية 4، مقابل مدرسة النخيل' }, content: 'استيكر مخصص — شعار الزبون × 150', price: 225000, dueDate: '2026-11-29', time: '12:00', durationMinutes: null, status: 'scheduled', lines: [{ product: 'استيكر مخصص — شعار الزبون', qty: 150, unit: 'قطعة', price: 1500 }], cost: 45000 },
  { id: '1198', project: 'yasmine', customer: 'أبو محمد (محل النور للهدايا)', location: { governorate: 'عمّان', area: 'ماركا الشمالية', address: 'المحل نفسه — خلف المخبز' }, content: 'صبار صغير — عبوة كونكريت × 24', price: 36000, dueDate: '2026-11-28', time: null, durationMinutes: null, status: 'scheduled', lines: [{ product: 'صبار صغير — عبوة كونكريت', qty: 24, unit: 'قطعة', price: 1500 }], cost: 14400 },
  { id: '1203', project: 'yasmine', customer: 'خالد الزعبي', location: { governorate: 'عمّان', area: 'طبربور', address: 'بناية 4، مقابل مدرسة النخيل' }, content: 'توزيعة عصاريات وصباريات × 300', price: 600000, dueDate: '2026-11-30', time: null, durationMinutes: null, status: 'scheduled', lines: [{ product: 'توزيعة عصاريات وصباريات', qty: 300, unit: 'قطعة', price: 2000 }], cost: 260000 },
  { id: '1205', project: 'yasmine', customer: 'رنا العبادي', location: { governorate: 'عمّان', area: 'تلاع العلي', address: 'عمارة النخيل، الطابق الثاني' }, content: 'شمعة معطرة — قارورة كونكريت', price: 2500, dueDate: null, time: null, durationMinutes: null, status: 'scheduled', lines: [{ product: 'شمعة معطرة — قارورة كونكريت', qty: 1, unit: 'قطعة', price: 2500 }], reason: 'العميلة مسافرة' },
  { id: '1207', project: 'yasmine', customer: 'أبو محمد (محل النور للهدايا)', content: 'شرائط ساتان للتغليف', price: 60000, dueDate: null, time: null, durationMinutes: null, status: 'cancelled', lines: [{ product: 'شرائط ساتان للتغليف', qty: 12.5, unit: 'متر', price: 4800 }], prepaid: 12000 },
  { id: '1210', project: 'yasmine', customer: 'سلمى الحوراني', location: { governorate: 'الزرقاء', area: 'حي معصوم', address: 'بناية 12، الطابق الثاني' }, content: 'جلسة اختيار — عينات الأعراس', price: 10000, dueDate: '2026-11-27', time: '11:00', durationMinutes: 45, status: 'scheduled', lines: [{ product: 'جلسة اختيار — عينات الأعراس', qty: 1, unit: 'جلسة', price: 10000 }] },
  /* الجزء 4 (الوكيل الرابع، 24/12/2026) — يوم 15 طلباً: الثلاثاء
   * 1/12/2026، مستقبلي فلا يعدّ في «متأخرة»، لا يعتمد عليه اختبار قائم،
   * وبلا أي حركة مالية مرتبطة (linked* بلا شيء). العناوين بالمنتج
   * أولاً (القرار 83 — PRODUCT-FIRST-NAMING): العنوان ما يبيعه
   * المشروع والاسم سطر ثانوي. الأسعار فلساً كما البذرة، وأغلبها
   * 150 أو 200 أو 300 قطعة وبعضها 600 (القرار 92). */
  { id: '1211', project: 'yasmine', customer: 'رنا العبادي', content: 'توزيعة عصارية — عبوة كونكريت × 200', price: 450000, dueDate: '2026-12-01', time: '09:00', durationMinutes: 30, status: 'scheduled', lines: [{ product: 'توزيعة عصارية — عبوة كونكريت', qty: 200, unit: 'قطعة', price: 2250 }], cost: 180000 },
  { id: '1212', project: 'yasmine', customer: 'سلمى الحوراني', content: 'شمعة معطرة — قارورة كونكريت × 150', price: 375000, dueDate: '2026-12-01', time: '09:30', durationMinutes: null, status: 'scheduled', lines: [{ product: 'شمعة معطرة — قارورة كونكريت', qty: 150, unit: 'قطعة', price: 2500 }], cost: 150000 },
  { id: '1213', project: 'yasmine', customer: 'خالد الزعبي', content: 'صبار صغير — عبوة كونكريت × 20', price: 30000, dueDate: '2026-12-01', time: '10:00', durationMinutes: null, status: 'scheduled', lines: [{ product: 'صبار صغير — عبوة كونكريت', qty: 20, unit: 'قطعة', price: 1500 }] },
  { id: '1214', project: 'yasmine', customer: 'خالد الزعبي', content: 'استيكر مخصص — شعار الزبون × 150', price: 225000, dueDate: '2026-12-01', time: '10:30', durationMinutes: null, status: 'scheduled', lines: [{ product: 'استيكر مخصص — شعار الزبون', qty: 150, unit: 'قطعة', price: 1500 }], cost: 45000 },
  { id: '1215', project: 'yasmine', customer: 'رنا العبادي', content: 'توزيعة عصاريات وصباريات × 200', price: 400000, dueDate: '2026-12-01', time: '11:00', durationMinutes: null, status: 'scheduled', lines: [{ product: 'توزيعة عصاريات وصباريات', qty: 200, unit: 'قطعة', price: 2000 }], cost: 160000 },
  { id: '1216', project: 'yasmine', customer: 'سلمى الحوراني', content: 'شمعة معطرة — قارورة كونكريت × 6', price: 15000, dueDate: '2026-12-01', time: '11:30', durationMinutes: null, status: 'scheduled', lines: [{ product: 'شمعة معطرة — قارورة كونكريت', qty: 6, unit: 'قطعة', price: 2500 }] },
  { id: '1217', project: 'yasmine', customer: 'رنا العبادي', content: 'توزيعة عرس — عصاريات وشموع × 300', price: 750000, dueDate: '2026-12-01', time: '12:00', durationMinutes: 45, status: 'scheduled', lines: [{ product: 'توزيعة عرس — عصاريات وشموع', qty: 300, unit: 'قطعة', price: 2500 }], cost: 330000 },
  { id: '1218', project: 'yasmine', customer: 'خالد الزعبي', content: 'صبارية — عبوة كونكريت × 45', price: 90000, dueDate: '2026-12-01', time: '13:00', durationMinutes: null, status: 'scheduled', lines: [{ product: 'صبارية — عبوة كونكريت', qty: 45, unit: 'قطعة', price: 2000 }], cost: 36000 },
  { id: '1219', project: 'yasmine', customer: 'سلمى الحوراني', content: 'توزيعة مطبوعة UV DTF — عصارية × 150', price: 375000, dueDate: '2026-12-01', time: '13:30', durationMinutes: null, status: 'scheduled', lines: [{ product: 'توزيعة مطبوعة UV DTF — عصارية', qty: 150, unit: 'قطعة', price: 2500 }], cost: 165000 },
  { id: '1220', project: 'yasmine', customer: 'أبو محمد (محل النور للهدايا)', content: 'توزيعة كونكريت مخصصة — شكل الزبون × 30', price: 75000, dueDate: '2026-12-01', time: '14:00', durationMinutes: null, status: 'scheduled', lines: [{ product: 'توزيعة كونكريت مخصصة — شكل الزبون', qty: 30, unit: 'قطعة', price: 2500 }], cost: 33000 },
  { id: '1221', project: 'yasmine', customer: 'خالد الزعبي', content: 'توزيعة شموع — طلب كبير × 600', price: 1050000, dueDate: '2026-12-01', time: '15:00', durationMinutes: 60, status: 'scheduled', lines: [{ product: 'توزيعة شموع — طلب كبير', qty: 600, unit: 'قطعة', price: 1750 }], cost: 570000 },
  { id: '1222', project: 'yasmine', customer: 'رنا العبادي', content: 'شمعة معطرة — قارورة كونكريت × 150', price: 375000, dueDate: '2026-12-01', time: '15:30', durationMinutes: null, status: 'scheduled', lines: [{ product: 'شمعة معطرة — قارورة كونكريت', qty: 150, unit: 'قطعة', price: 2500 }], cost: 150000 },
  { id: '1223', project: 'yasmine', customer: 'خالد الزعبي', content: 'استيكر مخصص — شعار الزبون × 50', price: 75000, dueDate: '2026-12-01', time: '16:00', durationMinutes: null, status: 'scheduled', lines: [{ product: 'استيكر مخصص — شعار الزبون', qty: 50, unit: 'قطعة', price: 1500 }] },
  { id: '1224', project: 'yasmine', customer: 'رنا العبادي', content: 'صبار صغير — عبوة كونكريت × 100', price: 150000, dueDate: '2026-12-01', time: '16:30', durationMinutes: null, status: 'scheduled', lines: [{ product: 'صبار صغير — عبوة كونكريت', qty: 100, unit: 'قطعة', price: 1500 }], cost: 60000 },
  { id: '1225', project: 'yasmine', customer: 'أبو محمد (محل النور للهدايا)', content: 'توزيعة عصارية — عبوة كونكريت × 10', price: 22500, dueDate: '2026-12-01', time: '17:00', durationMinutes: null, status: 'scheduled', lines: [{ product: 'توزيعة عصارية — عبوة كونكريت', qty: 10, unit: 'قطعة', price: 2250 }], cost: 8000 },
  { id: '1226', project: 'yasmine', customer: 'رنا العبادي', content: 'توزيعة عصارية — عبوة كونكريت × 150', price: 337500, dueDate: '2026-11-27', time: '09:00', durationMinutes: null, status: 'scheduled', lines: [{ product: 'توزيعة عصارية — عبوة كونكريت', qty: 150, unit: 'قطعة', price: 2250 }], cost: 150000 },
  { id: '1227', project: 'yasmine', customer: 'سلمى الحوراني', content: 'شمعة معطرة — قارورة كونكريت × 200', price: 500000, dueDate: '2026-11-27', time: '09:30', durationMinutes: null, status: 'scheduled', lines: [{ product: 'شمعة معطرة — قارورة كونكريت', qty: 200, unit: 'قطعة', price: 2500 }], cost: 200000 },
  { id: '1228', project: 'yasmine', customer: 'خالد الزعبي', content: 'صبارية — عبوة كونكريت × 300', price: 600000, dueDate: '2026-11-27', time: '10:00', durationMinutes: null, status: 'scheduled', lines: [{ product: 'صبارية — عبوة كونكريت', qty: 300, unit: 'قطعة', price: 2000 }], cost: 260000 },
  { id: '1229', project: 'yasmine', customer: 'أبو محمد (محل النور للهدايا)', content: 'استيكر مخصص — شعار الزبون × 150', price: 225000, dueDate: '2026-11-27', time: '10:30', durationMinutes: null, status: 'scheduled', lines: [{ product: 'استيكر مخصص — شعار الزبون', qty: 150, unit: 'قطعة', price: 1500 }], cost: 45000 },
  { id: '1230', project: 'yasmine', customer: 'رنا العبادي', content: 'توزيعة عصاريات وصباريات × 200', price: 400000, dueDate: '2026-11-27', time: '12:00', durationMinutes: null, status: 'scheduled', lines: [{ product: 'توزيعة عصاريات وصباريات', qty: 200, unit: 'قطعة', price: 2000 }], cost: 160000 },
  { id: '1231', project: 'yasmine', customer: 'سلمى الحوراني', content: 'توزيعة مطبوعة UV DTF — عصارية × 300', price: 750000, dueDate: '2026-11-27', time: '12:30', durationMinutes: null, status: 'scheduled', lines: [{ product: 'توزيعة مطبوعة UV DTF — عصارية', qty: 300, unit: 'قطعة', price: 2500 }], cost: 330000 },
  { id: '1232', project: 'yasmine', customer: 'خالد الزعبي', content: 'توزيعة كونكريت مخصصة — شكل الزبون × 150', price: 375000, dueDate: '2026-11-27', time: '13:00', durationMinutes: null, status: 'scheduled', lines: [{ product: 'توزيعة كونكريت مخصصة — شكل الزبون', qty: 150, unit: 'قطعة', price: 2500 }], cost: 165000 },
  { id: '1233', project: 'yasmine', customer: 'أبو محمد (محل النور للهدايا)', content: 'صبار صغير — عبوة كونكريت × 200', price: 300000, dueDate: '2026-11-27', time: '13:30', durationMinutes: null, status: 'scheduled', lines: [{ product: 'صبار صغير — عبوة كونكريت', qty: 200, unit: 'قطعة', price: 1500 }], cost: 90000 },
  { id: '1234', project: 'yasmine', customer: 'رنا العبادي', content: 'توزيعة عرس — عصاريات وشموع × 300', price: 750000, dueDate: '2026-11-27', time: '14:00', durationMinutes: 45, status: 'scheduled', lines: [{ product: 'توزيعة عرس — عصاريات وشموع', qty: 300, unit: 'قطعة', price: 2500 }], cost: 330000 },
  { id: '1235', project: 'yasmine', customer: 'سلمى الحوراني', content: 'شمعة معطرة — قارورة كونكريت × 150', price: 375000, dueDate: '2026-11-27', time: '14:30', durationMinutes: null, status: 'scheduled', lines: [{ product: 'شمعة معطرة — قارورة كونكريت', qty: 150, unit: 'قطعة', price: 2500 }], cost: 150000 },
  { id: '1236', project: 'yasmine', customer: 'خالد الزعبي', content: 'توزيعة شموع — طلب كبير × 600', price: 1050000, dueDate: '2026-11-27', time: '15:00', durationMinutes: 60, status: 'scheduled', lines: [{ product: 'توزيعة شموع — طلب كبير', qty: 600, unit: 'قطعة', price: 1750 }], cost: 570000 },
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
