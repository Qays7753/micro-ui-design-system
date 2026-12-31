/**
 * The simulation's own texts (PLAN-SIM: «نصوص المحاكاة الخاصة … في
 * ds/sim/texts.ts بالعربي، بحدود كلمات القسم 24.1 من الموجز»).
 *
 * Library-owned words come from the library dictionary (`ar`/`t`); only the
 * strings the specs assign to the simulation screens live here. Screen names
 * and section titles are names (≤ 4 words), buttons are imperative + object
 * (≤ 3 words), success is past passive — 24.1.
 */

/** §5.1 screen names (the §5.1 tables verbatim) — MC2/MC3: الشاشة الأولى
 *  «مشروعي الآن» بأ8 وس.now (والرئيسية ممنوعة كاسم تبويب §7). */
export const SCREEN_NAMES = {
  today: 'مشروعي الآن',
  finance: 'المالية',
  orders: 'الطلبات',
  delivery: 'التوصيل',
  driverOrders: 'التوصيل — الطلبات',
  myJobs: 'التوصيل — عملي',
  // المجموعة 4 (التوصيل 3.3 — التبويبات الأربعة 9.0 والشاشات الفرعية).
  driverLog: 'التوصيل — سجلّي',
  driverMine: 'التوصيل — ملفي',
  driverBooking: 'تفاصيل الحجز',
  // S-سائق (خطة 1.3): شاشات التقديم والأسعار والتعديل.
  driverApply: 'قدّم كسائق',
  driverApplyForm: 'التقديم',
  driverApplyStatus: 'حالة التقديم',
  driverWelcome: 'مرحباً بك',
  driverPrices: 'أسعاري',
  driverEdit: 'عدّل معلوماتي',
  driverFile: 'ملف السائق',
  /* MICRO-R7 (3/TEXTS الدفعة 3): عنوان صفحة السائقين «السائقون» بدل
     «دليل السائقين» — الاسم في مربع الشريط (h1) وما يُشتق منه. */
  driverDirectory: 'السائقون',
  savedListings: 'المحفوظة',
  products: 'منتجاتي',
  moneyReview: 'مطابقة الرصيد',
  // المساعدة والقص (خلف PANEL_NEXT_READY — لا مدخل)
  help: 'المساعدة',
  cropProject: 'صورة المشروع',
  cropPerson: 'صورتك',
  // الصناديق (خلف MONEY_NEXT_READY — لا مدخل والمفتاح مطفأ).
  funds: 'الصناديق',
  pricingTool: 'التكلفة والسعر',
  pricingSaved: 'حساباتي المحفوظة',
  hourTool: 'قيمة ساعة عملك',
  quantityTool: 'كم أحتاج أن أبيع؟',
  shareTool: 'نصيب المشروع من فاتورة',
  ideaTool: 'راجع فكرتك',
  paymentSchedules: 'مواعيد الدفع',
  // لوحة المؤشرات (MICRO-DASHBOARD-1.0 §3) + شاشة «أدواتي» (MICRO-TOOLS-1.0
  // §2.2 باسمه المعتمد «أدواتي» في كل مكان — قرارات أدواتي) — الشاشة
  // نفسها تُبنى في الجزء 4 / عند صاحبها.
  indicators: 'لوحة المؤشرات',
  incomeList: 'قائمة الدخل',
  financialPosition: 'المركز المالي',
  netWorthSources: 'مصادر صافي القيمة',
  tools: 'أدواتي',
  bookingDetail: 'تفاصيل الحجز',
  bookingForm: 'احجز توصيلاً',
  balances: 'مبالغ لدى السائقين',
  deliveryAdmin: 'التوصيل — المهام والبحث',
  market: 'السوق',
  // S-سوق (مواصفة السوق): أسماء الشاشات الجديدة — الثابتة منها؛ أما
  // اسم القسم (M-03) وعنوان النتائج (M-04) وخطوة المحرر (S-05) فتجاوزها
  // الشاشة نفسها بوسيط title (القرار 39: المربع يحمل اسم الشاشة).
  marketAllCats: 'كل الأقسام',
  marketCategory: 'القسم',
  marketResults: 'النتائج',
  marketListing: 'تفاصيل الإعلان',
  listingEditor: 'إعلان جديد',
  myListings: 'إعلاناتي',
  review: 'المراجعة',
  reports: 'البلاغات',
  drivers: 'السائقون',
  // S-مراجع (خطة 1.5): شاشات الإدارة الفرعية.
  adminDriverRequests: 'طلبات السائقين',
  adminDriverReview: 'مراجعة السائق',
  adminDriverRecord: 'سجل السائق',
  adminSuspend: 'إيقاف السائق',
  adminHoldings: 'لدى الإدارة',
  adminBooking: 'الحجز لدى الإدارة',
  adminSignals: 'الإشارات المتكررة',
  adminDocs: 'الوثائق',
  adminRoad: 'طلبات سائق لطريق',
  adminProject: 'المشروع',
  // S-مراجع (خطة 1.4): الشاشات المشتركة والزائر.
  usageChoice: 'كيف تريد استعمال مايكرو؟',
  notificationsSetup: 'الإشعارات',
  quickProject: 'مشروع جديد بسرعة',
  notifications: 'الإشعارات',
  movements: 'الحركات',
  settingsProject: 'إعدادات المشروع',
  settingsApp: 'إعدادات التطبيق',
  settingsAccount: 'إعدادات الحساب',
} as const;

/** Section titles (10.2 / §5.1). */
export const SECTIONS = {
  now: 'الآن',
  needsYou: 'يتطلب إجراءً',
  funds: 'الصناديق',
  movements: 'الحركات',
  debts: 'الديون',
  running: 'الجارية',
  log: 'السجل',
  list: 'القائمة',
  calendar: 'التقويم',
  myOrders: 'الطلبات',
  myJobs: 'مهامي',
  myListings: 'إعلاناتي',
  market: 'السوق',
} as const;

/** Sheet titles (the §5.1 actions' destinations + MC3's «عملية جديدة»). */
export const SHEETS = {
  project: 'تبديل المشروع',
  notifications: 'الإشعارات',
  ask: 'اسأل مايكرو',
  needsYouAll: 'كل ما يتطلب إجراءً',
  movement: 'سجّل حركة',
  newOperation: 'عملية جديدة',
  newOrder: 'طلب جديد',
  newDelivery: 'اطلب توصيلاً',
  newListing: 'أضف إعلاناً',
  report: 'أبلغ عن الإعلان',
} as const;

/**
 * MC3 — الأزرار السريعة الأربعة (C-07) بنفس الترتيب دائمًا، وتسمياتها
 * القصيرة في الصف وكلماتها الكاملة في ورقة «عملية جديدة» (أ7/د1).
 */
/** تصنيفات المصروف (§10.2) بكلماتها — صندوق مغلق بلا «توصيل طلب». */
/** أمر المالك 29/12/2026 (البند 8): قائمة واحدة للنماذج ومواعيد
 *  الدفع والتقارير والفلاتر بهذا الترتيب — «رواتب وأجور» و«اشتراكات»
 *  دخلا بعد الإيجار، وSCHEDULE_CATEGORIES (قائمة مواعيد الدفع
 *  المنفصلة) حُذفت: مواعيد الدفع تختار من هذه نفسها. */
export const EXPENSE_CATEGORIES = [
  { value: 'materials_packaging', label: 'مواد وتغليف' },
  { value: 'utilities', label: 'كهرباء ومياه' },
  { value: 'gas', label: 'غاز' },
  { value: 'rent', label: 'إيجار' },
  { value: 'salaries', label: 'رواتب وأجور' },
  { value: 'subscriptions', label: 'اشتراكات' },
  { value: 'transport', label: 'تنقّل' },
  { value: 'ads', label: 'إعلانات' },
  { value: 'tools', label: 'أدوات' },
  { value: 'equipment', label: 'معدات' },
  { value: 'other', label: 'أخرى' },
];

/** تصنيف الموعد يُخزَّن بتسميته (كما كانت SCHEDULE_CATEGORIES تخزنه)
 *  — وهذه مقابلاته في مفاتيح المصروف، واحد لواحد بلا تخمين (البند 8):
 *  «دفعت» من موعدٍ يستهل نموذج المصروف بتصنيف موعده. */
export const SCHEDULE_TO_EXPENSE: Readonly<Record<string, string>> = Object.fromEntries(
  EXPENSE_CATEGORIES.map((c) => [c.label, c.value]),
);

export const QUICK_ACTIONS = [
  { value: 'sale', label: 'بيع أو طلب', fullLabel: 'بيع أو طلب', op: 'sale', type: 'in' },
  { value: 'collect_pay', label: 'تحصيل أو سداد', fullLabel: 'تحصيل أو سداد', op: 'collect', type: 'in' },
  { value: 'expense', label: 'مصروف أو شراء', fullLabel: 'مصروف أو شراء', op: 'expense', type: 'out' },
  { value: 'owner', label: 'إيداع أو سحب', fullLabel: 'إيداع أو سحب شخصي', op: 'deposit', type: 'in' },
] as const;

/** القرار 81ب (MICRO-FINANCE-UI-1.1 §2.2): درج الأزرار
 *  السريعة — ثمانية بالترتيب الثابت واحد في «مشروعي الآن»
 *  و«المالية» معاً (اليد تحفظ المكان): «إيداع وسحب»
 *  و«تحصيل أو سداد» صار كل منهما زرين
 *  (كل اسم كلمة واحدة، وكل زر يفتح نموذجه على
 *  الخيار الصحيح مباشرةً) و«طلب» دخل
 *  الأربعة الأولى، و«تحويل» يظهر بصندوقين
 *  فأكثر (بصندوق واحد: سبعة). التسمية الكاملة
 *  (للقارئ) من عمود «للقارئ» في الجدول حرفيًا. */
export const QUICK_DRAWER = [
  { value: 'sale', label: 'بيع', fullLabel: 'بيع مباشر' },
  { value: 'collect', label: 'تحصيل', fullLabel: 'تحصيل من زبون' },
  { value: 'expense', label: 'مصروف', fullLabel: 'مصروف أو شراء' },
  { value: 'order', label: 'طلب', fullLabel: 'طلب جديد بموعد' },
  { value: 'pay', label: 'سداد', fullLabel: 'سداد دين عليك' },
  { value: 'withdraw', label: 'سحب', fullLabel: 'سحب لنفسك' },
  { value: 'deposit', label: 'إيداع', fullLabel: 'إيداع من مالك' },
  { value: 'transfer', label: 'تحويل', fullLabel: 'تحويل بين الصناديق' },
] as const;

/** أقسام «مشروعي الآن» بمانج (P-10 / 4.13) — كلمات العناوين حرفيًا. */
export const NOW_SECTIONS = {
  balance: 'رصيدك',
  todayOrders: 'طلبات اليوم والغد',
  overdueOrders: 'الطلبات المتأخرة',
  overdueReceivables: 'مستحقات متأخرة',
  receivables: (amount: string) => `المستحقات لك ${amount}\u00A0د`,
  payables: (amount: string) => `عليك ${amount}\u00A0د`,
  negativeBanner: 'الرصيد سالب، وقد توجد عملية غير مسجّلة.',
  startRecon: 'ابدأ المطابقة',
} as const;

/** The fixed simulation date line under the اليوم header (10.2 (1)). */
export const TODAY_LINE = 'الجمعة 27/11/2026';

/** The sim market search placeholder («ابحث في السوق»). */
export const MARKET_SEARCH = 'ابحث في السوق';

/** The «الكل» chip label (§2.2.5). */
export const ALL = 'الكل';

/** Order-list filter chips (§2.2.5 item 4): الكل، يحتاجك، الجارية، السجل. */
export const ORDER_FILTERS = [
  { value: 'all', label: 'الكل' },
  { value: 'needsYou', label: 'يتطلب إجراءً' },
  { value: 'running', label: 'الجارية' },
  { value: 'log', label: 'السجل' },
] as const;

/** صيغ اسم «طلب» الأربع لـarabicCount (نموذج 6-orders O02: العدد في عنوان
 * المجموعة كلمات عربية، لا رقماً خاماً). مصدر واحد لكل من يعدّ الطلبات
 * للمستخدم: قائمة «الطلبات» و«رسالة الصباح» في الإشعارات — حتى لا
 * تتفرق الصيغ فيختلّ العدد المعروض بين شاشة وأخرى. */
export const ORDERS_NOUN = { one: 'طلب', two: 'طلبان', few: 'طلبات', many: 'طلبًا' } as const;

/** The finance hero (§5.1 البلاطات + HeroSurface المالية) + MAIN-SCREENS 2.3. */
export const FINANCE_HERO = {
  /** MAIN-SCREENS 2.3 (P-30): تسمية البطل «رصيدك». */
  balanceLabel: 'رصيدك',
  /** MAIN-SCREENS 2.3 (P-30): «في 3 صناديق» — رابط إلى الصناديق. */
  fundsCount: (count: number) => (count === 1 ? 'في صندوق واحد' : count === 2 ? 'في صندوقين' : `في ${count} صناديق`),
  label: 'في الصناديق الآن',
  higher: (percent: string) => `${percent} أعلى من أمس`,
  lower: (percent: string) => `${percent} أدنى من أمس`,
  higherHidden: 'أعلى من أمس',
  lowerHidden: 'أدنى من أمس',
  source: (counted: string) => `من ${counted}`,
  /** 24.8 counted forms for «حركة». */
  counted: { zero: 'لا حركات', one: 'حركة واحدة', two: 'حركتان', few: 'حركات', many: 'حركة' },
} as const;

/** The needs-you reasons — MC2: كلمات مانج في مكانها (المستحقات المتأخرة
 *  s.overdue_receivables، وبيانات غير مكتملة l.incomplete، وطلبات بانتظار
 *  التحصيل من مُسلّم – بانتظار الدفع). عروض التوصيل والمقترحات تبقى على
 *  كلماتها (ما ليس في مانج يبقى على المراجع السابقة). */
export const NEEDS_YOU_REASONS = {
  quote: 'عروض أسعار سارية',
  overdueReceivable: 'مستحقات متأخرة',
  negativeFund: 'صناديق برصيد سالب',
  incomplete: 'بيانات غير مكتملة',
  deliveredUnpaid: 'طلبات بقيت لك',
  proposal: 'مقترحات تعذّر',
  draft: 'مسودات',
} as const;
