/**
 * The application state — ONE store (SA3), plain data, reducer-driven.
 * Every action the simulation can perform (the addendum's §5.4 flows, the
 * §9.أ journeys with the §4 corrections) is an action here; the screens only
 * dispatch. What the experimenter records persists on the device (owner
 * decision 2) through state/storage.ts.
 */
import type { AssistantConsent } from '../ask/assistant';
import type {
  Debt,
  Delivery,
  Driver,
  FundId,
  Listing,
  Movement,
  Order,
  ProjectId,
  ReviewItem,
  SimNotification,
  SimRole,
} from '../data/types';
/* البند 212ج: استيراد الأنواع بimport type بدل شروح import() داخلية
   (consistent-type-imports) — الأنواع وحدها فلا دورة تشغيل. */
import type { PaymentOccurrence, PaymentSchedule } from './paymentSchedule';
import type { AskResult } from '../ask/types';
import type { Booking, BookingDriver } from '../data/bookings';
import type { Product } from '../data/products';
import type { DeliveryAction, DeliveryUiState, DriverApplyState, DriverProfileEdit, DriverPriceBook } from '../delivery/types';
import type { MarketAvailability, MarketCondition, MarketListing, MarketOption, MarketPayment, MarketPricing, MarketTier } from '../data/marketTypes';
import type { PricingInput } from '../tools/pricing';
import type { CollectPayInput, ExpenseInput, OwnerMoneyInput, TransferInput } from './ownerForms';
import type { ProjectStage, ProjectStageBackup } from './projectStage';

/** أدواتي-1 «التكلفة والسعر» (5.7): حساب محفوظ على الجهاز. */
export interface PricingSavedAccount {
  id: string;
  /** وقت الحفظ للترتيب والعرض (الأحدث تعديلاً أولاً). */
  savedAt: string;
  /** مدخلات الحساب كاملة — منها المكونات وطريقة التكلفة (معيار 33). */
  input: PricingInput;
}

/** شريحة أدوات التسعير: المحفوظات دائمة، والجلسة عابرة. */
export interface PricingToolsState {
  /** المحفوظة على الجهاز (قرار المالك: المحاكي وحده يخزن). */
  saved: PricingSavedAccount[];
  /** الحساب المحفوظ المفتوح الآن — null = حساب جديد. */
  openSavedId: string | null;
  /** المسودة الجارية (عابرة للجلسة: تُسقط عند الحفظ على الجهاز). */
  draft: PricingInput | null;
  /** تغيير لم يُحفظ منذ الفتح أو آخر حفظ (5.8: الخروج يسأل). */
  dirty: boolean;
  /** سؤال الخروج قائم (زر/نظام/حافة — 5.8). */
  exitAsk: boolean;
  /** فشل آخر وصول للتخزين ولم يُعرض توسته بعد (35). */
  saveFailed: boolean;
  /** «حُذف الحساب.» يرافق وجهة الحذف (5.7) — عابر ولا يُخزن. */
  deletedNotice: boolean;
  /** لقطة التسعير قبل آخر «حفظ» في الطريق — تُستعمل مرة واحدة لو فشل
   *  الوصول للجهاز فيسحب الحفظ (الزر كما كان والمدخلات باقية)، وتُمسح
   *  بأي فعل غيره. عابرة للجلسة ولا يُخزن. */
  rollback: PricingToolsState | null;
}

/** A screen key (§5.1's map; navigation is plain internal state). */
export type Screen =
  | 'today' // مشروع اليوم
  | 'finance' // المالية
  | 'orders' // الطلبات — القائمة والتقويم طريقتا عرض لنفس الشاشة (بند 1)
  | 'movements' // الحركات — المجموعة الكاملة (10.2 (3))، شاشة فرعية من المالية
  | 'funds' // الصناديق (MICRO-FUNDS — خلف MONEY_NEXT_READY، شاشة فرعية من المالية)
  // المساعدة وقص الصورة (MICRO-HELP-PHOTO-INSTALL — خلف PANEL_NEXT_READY)
  | 'help' // المساعدة (H01/H02)
  | 'cropProject' // قص صورة المشروع — مربع (H03)
  | 'cropPerson' // قص صورتك — دائرة (H04)
  | 'delivery' // التوصيل
  | 'settingsProject' // إعدادات المشروع (P-11 — ACCOUNT-PANEL-1.0 §6)
  | 'settingsApp' // إعدادات التطبيق (ACCOUNT-PANEL-1.0 §6)
  | 'settingsAccount' // إعدادات الحساب (ACCOUNT-PANEL-1.0 §6)
  | 'driverOrders' // التوصيل — تبويب «الطلبات» (D-05 — السائق)
  | 'myJobs' // التوصيل — تبويب «عملي» (D-08 — السائق)
  | 'driverLog' // التوصيل — تبويب «سجلّي» (D-11 — السائق)
  | 'driverMine' // التوصيل — تبويب «ملفي» (D-13 — السائق)
  | 'driverBooking' // تفاصيل الحجز للسائق (D-06/D-09)
  | 'driverFile' // ملف السائق (O-04 — المالك)
  | 'driverDirectory' // دليل السائقين (ب2 — شاشة فرعية بلا TabBar)
  | 'pricingTool' // أدواتي-1: «التكلفة والسعر» (المالك — MICRO-TOOLS-1.0 §5)
  | 'pricingSaved' // أدواتي-1: حساباتي المحفوظة (5.7 — المالك)
  | 'hourTool' // أدواتي-2: «قيمة ساعة عملك» (MICRO-TOOLS-1.0 §4.1 — المالك)
  | 'quantityTool' // أدواتي-3: «كم أحتاج أن أبيع؟» (§4.2 — المالك)
  | 'shareTool' // أدواتي-4: «نصيب المشروع من فاتورة» (§4.3 — المالك)
  | 'ideaTool' // أدواتي-5: «راجع فكرتك» (§4.4 — المالك)
  | 'indicators' // لوحة المؤشرات (MICRO-DASHBOARD-1.0 §3) — الوكيل الأول
  | 'incomeList' // قائمة الدخل (§4.2 — تتبع فترة اللوحة)
  | 'financialPosition' // المركز المالي (§4.3)
  | 'netWorthSources' // مصادر صافي القيمة (§4.4)
  | 'paymentSchedules' // «مواعيد الدفع» (0.20.0) — بلا مدخل هذه الجولة
  | 'tools' // شاشة «أدواتي» (MICRO-TOOLS-1.0 §2.2) — مفتاح مؤقت حتى تسجيل صاحبها (الوكيل الثالث)؛ زر البطل مخفي قبلها
  | 'bookingDetail' // تفاصيل الحجز (O-10 — المالك)
  | 'bookingForm' // نموذج الحجز بخطواته (O-05 — المالك، عمق: L1.1/خطة 1.2)
  | 'balances' // مبالغ لدى السائقين (O-15 — المالك)
  | 'deliveryAdmin' // التوصيل: المهام والبحث (A-01 — الإدارة)
  | 'market' // السوق (S-سوق M-01 — الرئيسية)
  | 'marketAllCats' // كل الأقسام (S-سوق M-02 — فرعية)
  | 'marketCategory' // القسم (S-سوق M-03 — فرعية)
  | 'marketResults' // النتائج (S-سوق M-04 — فرعية)
  | 'marketListing' // تفاصيل الإعلان (S-سوق M-09 — فرعية بشريط تواصل)
  | 'listingEditor' // محرر الإعلان (S-سوق S-05 — عمق بثلاث خطوات ومعاينة)
  | 'myListings' // عروضي (المورد)
  | 'savedListings' // المحفوظة (قرار 50 — المورد)
  | 'products' // منتجاتي (P-22 — المالك، الكونسبت §9: تُقترح عند البيع)
  | 'moneyReview' // «راجع فلوسك» (الجزء 3 — القرار 81ج: المالك، تجمع أسئلة الطلبات والديون والعدّ)
  | 'review' // المراجعة (المراجع)
  | 'reports' // البلاغات (المراجع)
  | 'driverPrices' // أسعاري (D-14 — السائق، خطة 1.3)
  | 'driverApply' // قدّم كسائق (D-01 — المتقدم، خطة 1.3)
  | 'driverApplyForm' // التقديم بثماني خطوات (D-02 — المتقدم، خطة 1.3)
  | 'driverApplyStatus' // حالة التقديم (D-03 — المتقدم، خطة 1.3)
  | 'driverWelcome' // مرحباً بك (D-04 — السائق المقبول، خطة 1.3)
  | 'driverEdit' // عدّل معلوماتي (D-16 — السائق، خطة 1.3)
  /* ── S-مراجع (خطة 1.5): شاشات الإدارة الفرعية (المراجع) ── */
  | 'adminDriverRequests' // طلبات السائقين (A-02 — الإدارة)
  | 'adminDriverReview' // مراجعة تقديم وتعديل (A-03/A-04 — الإدارة)
  | 'adminDriverRecord' // سجل السائق بتبويباته (A-06 — الإدارة)
  | 'adminSuspend' // إيقاف سائق (A-07 — الإدارة)
  | 'adminHoldings' // حجوزات لدى الإدارة واعتراضاتها (A-08 — الإدارة)
  | 'adminBooking' // حجز لدى الإدارة وورقة إغلاقه (A-09 — الإدارة)
  | 'adminSignals' // الإشارات المتكررة (A-11 — الإدارة)
  | 'adminDocs' // الوثائق المنتهية والقريبة (A-12 — الإدارة)
  | 'adminRoad' // طلبات «أريد سائقاً» مجمّعة بالطريق (A-13 — الإدارة)
  | 'adminProject' // المشروع (A-15 — الإدارة)
  /* ── S-مراجع (خطة 1.4): الشاشات المشتركة والزائر ── */
  | 'usageChoice' // كيف تريد استعمال Micro؟ (G-01 — المستخدم الجديد)
  | 'notificationsSetup' // فعّل الإشعارات وجرّبها (G-05 — الإعدادات)
  | 'quickProject' // مشروع جديد بسرعة (V-04 — مستخدم بلا مشروع)
  | 'drivers' // السائقون (المراجع)
  | 'notifications'; // صفحة الإشعارات الكاملة (micro-r4/1 §1 — خلف NOTIFY_ORDERS_NEXT_READY، أمر المالك 26/12)

/**
 * قرار 21 (سوق v1 — الجزء 5): شاشات تصفح السوق التي يبقى فيها شريط
 * التبويبات (هذه القاعدة في السوق تُقدَّم على قرار 30 في المعيار).
 * M-09 (شريط التواصل مكانه) وS-01 وS-05 خارجها — ولا شريطان سفليان.
 */
export const MARKET_BROWSE_SCREENS: readonly Screen[] = [
  'market', // M-01
  'marketAllCats', // M-02
  'marketCategory', // M-03
  'marketResults', // M-04
  'savedListings', // M-11
];

/** كل شاشات السوق (تصفح وقراءة ونشر) — لضغط تبويب السوق «من داخل السوق». */
export const MARKET_SCREENS: readonly Screen[] = [
  ...MARKET_BROWSE_SCREENS,
  'marketListing', // M-09
  'myListings', // S-01
  'listingEditor', // S-05
];

/** HOW the current screen arrived (M5 ح08/ح10: forward أو تبويب). */
export type NavKind = 'tab' | 'forward' | 'back';

/* ── S-مراجع (خطة 1.5): شريحة الإدارة — كلها بذور تجربة كما الحجوزات،
   تُحفظ على الجهاز مع بقية الشرائح المسجّلة. ── */

/** بلاغ وصل الإدارة من مستخدم (G-06). */
export interface AdminReport {
  from: 'owner' | 'driver';
  /** سبب البلاغ كما اختاره المبلّغ. */
  reason: string;
  /** تفاصيله الحرة (اختياري). */
  details: string;
  /** الحجز الذي بلّغ عنه إن كان من داخل حجز. */
  bookingId?: string;
  /** وقت الإرسال (ساعة المحاكاة). */
  at: string;
}

/** قرار إغلاق حجز لدى الإدارة (A-09). */
export interface AdminCloseDecision {
  outcome: 'done' | 'notDone';
  /** على من يُحتسب؟ السائق أو المشروع أو لا أحد. */
  charge: 'driver' | 'project' | 'none';
  /** الملاحظة الإلزامية التي تصل الطرفين. */
  note: string;
}

export interface AdminState {
  /** A-03: قرار كل وثيقة متقدم — المفتاح `${driverId}:${kind}`. */
  docDecisions: Record<string, 'accepted' | 'rejected'>;
  /** A-11: أطراف تجاهلتها الإدارة — تخرج من الطابور حتى إشارة جديدة. */
  ignoredSignals: string[];
  /** G-06: البلاغات التي وصلت الإدارة ولم تُعالج بعد. */
  reports: AdminReport[];
  /** A-09: قرارات الإغلاق لكل حجز أُغلق. */
  closed: Record<string, AdminCloseDecision>;
  /** A-10: قرارات اعتراض «لم يحضر» لكل حجز — uphold يثبّته. */
  noShowDecisions: Record<string, { uphold: boolean; note: string }>;
  /** A-16: سجل التنبيهات المرسلة. */
  alerts: { to: 'driver' | 'owner'; text: string; at: string }[];
  /** A-13: طلبات «أريد سائقاً» الحية التي أرسلها أصحاب المشاريع (O-03) —
 *  فوق البذور، مجمّعة بالطريق في الشاشة. */
  roadRequests: { from: string; to: string; day: string; at: string }[];
  /** A-15: المشاريع الموقوفة عن حجز التوصيل (ر-أ7). */
  suspendedProjects: string[];
  /** G-05: إشعارات الجهاز مفعّلة (مفتاح المحاكاة — الافتراضي مفعّل). */
  notificationsEnabled: boolean;
  /** G-01/V-04: اسم المشروع الذي أنشأه المستخدم الجديد (بلا مشروع بعده). */
  quickProjectName: string | null;
}

/** ما يعكسه «تراجع» قطعة «تم الحفظ» — صورة ما أنشأه الحفظ وما مسّه،
 *  فيعيد كل شيء كما كان بالضبط (أمر المالك 29/12/2026): الحركات
 *  المنشأة تُرفع، والديون تعود لصورتها قبل الحفظ (null = أُنشئ
 *  بالحفظ فيُرفع)، ودفعات مواعيد الدفع كذلك. */
export interface SavedNoticeUndo {
  /** الحركات التي أنشأها الحفظ — إزالتها تعيد كل الأرصدة. */
  movementIds: readonly string[];
  /** الديون التي مسّها الحفظ: قبل = صورتها قبل الحفظ، وnull = أُنشئ
   *  بالحفظ فيُرفع برمّته. */
  debts?: ReadonlyArray<{ id: string; before: Debt | null }>;
  /** دفعات مواعيد الدفع التي أُغلقتت مع الحفظ: قبل = صورتها، وnull =
   *  سجلّ الدفعة أُنشئ بالحفظ فيُرفع. */
  occurrences?: ReadonlyArray<{ id: string; before: PaymentOccurrence | null }>;
}

/** قطعة «تم الحفظ» المشتركة فوق Toast (أمر المالك 29/12/2026) —
 *  5 ثوانٍ، والجديد يحل محل القديم كما Toast. */
export interface SavedNoticeState {
  /** يتصاعد مع كل إظهار — مفتاح التركيب يعيد حركة الدخول. */
  key: number;
  /** النص («تم الحفظ»). */
  label: string;
  /** «تراجع» — يظهر فقط حين يمكن عكس الحفظ. */
  undo?: SavedNoticeUndo;
  /** «عرض» — وجهة تفتح بلمسة الزر: شاشة تُنتقل إليها، أو ورقة
   *  (مثل صفحة الطلب المحفوظ للتو — الجولة 4 البند 4). */
  view?: SavedNoticeView;
}

/** وجهة «عرض» في قطعة «تم الحفظ»: شاشة أو ورقة — واحدة لا غير. */
export type SavedNoticeView =
  | { screen: Screen }
  | { sheet: string };

/** The transient UI slice — never persisted (the app opens at the role screen every time). */
export interface UiState {
  screen: Screen;
  /** M5 — how this screen arrived: تبويب (الافتراضي) أو forward (شاشة فرعية) أو back. */
  navKind: NavKind;
  /** الجولة 4 البند 3: «ادخل» في شريط الزائر يفتح الشاشة الأولى بلا حركة
   *  الشعار — علم طلب فتح الرحلة (تقرأه App مع بذرة ‎?start= المحلية). */
  startFlowOpen: boolean;
  /** S-مراجع (خطة 1.4 — G-02): رأى صاحب المشروع نص المسؤولية عند أول
   *  «راجع الطلب» (O-07) — عابر في الجلسة كما بقية شريحة الواجهة. */
  responsibilitySeen: boolean;
  /** M5 — الشاشة الفرعية تعرف الشاشة التي جاءت منها ليرجع إليها (ui/back وuseEdgeBack):
   *  رأس سلسلة الرجوع (#56) — آخر عنصر في navStack دائماً. */
  prevScreen: Screen | null;
  /** #56 (DIAGNOSIS) — سلسلة الرجوع الحقيقية: كل انتقال forward يدفع
   *  الشاشة التي غادرها (أو `from` الصريح) على السلسلة، وكل ui/back يخرج
   *  آخرها — فالرجوع يعمل بعد أي عمق (تبويب ← فرعية ← نموذج ← تفاصيل)
   *  خطوة خطوة، لا مستوى واحداً فقط كما كان M5-أ. الرجوع إلى رأس السلسلة
   *  هو prevScreen، والتبويب يصفّرها كلها. */
  navStack: Screen[];
  /** The calendar's selected day (ر3.2). */
  selectedDate: string | null;
  /** ملاحظات المالك 0.3.14 (بند 1) — «القائمة» و«التقويم» طريقتا عرض لنفس
   *  شاشة الطلبات لا شاشتان: العنوان والمبدّل وشريط التبويبات ثابتة، والمحتوى
   *  تحت المبدّل يتبدل بتلاشٍ فقط (ح10 بلا انزياح — بلا انزلاق ولا إزاحة).
   *  لا زر رجوع في التقويم، ورجوع أندرويد يعود من التقويم إلى القائمة (ت6). */
  ordersView: 'list' | 'calendar';
  /** The market listing whose details are open (ر5.1). */
  openListing: string | null;
  /** The open object/form sheet id, or null. */
  sheet: string | null;
  /** FLASH-AUDIT-1 (الوكيل الثالث): سلسلة الأوراق — ورقة فوق ورقة تُدفع
   *  سابقتها هنا بدل استبدالها، وإغلاق العليا يكشف التحتية (عقد أوراق
   *  السوق وحده يبقى استبدالًا: أوراقه الحية تقرأ ui.sheet مباشرة). */
  sheetStack: string[];
  /** المجموعة 3 (MAIN-SCREENS §5): لوحة الحساب الجانبية مفتوحة — مدخلها
   *  مربع الحساب وحده، ولها مدخلها الخاص في التاريخ (ت6). */
  accountPanel: boolean;
  /** مفاتيح الإشعارات (K09): المفتاح الرئيسي وماذا يصلك — في الحالة
   *  كي تُحفظ على الجهاز وتظهر في كل مكان (الجزء 2، الأثر المحفوظ). */
  notifyPrefs: { enabled: boolean; orders: boolean; finance: boolean; delivery: boolean; market: boolean };
  /** القائمة الجديدة: طبقة داخلية مفتوحة فوقها (k05..k10 والمساعدة
   *  ونزّل مايكرو كطبقة) — الجسر يغلقها قبل اللوحة عند رجوع الهاتف. */
  panelPage: string | null;
  /** MICRO-R8/3 ‏5-wipe (W17–W20): المسح نجح على السيرفر وبقي تنظيف
   *  هذا الهاتف (النسخة القديمة فيه) — فبداية «مشروعي الآن» تعرض «بقي
   *  تنظيف هذا الهاتف.» مع «أعد المحاولة» (W19)، وصف المسح في «إعدادات
   *  المشروع» يصير «نظّف هذا الهاتف» (W20). يُصفَّر حين ينجح التنظيف. */
  phoneCleanupPending: boolean;
  /** M7/ح26 — الوصل المعلّق: الحفظ يسجّله، وLandedWatcher يفعّله لحظة
   *  onClosed (ت11 الجديد: بعد onSaveShown ثم إغلاق الورقة). */
  landPending: LandState | null;
  /** V05 (MICRO-EDIT-MOVEMENT — خلف MONEY_NEXT_READY): حركة أُلغيت
   *  للتو — توست «تراجع» في الشاشة تحتها يعيدها كاملة (أمر المالك
   *  26/12/2026: الإلغاء ثم «تراجع» يعيد كل شيء). */
  cancelToast: string | null;
  /** أمر المالك 29/12/2026 — قطعة «تم الحفظ» المشتركة فوق Toast:
   *  بعد الحفظ من النموذج قطعة واحدة فوق Toast الموجود 5 ثوانٍ،
   *  تقبل «تراجع» (فعل منفصل عن «إلغاء العملية» — يعيد كل شيء كما
   *  كان ولا يطلب اسماً) وتقبل «عرض» بوجهة. ساكنة الشكل في
   *  screens/SavedNotice.tsx والحفظ يسجّلها من reducer. */
  savedNotice: SavedNoticeState | null;
  /** M7/ح26 — الإضاءة النشطة على الصفوف (فريكونت افتراضيًا) — تُطفأ عند
   *  onLandedEnd من LandedWatcher. */
  land: LandState | null;
  /** M8/ح38 — آخر «حذف من المتتبّع»: الطلب وموضعه للتراجع (ح27 «تراجع»). */
  lastDetrack: { order: Order; index: number } | null;
  /** conf91 ج3 (PS-4): مفتاح منع التكرار لدفعة الموعد. */

  /** M8/ح16 — ما وصل والمستخدم بعيد عن الأعلى: محجوز حتى يضغط الشريط
   *  أو يعود للأعلى بنفسه (ت12). */
  heldNew: string[];
  /** S3 (K1.3 — L8 والقرار 27): البحث المعتمد في الشاشة الحالية (مربع
   *  الشريط). يصفّر مع كل انتقال (ui/navigate وui/back وrole/change):
   *  «البحث المعتمد يبقى حتى clear في سطره، أو مغادرة الشاشة». الشاشة
   *  تقرؤه وتفلتر قوائمها به، والشريط يعرضه في سطر «بحث: {النص}». */
  search: string;
  /** قرار 21 (سوق v1): المربع الموسّع يخفي شريط التبويبات (البحث صفحة
   *  فوق الشاشة — K1.3). يفتح بui/searchOpen ويطوى بui/searchClose،
   *  وكل انتقال يطويه. */
  searchOpen: boolean;
  /** أمر المالك 28/12 (الجزء 2 — §6: «نتيجة ← شاشتها ← رجوع: شاشة
   *  البحث كما كانت، بكلمتها ونتائجها. لوحة المفاتيح لا تُفتح»):
   *  جلسة رجوع البحث — يضعها مضيف البحث عند فتح نتيجة (الشاشة
   *  صاحبة البحث والكلمة المكتوبة فيه)، ويستهلكها ui/back حين تهبط
   *  الرجعة على شاشتها: يفتح البحث (searchOpen=true) والمضيف يبني
   *  مسودته من كلمتها — فترجع شاشة البحث بكلمتها ونتائجها بلا لوحة
   *  مفاتيح (التركيب الأولي بلا تركيز). تُلغى بإغلاق البحث
   *  (ui/searchClose — §3 «إلغاء ما كُتب») وبمغادرة التبويب. */
  searchReturn: { screen: Screen; query: string } | null;
  /** MICRO-R8 (القسم 4): لافتات «أول…» التي عُرضت وخرج المالك من الشاشة
   *  بعدها — كل لافتة تظهر مرة واحدة في الجلسة. */
  firstSeen?: Partial<Record<'order' | 'amount' | 'delivery', boolean>>;
  /** MICRO-R8: بطاقة «كم معك الآن؟» مفتوحة فوق «رصيدك —» (ضغط «اكتب كم
   *  معك» يرجع إلى البطاقة نفسها). */
  openingCardOpen?: boolean;
  /** قرار 21 (سوق v1 — سلوك TabBar): آخر شاشة تصفح سوق (M-01..M-04
   *  وM-11) كان فيها — يرجع إليها تبويب السوق من تبويب آخر، كما
   *  تُركت بفلاترها وترتيبها وموضع تمريرها. */
  lastMarketScreen: Screen | null;
  /** M11/ت17 — طلب Ask جارٍ: السؤال حتى يحسمه AskWatcher — يعبر إغلاق
   *  اللوحة فتُظهر AskButton أن التفكير ما زال جاريًا (ت17). */
  askPending: string | null;
  /** M11/ت17 — جواب Ask الأخير (يُعرض في ورقة Ask). */
  askResult: AskResult | null;
  /** M11/4.2 — نقطة غير المقروء: جواب وصل واللوحة مغلقة؛ تُمسح عند فتح
   *  ورقة Ask. النقطة الوحيدة على زر Ask (4.2). */
  askUnread: boolean;
  /** توصيل 3.3 §9.0 (تبويب «سجلّي»): نقطة إن وُجد تقييم جديد لم يره —
   *  تُشعل عند تقييم حجز السائق، وتمسح بفتح «سجلّي». عابرة كنقطة Ask. */
  driverRatingsUnread: boolean;
  /** §7.10 — السؤال المعدّ من AskAboutThis: يصل حقل Ask قابلًا للتحرير
   *  بلا إرسال (ق1) — يُمسح بعد أول قراءة للورقة. */
  askPrefill: string | null;
  /** MICRO-R6 §3 (القرار 93) — الدعوة مسلّحة على «مشروعي الآن» الآن:
   *  AskButton يلعب invite فوراً (انتظار الهدوء عند InviteGate)،
   *  وينقشع عند onInviteEnd. عابر — لا يُحفظ. */
  inviteArmed: boolean;
  /** MICRO-R6 §3 — البطاقة تحت الزر ظاهرة (MicroLogoTip في parts.tsx):
   *  تفتح مع سلاح الدعوة إن كانت أهلها (أول يومين، مرة في اليوم —
   *  يومها يُسجّل لحظة فتحها)، وتنقشع بمدتها أو بأي ضغطة. عابر. */
  tipOpen: boolean;
  /** MICRO-R6 §4 (القرار 93) — عودة الشعار إلى الزر: لقطة مكان
   *  المحادثة لحظة الإغلاق (شعار الوسط إن كانت فارغة، وإلا لقطة
   *  السؤال الأول) — منها يعود شعار الزر. عابرة — لا تُحفظ. */
  askReturnShot: { left: number; top: number; size: number; shape?: unknown } | null;
  /** MICRO-R6 §4 — يُرفع مرة لكل إغلاق فتعيد AskButton الشعار من
   *  اللقطة نفسها (run يعيد الحركة الواحدة). */
  askReturnRun: number;
  /** جولة الإعدادات (ACCOUNT-PANEL-1.0 §6، أمر المالك 2026-12-06):
   *  تعديلات الصفحات الثلاث التي تُعرض في هذه الجلسة — الحفظ وتغيير
   *  الصورة يُتظاهر بهما في المحاكاة فقط (المكتبة واجهة فقط) فتعيش
   *  التعديلات في الشريط العابر وتقرأها شاشة الإعدادات وشريط السياق. */
  settingsEdits: {
    /** أسماء المشاريع المحرَّرة (P-11: الاسم الإلزامي). */
    nameOverrides: Partial<Record<string, string>>;
    /** شعار المشروع (data URL) — EntityMark lg بـsrc. */
    projectLogo: string | null;
    /** صورة الحساب الشخصية (data URL). */
    personPhoto: string | null;
    /** اسم الحساب المحرَّر. */
    personName: string | null;
    /** MICRO-R8 (البند 4): إذن الحساب للمساعد الذكي — مرة واحدة (granted)،
     *  أو رفض سابق فلا يُسأل ثانية (refused)، أو أوقف من «الخصوصية»
     *  (stopped). ولا شيء منه: بطاقة الإذن على أول سؤال غير مفهوم. */
    assistant?: AssistantConsent;
  };
  /** المطابقة (P-50–P-53): جولة مطابقة جارية بمدخلات الموجود — عابر في
   *  الجلسة (الإجابات المحفوظة حركات حقيقية تبقى؛ والخروج بالنص «لاحقاً»
   *  يترك المطابقة نفسها غير محفوظة — §7.2). */
  recon: ReconSession | null;
}

/** المطابقة (P-50–P-53) — جولة جارية: ما أدخله المستخدم لكل صندوق
 *  (المسجّل يُحسب حيًّا من الحركات كل عرض)، والخطوة الحالية، والفرق
 *  المتبقي للافتتاحي غير المعروف بعد أول «التالي» (§7.3). */
export interface ReconSession {
  /** خطوات التدفق: 50 الأرصدة ← 51 اقتراح التحويل ← 52 أسئلة الفرق ← 53 النتيجة. */
  step: 50 | 51 | 52 | 53;
  /** مدخلات الموجود لكل صندوق (null = «مطابق») — النقد أولًا. */
  countings: { fund: FundId; counted: number | null }[];
  /** اقتراح التحويل المعلّق في الخطوة 51 (بعد احتسابه من الفروق). */
  proposal: { amount: number; from: FundId; to: FundId } | null;
  /** الصندوق الجاري أسئلته في الخطوة 52 (النقد أولًا)، أو null بعد الفراغ. */
  questionFund: FundId | null;
  /** نتيجة الافتتاحي غير المعروف المحسوبة عند «التالي» (§7.3) — الفرق
   *  السالب المتبقي لأسئلة «أقل». */
  unknownRemaining: number;
  /** سطور النتيجة (P-53): «يوجد نقص/توجد زيادة … غير مفسَّر/ة» لكل
   *  صندوق بقي فيه فرق عند «إنهاء» (Q19). */
  resultLines?: string[];
  /** الجزء 3 (§8): عدد نماذج أسئلة الفرق المفتوحة في الجلسة — مراجعة
   *  العودة «نظيفة» فقط إن انتهت بلا فرق غير مفسَّر وبلا أي منها. */
  questionsAsked?: number;
}

/** ح26 — صفوف تُضاء مرساةً واحدة بعد إغلاق ورقة الحفظ. */
export interface LandState {
  ids: string[];
  kind: 'frequent' | 'rare';
}

/** One task's session record (§5.4.2: يُسجّل في الذاكرة: الزمن والضغطات والأخطاء). */
export interface TasksState {
  /** The index of the task marked «الحالية», or null. */
  current: number | null;
  /** Per task: أُنجزت / تُخطيت / لا شارة (null). */
  statuses: ('done' | 'skipped' | null)[];
  /** The current task's timer (ms since start). */
  startedAt: number | null;
  /** Presses since the current task started. */
  taps: number;
  /** Error messages that appeared since it started. */
  errors: number;
}

/** الضغطة الطويلة (القرار 86): سيناريو «الهاتف» الذي تختاره لوحة
 *  المحاكاة، والنص الجاهز الذي «يسمعه» الميكروفون المحاكى. تعريفهما
 *  هنا لا في voice.ts كي لا يدور الاستيراد (المخزن يملك الأنواع،
 *  وvoice.ts يستوردها). */
export type AskVoiceScenario = 'allow' | 'deny' | 'unsupported' | 'silence' | 'nostart';
export type AskVoiceScriptId = 'expense' | 'yes' | 'question';

/** The simulation toggles (addendum §5.7 item 2 — amounts hidden rides its own field). */
export interface SimToggles {
  /** بلا اتصال — every save fails and stays a draft. */
  offline: boolean;
  /** تحميل بطيء — every screen/sheet open waits sim.slow-ms with a skeleton. */
  slow: boolean;
  /** خطأ في الحفظ — every save fails while on. */
  saveError: boolean;
  /** MICRO-R8 (البند 4، C11): فشل إرسال السؤال إلى المساعد الذكي — كل
   *  إرسال يفشل ما دام التبديل مفتوحاً، والإذن باقٍ. */
  assistantFail: boolean;
  /** وضع السائق — density="large" everywhere, all roles. */
  driverMode: boolean;
  /** O-16 (3.3 §7.3): حجز التوصيل موقوف للمشروع — حالة تصل من الإدارة
   *  في الإنتاج؛ هنا مفتاح محاكاة لعرضها على O-01/O-04/O-09. */
  deliverySuspended: boolean;
  /** خط 200% — root font scale 200% (bound to the identity panel's font scale). */
  font200: boolean;
  /**
   * م4 (تشخيص الهاتف 0.3.13 — قرار المالك): الشريط العلوي (التاريخ والنسخة
   * والمهام) مخفي افتراضيًا في التجربة — يظهر فقط من لوحة المحاكاة بمفتاح
   * «إظهار شريط المطوّر». رقم النسخة يبقى ظاهرًا صغيرًا أسفل شاشة الأدوار
   * فقط ولوحة المحاكاة تفتح منه (ضغطة مطوّلة). الإعادة الافتراضية عند كل
   * فتح — الأداة ليست جزءًا من التجربة.
   */
  devBar: boolean;
  /**
   * ملحق الحركة 1.1 — «وضع التقييم: أظهر حركات الهوية في كل فتح»
   * (طلب المالك، البند 9): مفعّل افتراضيًا — ح32 بالشعار الكامل في كل
   * فتح، و ح41 في كل دخول لـ«مشروعي الآن» بعد 3000ms هدوء بتخطي الأهلية،
   * وتسمية «اسأل» دائمًا. بإطفائه: القواعد الحقيقية للملحق (ح32 أول فتح
   * فقط و ح33 بعده، و أهلية ح41 كاملة). أداة المحاكاة وحدها — لا يمس
   * ما ينتقل إلى المكتبة.
   */
  evaluation: boolean;
  /** المطابقة (P-50–P-53، أمر المالك 0.18.0): رصيد الكاش الافتتاحي
   *  «غير معروف» — يعرض «غير معروف حتى المطابقة» في المطابقة وينطفئ
   *  بعد أول مطابقة تُتم (§7.3: بعدها يصير الصندوق معروفًا). */
  unknownOpening: boolean;
  /* ── الضغطة الطويلة (القرار 86 — MICRO-ASK-VOICE-1.0، 25/12/2026):
     لوحة المحاكاة وحدها تختار حالة «الهاتف» للصوت (VOICE-DECISIONS 2:
     السماح والرفض وعدم الدعم والصمت وعدم البدء تُختار من اللوحة لا من
     شاشات المستخدم) — المفتاح أداة تجربة لا حالة منتج. */
  /** الهاتف يسمح للميكروفون (السماح الافتراضي)، أو يرفضه (سطر
   *  voice.permission ولا تسجيل)، أو لا يدعم التسجيل أصلاً (لا زر mic
   *  وسطر «التسجيل غير متاح»)، أو «الصمت» (التسجيل يعمل ولا يُسمع كلام —
   *  حارس العشر ثوانٍ يوقفه وحده، القسم 4 حالة 14)، أو «عدم البدء»
   *  (سمح لكن المتصفح لا يبدأ وحده: الضغطة الطويلة تفتح بلا تسجيل،
   *  وسطر «اضغط الميكروفون للتسجيل.» — حالة 9). */
  voice: AskVoiceScenario;
  /** النص الجاهز الذي «يسمعه» الميكروفون المحاكى (القسم 4: بصوت محاكى
   *  ونص جاهز): جملة نية س6/س7 للرحلة، أو «نعم» لحالة 7 (لا تؤكد)، أو
   *  سؤال يرد عليه المحرك. */
  voiceScript: AskVoiceScriptId;
}

/** The identity panel's live overrides (§5.6) — applied in memory only. */
export interface IdentityOverrides {
  brandAnchor: string | null;
  brandText: string | null;
  brandData: string | null;
  brandSignal: string | null;
  canvas: string | null;
  /** sim.radius-scale: 0.5 / 1 / 1.5. */
  radiusScale: number;
  /** sim.density-scale: 0.75 / 1 / 1.25. */
  densityScale: number;
  /** 100 / 150 / 200 (%). */
  fontScale: number;
}

/** The store. */
/** لقطة أعمدة «راجع فلوسك» قبل الجواب (ق3 «تراجع»): الحالة غير قابلة
 *  للتغيير فالمراجع إلى المصفوفات القديمة لقطة ثابتة — استرجاعها يعكس
 *  العملية ويعيد الرصيد وعدد العمليات كما كانا. */
export interface ReviewSnapshot {
  orders: readonly Order[];
  debts: readonly Debt[];
  movements: readonly Movement[];
  /** أمر 24/12 (ج1): تراجع جواب الدفعات يعيد سجلاتها مع الحركات
   *  — تعود الدفعات مفتوحة بعد التراجع (لا سجل مدفوع بلا حركته). */
  paymentOccurrences: readonly PaymentOccurrence[];
}

export interface SimState {
  /** The data version this snapshot was written by (storage migration gate). */
  version: number;
  /** Ephemeral — the role screen shows at EVERY app open (§5.8); 'guest' = the visitor shell, null = the role screen. */
  role: SimRole | null;
  /** The owner's active project (switching projects §04). */
  project: ProjectId;
  /** أمر الجولة 4 البند 3 («ابدأ من جديد»): المشروعات التي مُسحت بياناتها —
   *  ياسمين بياناته في الحالة فتُمسح من مصدرها، والريف حركاته عرض ثابت
   *  (REEF) فيُعلَّم هنا ليُعرض فارغاً (projectView وbarSearch يقرآه). */
  wipedProjects?: ProjectId[];
  /** MICRO-R8 (القسم 4 — مشروع جديد فارغ ومالك بلا مشروع): مرحلة
   *  المشروع تُشتق من البيانات (projectStage.ts) — و'none' علم صريح:
   *  المالك لم ينشئ مشروعاً بعد. */
  noProject?: boolean;
  /** MICRO-R8: بيانات المشروع المزروع قبل دخول مرحلة الفراغ من صفحة
   *  السيناريوهات (project/enter-stage) — تُستعاد كاملة بالعودة إلى
   *  'active'، فلا تتغيّر بيانات Zman Greens في السيناريو العادي. */
  stageBackup?: ProjectStageBackup;
  /** MICRO-R8: رصيد بداية المشروع — 'unasked' لم يُكتب (بطاقة «كم معك
   *  الآن؟» مكان بطاقة الرصيد)، 'skipped' ضغط «لاحقاً» («رصيدك —»)،
   *  'written' كتب المبلغين. غائب = السيناريو العادي (رصيد معروف). */
  openingState?: 'unasked' | 'skipped' | 'written';
  /** MICRO-R8: الصناديق التي تُرك حقلها فارغاً في «كم معك الآن؟» — رصيدها
   *  «—» لا صفر (حتى مع 'written'). */
  openingUnknown?: FundId[];
  /** MICRO-R8: يوم إنشاء المشروع الجديد (ISO) — «أكمل متى شئت» يختفي بعد
   *  7 أيام منه ولا يرجع إلا بعد مسح بيانات المشروع؛ وغائبه = السيناريو
   *  العادي (لا لافتات «أول…» ولا «أكمل متى شئت»). */
  projectCreatedAt?: string;
  /** MICRO-R8: فُتح السوق مرة واحدة على الأقل — صف «ابحث عن مورّد»
   *  يختفي بعدها. */
  marketOpened?: boolean;

  /** الصناديق (MICRO-FUNDS — خلف MONEY_NEXT_READY): بعد الدمج يصير
   *  المال كله في الكاش ومكان الحساب إطار متقطع «افصل الحساب» —
   *  حركات الحساب القديمة تبقى باسمه. */
  fundsMerged?: boolean;
  /** F02/F03: الحساب لم يُضَف بعد — مكانه إطار متقطع «أضف الحساب»
   *  والصفحة تعمل بالكاش وحده. */
  fundsAccountMissing?: boolean;
  /** F07: رصيد الحساب غير معروف (أُضيف بـ«لا أعرف الآن») — بطاقته
   *  «غير معروف» والمجموع كذلك، و«ادمج الصندوقين» يفتح المراجعة. */
  fundsAccountUnknown?: boolean;
  /** قص الصورة (MICRO-HELP-PHOTO-INSTALL §2 — أمر المالك 27/12/2026):
   *  الصورة المقصوصة 512×512 تُحفظ على الجهاز (data URL) وتبقى بعد
   *  إعادة الفتح — شريحة محفوظة (لا تُمسح مع ui العابر). */
  photos: {
    /** شعار المشروع المقصوص (مربع 22%). */
    project: string | null;
    /** صورة الحساب الشخصية المقصوصة (دائرة). */
    person: string | null;
  };
  /** «مواعيد الدفع» (0.20.0 — القرار 81ج): جدولا payment_schedule
   *  وpayment_occurrence (بيانات عادية R-17، تذكير لا قيد — PS-2). */
  paymentSchedules: PaymentSchedule[];
  paymentOccurrences: PaymentOccurrence[];
  /** «راجع فلوسك» (الجزء 3 — القرار 81ج): أجوبة الخطوات تُحفظ فوراً
   *  بعمليتها (L15)، و«آخر مراجعة» عند «إنهاء» وحده (§3.4). */
  reviews: {
    /** جواب كل طلب متأخر (يُحفظ فوراً مع عمليته). */
    orders: Record<string, 'delivered' | 'cancelled' | 'stillOpen'>;
    /** جواب كل دين مفتوح. */
    debts: Record<string, 'settled' | 'stillOpen'>;
    /** جواب خطوة «دفعات فات موعدها» (§3.2-2 — خلف مفتاح 0.20.0):
     *  المفتاح معرّف المجموعة (scheduleId)، والقيمة جواب السؤال
     *  المجمّع (2.6) أو الفردي — الجواب يُحفظ والبطاقة تبقى منطوية
     *  عليه (ق2) حتى إتمام العدّ فتبدأ مراجعة نظيفة. */
    payments: Record<string, 'paidAll' | 'somePaid' | 'notPaid' | 'paid' | 'skipped'>;
    /** تاريخ آخر مراجعة مكتملة (عدّ وصل «إنهاء») — ISO أو null. */
    lastDone: string | null;
    /** آخر مراجعة نظيفة: بلا فرق غير مفسَّر وبلا أسئلة فرق (§8). */
    lastClean: boolean;
    /** أسطر الفرق غير المفسَّر من آخر عدّ (نصوصها القائمة). */
    lastResult: string[];
    /** محاكاة الانقطاع (مفتاح اللوحة): > 0 = مرّ هذا العدد من الأيام
     *  على آخر تسجيل بدل حسابه من آخر حركة. */
    simAbsenceDays: number;
  };  /** Ephemeral — the guest pressed «دخول تجريبي» → a registered buyer with no project (§5.1/§5.8). */
  buyer: boolean;
  /** Amounts hidden (ر2.4) — persists across sections and reopens. */
  amountsHidden: boolean;
  /** فترة لوحة المؤشرات المختارة (§3.1: محفوظة بين الزيارات عند المضيف
   *  — معيار 8: بعد «سنة» وإغلاق التطبيق وفتحه تبقى «سنة»). */
  dashboardPeriod: 'week' | 'month' | 'year' | 'sinceStart';
  movements: Movement[];
  debts: Debt[];
  orders: Order[];
  deliveries: Delivery[];
  drivers: Driver[];
  /* ── المجموعة 4 (التوصيل 3.3): الحجوزات والسائقون الأحياء وشريحة
     الواجهة — نسخ حية من BOOKINGS/BOOKING_DRIVERS تطبّق عليها أفعال
     4.5، والقديم (المفهوم السابق) يبقى كما هو لرحلاته حتى حذفه لاحقًا. */
  bookings: Booking[];
  bookingDrivers: BookingDriver[];
  delivery: DeliveryUiState;
  /* ── S-سائق (خطة 1.3): تقديم السائق (ر-س1: D-01..D-04) وحالة ملف
     السائق للتعديل المراجَع (D-16) وكتاب أسعاره (D-14). */
  driverApply: DriverApplyState;
  driverProfileEdit: DriverProfileEdit | null;
  driverPrices: DriverPriceBook;
  /* ── S-مراجع (خطة 1.5): شريحة الإدارة — قراراتها وسجلاتها وبلاغاتها. ── */
  admin: AdminState;
  listings: Listing[];
  reviewQueue: ReviewItem[];
  reportsQueue: ReviewItem[];
  driversQueue: ReviewItem[];
  notifications: SimNotification[];
  /* ── S-سوق (مواصفة السوق 1): شريحة السوق — الفلاتر والمحفوظة
     والمشاهدة ومنطقتي وإعلاناتي وبيانات المورد والمحرر والأرقام
     المكشوفة والتواصل. ── */
  market: MarketState;
  /** أدواتي (MICRO-TOOLS-1.0): الأداة 1 «التكلفة والسعر» — المحفوظات
   *  على الجهاز (المحاكي وحده يخزن)، والمسودة الجارية عابرة للجلسة
   *  وحدها (تُسقط عند الحفظ على الجهاز — 5.7). */
  pricing: PricingToolsState;
  /** «منتجاتي» (الكونسبت §9 — P-22/P-23/P-24): نسخ حية من بذرة
   *  المنتجات. لا تسجّل حركة مالية، وتُقترح في P-61؛ تعديل منتج لا
   *  يغيّر طلباً سابقاً (كل طلب يحفظ نسخة بنوده — INV-7). */
  products: Product[];
  /** التبويبات (§5.7 item 4): أ = اليوم أولاً، ب = مشروع اليوم في الوسط (default). */
  tabOrder: 'a' | 'b';
  toggles: SimToggles;
  identity: IdentityOverrides;
  /** Ephemeral — navigation and open overlays. */
  ui: UiState;
  /** Ephemeral — the 17 tasks' session (§5.4.2). */
  tasks: TasksState;
  /* ── ح41 (ملحق الحركة 1.1 §3) — سجلّ الأهلية (يُحفظ على الجهاز) ──
     اليوم هنا تاريخ الجهاز المحلي (يوم الخادم في التطبيق الحقيقي)،
     والمحاكاة تختبر الأهلية بساعة مصطنعة على دوال نقية (ق5). */
  /** يوم التثبيت (أول تشغيل) — ح41: «ليس يوم التثبيت». */
  installDay: string | null;
  /** أيام فتح Ask المختلفة — ح41: «لم يُفتح Ask في الأيام السبعة الماضية»
   *  و«فُتح Ask في أقل من 3 أيام مختلفة». */
  askOpenDays: string[];
  /** آخر يوم لُعبت فيه الدعوة — MICRO-R6 §3: «مرة أو مرتين في اليوم». */
  lastInviteDay: string | null;
  /** MICRO-R6 §3 (أمر المالك): لحظة آخر دعوة لُعبت فعلاً (ms) — الثانية
   *  بعد 6 ساعات على الأقل من الأولى. في المخزن لا في المكتبة (r6 §5:
   *  المواعيد كلها من التطبيق). */
  lastInviteAt: number | null;
  /** MICRO-R6 §3: يوم ظهور البطاقة تحت الزر — «أول يومين، مرة في اليوم». */
  tipDay: string | null;
  /** AskButton (ملحق 1.1 §2): showLabel=true حتى أول فتح لـAskPanel ثم
   *  false إلى الأبد — «يحفظ أنه حدث». */
  askLabelUsed: boolean;
  /* ── الضغطة الطويلة (القرار 86 — MICRO-ASK-VOICE-1.0 §5/§4-8): حالة
     صوت المضيف — «المضيف يحفظ أن التلميح ظهر. المكتبة لا تخزن». */
  askVoice: {
    /** §4 حالة 8: طلب الإذن الأول ظهر مرة (الجهاز يتذكر بعدها —
     *  إعادة البيانات وحدها تعيده لتجربة الحالة من جديد). */
    asked: boolean;
    /** §5: التلميح ظهر — «مرة واحدة في العمر»: يسجل لحظة ظهوره فلا
     *  يعود أبداً. */
    hintDone: boolean;
    /** §5: «من استعمل الاختصار قبلها لا يراه» — استُعملت الضغطة
     *  الطويلة قبل ظهور التلميح فلا يظهر أبداً. */
    shortcut: boolean;
  };
}

/** What a new movement's save carries (ر2.1/ر2.2 and the Ask drafts س6/س7).
 *  date: ISO; omitted = the simulation's today (the DateQuickChips default).
 *  op: مانج's operation word — omitted = the mechanical fallback (المحوّل
 *  تحويل، والداخل بيع أو طلب، والخارج مصروف أو شراء) حتى تُعاد بناء الورقة
 *  (MC3) بأختيارات مانج الحقيقية. */
export interface MovementInput {
  type: Movement['type'];
  op?: Movement['op'];
  /** مانج §10.2: تصنيف المصروف من ChoiceGrid (اختياري). */
  category?: Movement['category'];
  fund?: FundId;
  from?: FundId;
  to?: FundId;
  amount: number;
  party: string | null;
  note: string;
  date?: string;
  /** القرار 80ب: الدفعة المقدمة من ورقة الطلب تربط به (Q4/Q15 يقرآنها). */
  linkedOrderId?: string;
}

/** What a new order's save carries (ر3.1 — أ2: بداية الطلب «مجدول» دائمًا؛
 *  بلا «مسودة» ولا «اتفاق مبدئي» في مانج، والناقص يُسجل بعلم missing). */
export interface OrderInput {
  customer: string;
  content: string;
  price: number | null;
  dueDate: string | null;
  time: string | null;
  durationMinutes: number | null;
  /** أ9: بنود الطلب (من LineItemRow في النموذج) — اختيارية. */
  lines?: readonly { product: string; qty: number; unit: string; price: number | null }[];
  /** ملاحظة حقيقية على الطلب (f.note) — مستقلة عن العنوان. */
  note?: string;
}

/** What a new delivery request carries (ر4.1). */
export interface DeliveryInput {
  from: string;
  to: string;
  date: string;
  time: string | null;
  content: string;
  driver: string;
}

/** What a new listing carries (ر5.2). */
export interface ListingInput {
  title: string;
  unit: string;
  imageCount: number;
  tiers: ReadonlyArray<{ min: number; max: number | null; price: number }>;
}

export type SimAction =
  | DeliveryAction
  | { type: 'role/enter'; role: SimRole }
  | { type: 'role/guestLogin' }
  | { type: 'role/change'; role: SimRole }
  | { type: 'role/exit' }
  | { type: 'project/switch'; project: ProjectId }
  /** «ابدأ من جديد» (أمر الجولة 4 البند 3): مسح بيانات المشروع المفتوح
   *  وحده — المشاريع الأخرى والحساب لا يتغيران. */
  | { type: 'project/wipe' }
  /** MICRO-R8 (القسم 4): دخول المالك في مرحلة المشروع من صفحة
   *  السيناريوهات — 'empty' و'none' ببيانات فارغة فعلاً وبيانات المشروع
   *  المزروع محفوظة، و'active' يستعيدها (projectStage.ts). لا يغيّر الدور. */
  | { type: 'project/enter-stage'; stage: ProjectStage }
  /** MICRO-R8 (القسم 4 «كم معك الآن؟»): كتابة رصيد البداية — مبلغا الكاش
   *  والحساب بالفلس (null: الحقل فارغ فيبقى «—»؛ الصفر مقبول)، و«لاحقاً»
   *  تتخطى السؤال فيصير الرصيد «—» مع «اكتب كم معك». */
  | { type: 'project/opening'; cash: number | null; account: number | null }
  | { type: 'project/openingSkip' }
  /** MICRO-R8 (القسم 4): لافتة «أول…» عُرضت وخرج المالك من الشاشة. */
  | { type: 'ui/firstSeen'; kind: 'order' | 'amount' | 'delivery' }
  /** MICRO-R8: بطاقة «كم معك الآن؟» مفتوحة أو مغلقة فوق «رصيدك —». */
  | { type: 'ui/openingCard'; open: boolean }
  /** MICRO-R8: فُتح السوق — صف «ابحث عن مورّد» يختفي. */
  | { type: 'market/opened' }
  | { type: 'amountsHidden/set'; hidden: boolean }
  | { type: 'dashboard/period'; period: 'week' | 'month' | 'year' | 'sinceStart' }
  | { type: 'movement/save'; input: MovementInput }
  /* ك11 (رحلة اسأل §6): «تراجع» — من Toast ومن الإيصال سواء؛ يعكس
   * عملية الرحلة الواحدة بالفعل نفسه فيعود الرصيم كما كان. */
  | { type: 'movement/undo'; id: string }
  /* ── نماذج العمليات (P-63/P-64/P-65/P-66 — الوكيل الثالث 0.18.0):
   *  المنطق النقي في ownerForms.ts والتنفيذ بأسطر قليلة في reducer.ts. ── */
  /* ── «راجع فلوسك» (الجزء 3 — القرار 81ج) ─────────────────────────── */
  | { type: 'review/answerOrder'; id: string; value: 'delivered' | 'cancelled' | 'stillOpen'; customer?: string }
  | { type: 'review/answerDebt'; id: string; value: 'settled' | 'stillOpen'; fund?: FundId }
  | { type: 'review/answerPayment'; groupId: string; value: 'paidAll' | 'somePaid' | 'notPaid' | 'paid' | 'skipped' }
  | { type: 'review/undo'; kind: 'order' | 'debt' | 'payment'; id: string; snapshot: ReviewSnapshot }
  | { type: 'review/setSimAbsence'; days: number }
  | {
      type: 'form/collectPay';
      input: CollectPayInput;
      /** conf93 ج1: سداد دفعة دين «عليك» ذات dueDate — على
       *  خط الدين نفسه (lockedDebtId) وفي المعاملة نفسها. */
      occurrence?: { scheduleId: string; dueOn: string };
      /** أمر المالك 29/12/2026: الحفظ من شاشة مواعيد الدفع (أو
       *  «راجع فلوسك») — تبقى «سُجّل الدفع» وحدها ولا تظهر قطعة
       *  «تم الحفظ» فوق Toast. */
      fromSchedule?: boolean;
    }
  | {
      type: 'form/expense';
      input: ExpenseInput;
      /** conf93 ج1: «دفعت» من المواعيد — الدفعة تُغلق مع
       *  العملية في المعاملة نفسها (فعل واحد، لا ثانٍ من الواجهة). */
      occurrence?: { scheduleId: string; dueOn: string };
      /** أمر المالك 29/12/2026: الحفظ من شاشة مواعيد الدفع (أو
       *  «راجع فلوسك») — تبقى «سُجّل الدفع» وحدها ولا تظهر قطعة
       *  «تم الحفظ» فوق Toast. */
      fromSchedule?: boolean;
    }
  | { type: 'form/ownerMoney'; input: OwnerMoneyInput }
  | { type: 'form/transfer'; input: TransferInput }
  /* ── «منتجاتي» (الكونسبت §9 — P-22/P-23/P-24): حفظ منتج جديد أو
   *  تعديله (R-17: لا يمسّ طلباً سابقاً — الطلب يملك نسخته)، وأرشفة
   *  وإلغاء أرشفة. لا حركة مالية البتة. ── */
  | { type: 'products/save'; product: Product }
  | { type: 'products/archive'; id: string; archived: boolean }
  /* ── المطابقة (P-50–P-53): الجولة عابرة في الجلسة، والتطبيق حركات
   *  حقيقية (Q1 الافتتاحي وQ19 الفرق غير المفسَّر). ── */
  | { type: 'recon/start'; countings: { fund: FundId; counted: number | null }[] }
  | { type: 'recon/step'; patch: Partial<ReconSession> }
  | { type: 'recon/apply'; opening: Omit<Movement, 'id'> | null; unexplained: Omit<Movement, 'id'>[]; knownFund?: FundId }
  | { type: 'recon/end' }
  | { type: 'draft/save' }
  | { type: 'draft/discard' }
  /* ── تعديل الحركة وإلغاؤها (MICRO-EDIT-MOVEMENT — خلف
   *  MONEY_NEXT_READY): التعديل تحديث مباشر بسجل نسخه، والإلغاء
   *  يسقطها من كل رصيد (saved: false) وتبقى ظاهرة، و«تراجع» يعيد
   *  كل شيء. ── */
  | { type: 'movement/edit'; id: string; values: { amount?: number; fund?: FundId; note?: string }; customerName?: string }
  | { type: 'movement/cancel'; id: string; customerName?: string }
  | { type: 'movement/undoCancel'; id: string }
  | { type: 'movement/cancelToastDismiss' }
  /* ── قطعة «تم الحفظ» المشتركة فوق Toast (أمر المالك 29/12/2026):
   *  إظهارها من أي حفظ نموذج، والجديد يحل محل القديم، و«تراجع»
   *  يعكس الحفظ كاملاً بصورة ما قبله المسجلة في القطعة. ── */
  | { type: 'savedNotice/show'; label: string; undo?: SavedNoticeUndo; view?: SavedNoticeView }
  | { type: 'savedNotice/dismiss' }
  | { type: 'savedNotice/undo' }
  /* ── الصناديق (MICRO-FUNDS — خلف MONEY_NEXT_READY): الدمج تحويل
   *  رصيد الحساب كله إلى الكاش، والفصل تحويل بالمبلغ الذي تكتبه. ── */
  | { type: 'funds/merge' }
  | { type: 'funds/split'; amount: number }
  /* قص الصورة (MICRO-HELP-PHOTO-INSTALL §2): حفظ المقصوص — يبقى بعد
   *  إعادة الفتح (شريحة محفوظة). */
  | { type: 'photos/set'; target: 'project' | 'person'; dataUrl: string | null }
  /* F03: إضافة الحساب — بمبلغ معلوم (حركة افتتاح على الحساب) أو بلا
   *  (رصيد غير معروف F07). */
  | { type: 'funds/addAccount'; amount: number | null }
  /* F07: كتابة رصيد الحساب بعد «غير معروف» — حركة افتتاح تحسمه. */
  | { type: 'funds/writeAccountBalance'; amount: number }
  | { type: 'order/save'; input: OrderInput }
  | { type: 'order/edit'; id: string; patch: Partial<{ customer: string | null; content: string | null; price: number | null; dueDate: string | null; time: string | null; durationMinutes: number | null; lines: OrderInput['lines'] }> }
  | { type: 'order/deliver'; id: string; customer?: string }
  | { type: 'order/saveDelivered'; input: {
      customer: string;
      content: string;
      note?: string;
      price: number;
      dueDate: string;
      time: string | null;
      durationMinutes: number | null;
      lines?: { product: string; qty: number; unit: string; price: number }[];
    }; collect?: { fund: FundId; amount: number } }
  | { type: 'order/priceFix'; id: string; price: number; customer?: string } // P-76 — تصحيح السعر بعد التسليم
  // القرار 80ب (الدفعة الأولى) — القيود من manageOps (Q15/Q16/Q17):
  | {
      type: 'order/cancelSale';
      id: string;
      kept: number;
      refund: { mode: 'now'; fund: FundId } | { mode: 'later' };
    }
  | {
      type: 'order/return';
      id: string;
      amount: number;
      refund: { mode: 'now'; fund: FundId } | { mode: 'later' };
    }
  | { type: 'debt/writeoff'; debtId: string; amount: number } // Q17 «لن يُحصَّل».
  | { type: 'debt/pay'; debtId: string; amount: number; fund: FundId }
  /* أمر المالك 29/12/2026 (البند 4 — الدين لازم له اسم): إضافة اسم
   *  لدين قديم بلا اسم من صفحة الدين (بلا اسم لا يتغير شيء). */
  | { type: 'debt/rename'; debtId: string; party: string }
  /* أمر المالك 29/12/2026 (البند 9 — دين سابق مفتوح): دين نشأ قبل
   *  استعمال مايكرو ولم يُدفع — الاسم إجباري، لا يحرّك صندوقاً ولا
   *  يؤثر على ربح الفترة. direction: collect = «دين قديم لك» وpay =
   *  «دين قديم عليك». */
  | { type: 'form/priorDebt'; input: { direction: 'collect' | 'pay'; party: string; amount: number; since: string } }
  /* البند 9: تصحيح دين سابق من صفحة الدين — يُرفض إن سُجّل عليه تحصيل
   *  أو سداد (العمليات المانعة تُعرض). */
  | { type: 'debt/fixPrior'; debtId: string; patch: { party?: string; amount?: number; since?: string } }
  | { type: 'delivery/create'; input: DeliveryInput }
  | { type: 'quote/submit'; deliveryId: string; amount: number }
  | { type: 'quote/accept'; deliveryId: string }
  | { type: 'quote/undo'; deliveryId: string }
  | { type: 'delivery/start'; deliveryId: string }
  | { type: 'delivery/complete'; deliveryId: string; evidence: 'photo' }
  | { type: 'issue/propose'; deliveryId: string; reason: string; action: string }
  | { type: 'issue/resolve'; deliveryId: string; approve: boolean }
  | { type: 'listing/create'; input: ListingInput }
  | { type: 'listing/report'; listingId: string; reason: string }
  | { type: 'listing/approve'; listingId: string }
  | { type: 'listing/stop'; listingId: string; stop: boolean } // جولة المستخدم: «أبقِ العرض» / «أوقف العرض»
  | { type: 'listing/edit'; listingId: string; price: number } // جولة المستخدم: تعديل سعر عرض منشور ← تعديل قيد المراجعة
  | { type: 'listing/reject'; listingId: string; reason: string }
  | { type: 'edit/approve'; listingId: string }
  | { type: 'driver/approve'; driverId: string }
  | { type: 'driver/reject'; driverId: string; reason: string } // جولة المستخدم: رفض السائق بسبب
  | { type: 'notification/read'; key: SimNotification['key']; object: string }
  /* S-مراجع (خطة 1.5): إشعار عام من شاشات الإدارة (وقت ساعة المحاكاة). */
  | { type: 'notification/push'; key: SimNotification['key']; role: Exclude<SimRole, 'guest'>; object: string }
  /* S-مراجع (خطة 1.4): G-02 — تسجيل رؤية نص المسؤولية. */
  | { type: 'ui/responsibilitySeen' }
  | { type: 'tabOrder/set'; order: 'a' | 'b' }
  | { type: 'toggles/set'; patch: Partial<SimToggles> }
  | { type: 'identity/set'; patch: Partial<IdentityOverrides> }
  | { type: 'ui/navigate'; screen: Screen; kind?: 'tab' | 'forward'
      /** من أين جاءت الشاشة حين يكون الانتقال عمقًا فوق شاشة فرعية أخرى:
       *  سلسلة الرجوع أحادية المستوى (M5) تربط أول forward وحده، فالعمق
       *  الثاني (مثال: ملف السائق ← نموذج الحجز) يحدد أصله صراحة كي يصح
       *  «رجوع» الشاشة الداخلة إلى الشاشة التي فتحتها. */; from?: Screen }
  | { type: 'ui/back' }
  | { type: 'ui/searchApply'; query: string } // S3 (K1.3): البحث المعتمد في الشاشة الحالية
  | { type: 'ui/searchClear' }
  | { type: 'ui/searchOpen' } // قرار 21: مربع البحث الموسّع يخفي شريط التبويبات
  | { type: 'ui/searchClose' }
  | { type: 'ui/searchSession'; screen: Screen; query: string } // أمر المالك 28/12: فتح نتيجة يذكر جلسة رجوع البحث (§6)
  | { type: 'ui/selectDate'; date: string | null }
  | { type: 'ui/ordersView'; view: 'list' | 'calendar' } // بند 1: طريقة عرض نفس الشاشة
  | { type: 'ui/askPrefill'; question: string | null } // §7.10: السؤال المعدّ من AskAboutThis
  | { type: 'ui/openListing'; id: string | null }
  | { type: 'ui/openSheet'; id: string | null }
  | { type: 'ui/startFlow'; open: boolean }
  | { type: 'ui/notifyPrefs'; patch: Partial<UiState['notifyPrefs']> } // K09: مفاتيح الإشعارات في الحالة
  | { type: 'settings/reset' } // حذف الحساب شكليًا: تصفير تحريرات القائمة
  | { type: 'ui/panelPage'; id: string | null } // القائمة الجديدة: طبقة داخلية فوقها
  | { type: 'ui/phoneCleanupPending'; pending: boolean } // MICRO-R8/3 W17–W20: بقي تنظيف هذا الهاتف
  | { type: 'ui/accountPanel'; open: boolean } // المجموعة 3: لوحة الحساب (MAIN-SCREENS §5)
  | { type: 'settings/apply'; patch: Partial<UiState['settingsEdits']> }
  | { type: 'ui/land/activate' } // ح26: LandedWatcher يفعّل المعلّق عند onClosed
  | { type: 'ui/land/end' } // ح26: onLandedEnd يطفئ الإضاءة
  | { type: 'ui/holdNew'; ids: string[] } // ح16: حجز الواصل بعيدًا عن الأعلى
  | { type: 'ui/releaseNew' } // ح16: إدراج المحجوز عند العودة للأعلى (ح14)
  | { type: 'ui/askSubmit'; question: string } // ت17: بدء طلب Ask (يعبر إغلاق اللوحة)
  | { type: 'ui/askAnswered'; result: AskResult } // ت17: جواب AskWatcher — ونقطة غير المقروء إن كانت اللوحة مغلقة
  | { type: 'ui/askClear' } // ت17: مسح الجواب المعروض
  | { type: 'ask/openedDay'; day: string } // ح41: فتح Ask يسجّل يومه (أهلية: 7 أيام و3 أيام)
  | { type: 'ask/labelUsed' } // ملحق 1.1 §2: أول فتح لـAskPanel — «اسأل» تنطوي إلى الأبد
  | { type: 'ask/voiceAsked' } // القرار 86 §4-8: طلب الإذن الأول ظهر (الجهاز يتذكر)
  | { type: 'ask/voiceHintShown' } // القرار 86 §5: التلميح ظهر — مرة واحدة في العمر
  | { type: 'ask/voiceShortcut' } // القرار 86 §5: استُعمل الاختصار قبل التلميح — لا يراه بعدها
  | { type: 'ask/return'; shot: { left: number; top: number; size: number; shape?: unknown } } // MICRO-R6 §4: الإغلاق يسلّم لقطة المحادثة إلى شعار الزر
  | { type: 'invite/arm'; day: string } // MICRO-R6 §3: اكتمل الهدوء — الحركة تلعب، ومعها البطاقة إن كانت أهلها
  | { type: 'invite/end'; day: string; at?: number } // MICRO-R6 §3: onInviteEnd — آخر يوم للدعوة ولحظتها
  | { type: 'tip/shown'; day: string } // MICRO-R6 §3: البطاقة ظهرت اليوم — مرة في اليوم في أول يومين
  | { type: 'tip/dismiss' } // MICRO-R6 §3: البطاقة انقشعت (مدتها أو ضغطة) — لا يعود اليوم
  | { type: 'order/track'; id: string } // P-21: OP-TRACKER-ADD
  | { type: 'paymentSchedule/add'; input: PaymentSchedule }
  | { type: 'paymentSchedule/stop'; id: string; stoppedOn: string }
  | { type: 'paymentSchedule/edit'; id: string; patch: Partial<PaymentSchedule> }
  | { type: 'paymentOccurrence/skip'; scheduleId: string; dueOn: string }
  | { type: 'paymentOccurrence/reopen'; scheduleId: string; dueOn: string }
  /* ── conf91 ج3: الحساب الذري والفائتات (PS-4/PS-7) ── */
  | { type: 'movement/delete'; id: string }
  | { type: 'order/undoDelivery'; id: string } // P-75: إلغاء التسليم
  | { type: 'order/detrack'; id: string } // ح38: حذف من المتتبّع
  | { type: 'order/retrack'; id: string } // التراجع عن ح38
  | { type: 'task/start'; index: number }
  | { type: 'task/skip'; index: number }
  | { type: 'task/succeed'; index?: number }
  | { type: 'task/record'; taps?: number; errors?: number }
  | { type: 'data/reset' }
  /* ── S-سوق (مواصفة السوق): أفعال السوق كلها — فلاتر (M-05..M-08)،
     وحفظ ومشاهدة (M-09/M-11)، وتنقل الشاشات، وإعلاناتي (S-01)،
     والمحرر (S-05/S-06)، والتواصل (M-09/M-13/M-15)، والبلاغ (M-14). ── */
  | { type: 'market/openHome' }
  | { type: 'market/pressTab' } // قرار 21 (سوق v1): ضغط تبويب السوق — سلوكه كامل هنا
  /* ── أدواتي-1 «التكلفة والسعر» (MICRO-TOOLS-1.0 §5): المسودة
     الجارية والمحفوظات والخروج — الشاشة تقرأ ولا تحسب (الحساب
     في tools/pricing.ts دوال نقية). ── */
  | { type: 'pricing/openTool' } // فتح الأداة: مسودة فارغة أو حساب محفوظ مفتوح
  | { type: 'pricing/setDraft'; draft: PricingInput } // المسودة كلها بعد أي تعديل (والوسم dirty)
  | { type: 'pricing/exitAsk'; ask: boolean } // سؤال الخروج (5.8)
  | { type: 'pricing/exitDiscard' } // «تجاهل»: الخروج فعلاً
  | { type: 'pricing/newAccount' } // «ابدأ من جديد» في محفوظ: حساب جديد فارغ والمحفوظ كما هو
  | { type: 'pricing/save'; account: PricingSavedAccount } // حفظ أو تحديث المفتوح
  | { type: 'pricing/saveCopy'; account: PricingSavedAccount } // «احفظ نسخة»: حساب جديد بقيم الظاهرة والأصل لا يتغير
  | { type: 'pricing/saveDone' } // وصول الحفظ للتخزين نجح: لقطة ما قبل الحفظ تُسقط
  | { type: 'pricing/saveFailed' } // فشل الوصول للتخزين (35): يسحب الحفظ ويرفع علم التوست
  | { type: 'pricing/saveFailedSeen' } // توست فشل الحفظ عُرض — العلم ينزل
  | { type: 'pricing/saveFailedSeen' } // توست فشل الحفظ عُرض — العلم ينزل
  | { type: 'pricing/openSaved'; id: string }
  | { type: 'pricing/delete'; id: string }
  | { type: 'pricing/deleteNoticeSeen' } // توست «حُذف الحساب.» عُرض — العلم ينزل
  | { type: 'market/openCategory'; categoryId: string }
  | { type: 'market/openResults'; scope: MarketResultsScope; supplierId?: string; title?: string; seed?: Partial<MarketFilters> }
  | { type: 'market/openListing'; id: string }
  | { type: 'market/setSub'; sub: string | null }
  | { type: 'market/setFilters'; patch: Partial<MarketFilters> }
  | { type: 'market/clearFilters' }
  | { type: 'market/setSort'; sort: MarketFilters['sort'] }
  | { type: 'market/toggleSave'; id: string }
  | { type: 'market/unsave'; id: string }
  | { type: 'market/seen'; id: string }
  | { type: 'market/setMyArea'; city: string; area?: string | null }
  | { type: 'market/vendorSet'; patch: Partial<MarketVendorProfile> }
  | { type: 'market/vendorVerify'; docKind: 'registry' | 'license' }
  | { type: 'market/vendorVerifyState'; state: 'none' | 'inReview' | 'verified' | 'rejected'; reason?: string } // أمر الجولة 3 (البند 7): لوحة المحاكاة تُلمس بها حالات التوثيق الأربع
  | { type: 'market/quickUpdate'; id: string; patch: { price?: number; minOrderQty?: number; multiple?: number; availability?: MarketAvailability; tierPrices?: Readonly<Record<number, number>> } }
  | { type: 'market/confirmAvailability'; id: string }
  | { type: 'market/listingAction'; id: string; action: 'pause' | 'resume' | 'delete' | 'toDrafts' | 'republish' | 'reedit' }
  | { type: 'market/editorStart'; mode: 'new' | 'edit' | 'continue' | 'resend'; listingId?: string; step?: 1 | 2 | 3 }
  | { type: 'market/editorField'; patch: Partial<ListingDraft> }
  | { type: 'market/editorTierSave'; index: number; tier: MarketTier }
  | { type: 'market/editorTierRemove'; index: number }
  | { type: 'market/editorOptionSave'; index: number | null; option: MarketOption }
  | { type: 'market/editorOptionRemove'; index: number }
  | { type: 'market/editorStep'; step: 1 | 2 | 3 | 'preview' }
  | { type: 'market/editorDraftSave' }
  | { type: 'market/editorDiscard' }
  | { type: 'market/editorSubmit' }
  | { type: 'market/numberReveal'; id: string }
  | { type: 'market/safetySeen' }
  | { type: 'market/installShown' }
  | { type: 'market/report'; id: string; reason: string; details?: string }
  | { type: 'market/reached'; id: string; yes: boolean; reason?: string }
  | { type: 'market/contact'; id: string; at?: number }
  | { type: 'market/reachedAsk'; id: string }
  | { type: 'market/nextFlow'; views: NextFlowView[]; forward: boolean };

/* ── S-سوق (مواصفة السوق): شريحة الحالة ── */

/** ترتيب النتائج (3.10). */
/** MICRO-R7 (10-search §5): «الأرخص» رابع الترتيبات — الإعلان بلا سعر
 *  آخر القائمة. */
export type MarketSort = 'newest' | 'nearest' | 'mostContacted' | 'cheapest';

/** فلاتر السوق (3.9) — داخل الفلتر «أو» وبين الفلاتر «و». */
export interface MarketFilters {
  /** القسم الرئيسي (مفتاح marketCategories) — M-04. */
  category: string | null;
  /** القسم الفرعي — M-03 وحده (وسم فوق صف الفلاتر). */
  sub: string | null;
  /** الموقع: أسماء مدن («عمان») أو «مدينة:منطقة» («عمان:خلدا»). */
  locations: string[];
  /** يوصّل إلى / يخدم في: مدن، أو «منطقتي». */
  delivers: string[];
  payments: MarketPayment[];
  pricing: MarketPricing[];
  condition: MarketCondition[];
  availability: MarketAvailability[];
  /** وقت النشر (3.9 فلتر 9): اختيار واحد. */
  postedWithin: 'day' | 'week' | 'month' | null;
  /** المفتاحان (قرار 8): تبديل مباشر بلا ورقة. */
  verifiedOnly: boolean;
  madeInJordan: boolean;
  /** MICRO-R7 (10-search §5): حدود السعر بالفلس — null لا حد. سعر
   *  الإعلان للثابت و«يبدأ من» برقمه، وللشرائح أقل شريحة، وبلا سعر
   *  لا يدخل. */
  priceMin: number | null;
  priceMax: number | null;
  sort: MarketSort;
}

/** مصدر شاشة النتائج (M-04 — الجدول). */
export type MarketResultsScope = 'latest' | 'all' | 'search' | 'supplier';

/** بيانات المورد (S-03) — تظهر على كل الإعلانات. */
export interface MarketVendorProfile {
  /** الاسم المعروض — معبأ من اسم المشروع إن وُجد. */
  name: string;
  kind: string;
  termsAccepted: boolean;
  verification: 'none' | 'inReview' | 'verified' | 'rejected';
  verifyReason?: string;
}

/** مسودة المحرر (S-05) — الأرقام نصية كما في الحقول، والتحويل عند الحفظ. */
export interface ListingDraft {
  photos: number;
  title: string;
  categoryId: string | null;
  sub: string | null;
  /** «منتج أم خدمة؟» في «أخرى» وحدها (قرار 20). */
  otherKind: 'product' | 'service' | null;
  condition: MarketCondition | null;
  madeInJordan: boolean;
  description: string;
  pricing: MarketPricing | null;
  unit: string | null;
  unitOther: string;
  minOrderQty: string;
  multiple: string;
  price: string;
  tiers: MarketTier[];
  priceNote: string;
  availability: MarketAvailability | null;
  options: MarketOption[];
  city: string | null;
  area: string | null;
  pickup: 'deliver' | 'pickup' | null;
  deliverCities: string[];
  payments: MarketPayment[];
  phone: string;
  whatsappMode: 'same' | 'other' | 'none' | null;
  whatsappNumber: string;
  preferredChannel: 'call' | 'whatsapp' | null;
  hoursMode: 'any' | 'set' | null;
  hoursDays: string[];
  hoursFrom: string | null;
  hoursTo: string | null;
}

/** شريحة السوق. */
export interface MarketState {
  /** الإعلانات الحية — نسخة عميقة من MARKET_LISTINGS تطبّق عليها أفعال
   *  المورد (S-01/S-02/S-05) وقرأتها كل شاشات التصفح. */
  listings: MarketListing[];
  filters: MarketFilters;
  /** رأس M-04 بحسب المصدر (الجدول) — null يعني الاسم الحسابي. */
  resultsTitle: string | null;
  resultsScope: MarketResultsScope;
  resultsSupplierId: string | null;
  /** نص البحث الذي جاء من المربع إلى M-04 (سطر «بحث: {النص}»). */
  resultsQuery: string | null;
  /** المحفوظة (M-11) — أحدث حفظاً أولاً. */
  savedIds: string[];
  /** سعر كل محفوظ وقت حفظه — وسم «تغيّر السعر» خلال سبعة أيام (3.2). */
  savedPrices: Record<string, number>;
  /** شاهدتها مؤخراً (13.2) — أحدثها أولاً حتى 10. */
  seenIds: string[];
  /** منطقتي (3.8) — تُعرف من محافظة الحساب. */
  myArea: { city: string | null; area: string | null };
  vendor: MarketVendorProfile;
  editor: ListingDraft | null;
  editorStep: 1 | 2 | 3 | 'preview';
  editorMode: 'new' | 'edit' | 'continue' | 'resend';
  editorEditId: string | null;
  editorDirty: boolean;
  /** الأرقام المكشوفة (2.1.7: على الجهاز بعد أول ضغطة). */
  revealedNumbers: string[];
  /** نصيحة الأمان مرة واحدة للحساب (M-13). */
  safetySeen: boolean;
  /** S-10 ظهرت مرة. */
  installPromptShown: boolean;
  /** البلاغات المرسلة (M-14: مرة لكل إعلان). */
  reported: string[];
  /** تواصل اليوم (الحد الخفي 3.2) — أرقام الإعلانات. */
  contactedToday: string[];
  /** M-15: وقت كل ضغطة تواصل اليوم (إبوك ms) — الشرط 30 ثانية. */
  contactedAt: Record<string, number>;
  /** M-15: الإعلانات التي سُئل عنها اليوم (مرة لكل إعلان يومياً). */
  reachedAsked: string[];
  /** M-15: إعلان السؤال المفتوح (عنوانه في الورقة). */
  reachedFor: string | null;
  /** سلسلة جولة السوق 2.0 (الرئيسية أصلها) — في المخزن لا في حاوية
   *  الجولة: فتح تفاصيل الإعلان شاشة ui حقيقية يفكك الحاوية، فلو
   *  بقيت السلسلة فيها لضاع الرجوع إلى القسم/النتائج نفسه بموضعه
   *  (عيب رصد المنسق: التمرير 200 صار 0). المخزن يبقيها عبر
   *  الجولة، وكل شاشة تعيد موضعها بمفتاحها (ت9). */
  nextFlow: { views: NextFlowView[]; forward: boolean };
  /** السوق 2.0 (خلف MARKET_NEXT_READY — عيب المالك في SIM-PENDING):
   *  عدّاد ضغطات تبويب «السوق» أثناء الجولة نفسها: سلسلة الجولة في
   *  المخزن فالتبويب خارجها لا يصل إليها — كل ضغطة والشاشة 'market'
   *  تزيده فهي مفتاح تركيب الحاوية فتركب من جديد وتقرأ سلسلتها
   *  المصفّرة إلى الرئيسية (تصفير تام كما قرار 21، وتمرير من الأعلى
   *  كما التبويب النشط ر-17). لا يُستعمل ما دام المفتاح مطفأاً. */
  nextHomePress: number;
}

/** شاشات جولة السوق 2.0 المدرجة (النسخة المخزنة من MarketNextView —
 *  عقد واحد في types.ts يستورده الحاوية ويصدّره للتوافق). */
export type NextFlowView =
  | { name: 'home' }
  | { name: 'allSections' }
  | { name: 'section'; categoryId: string }
  | { name: 'results'; scope: 'latest' | 'search' }
  | { name: 'filters'; from: 'section' | 'results' }
  /* الجولة 4 (4/04-guest): زرا المربعان للزائر — «السوق» تفتح صفحة
   * السوق كاملة، و«دليل السائقين» تفتح صفحة الدليل برأسها ورجوعها. */
  | { name: 'market' }
  | { name: 'directory' };
