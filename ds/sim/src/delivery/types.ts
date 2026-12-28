/**
 * delivery/types.ts — المجموعة 4 (شاشات التوصيل 3.3 — PLAN-DELIVERY §4ب):
 * أنواع واجهة التوصيل: المبدّل وفلاتر الدليل (O-01)، ومسودة نموذج الحجز
 * (O-05)، وشريحة الواجهة العابرة، وكل أفعال التوصيل التي تُطبّق على طبقة
 * بيانات 3.3 (bookings.ts) بحسب جدول انتقالات 4.5.
 *
 * هذه الأنواع عابرة كلها (لا تُحفظ) وتعيش فوق الحالة؛ الحجوزات نفسها في
 * SimState.bookings (نسخ حية من BOOKINGS) والسائقون في SimState.bookingDrivers.
 * الأوقات بساعة المحاكاة المثبتة SIM_NOW — كل حدث يسجَّل بها فتصير
 * الانتقالات حتمية في الاختبارات.
 */
import type { ArrivalChoice, Booking, BookingKind, BookingSuggestion, BookingState, DriverFixedRoute } from '../data/bookings';
import type { ProjectId } from '../data/types';
import type { AdminCloseDecision } from '../state/types';

/** حمولة الاقتراح بلا صاحبه ووقته (يملؤهما المخفّض). */
type SuggestPayload = Omit<BookingSuggestion, 'by' | 'suggestedAt'>;

/** المحافظات الاثنتا عشرة (قائمة مغلقة — الكونسبت §10) بترتيبها المعروف. */
export const GOVERNORATES: readonly string[] = [
  'عمّان',
  'إربد',
  'الزرقاء',
  'المفرق',
  'البلقاء',
  'مادبا',
  'الكرك',
  'الطفيلة',
  'معان',
  'العقبة',
  'جرش',
  'عجلون',
];

/** أيام الأسبوع من السبت إلى الجمعة (استثناء التكرار الأسبوعي 0.5.2). */
export const WEEK_DAYS: readonly string[] = [
  'السبت',
  'الأحد',
  'الاثنين',
  'الثلاثاء',
  'الأربعاء',
  'الخميس',
  'الجمعة',
];

/** أنواع سيارات الدليل — MICRO-CARS-1.0 (يحل محل الأنواع الستة في
 *  S11، أمر المالك 27/12 «انتقل إليك من الرابع»): سبعة أصناف بأسمائها
 *  وشرحها حرفياً من النموذج، ومع كل صنف اسمه القصير للخلية (عرضها 76
 *  على 360 و66 على 320 — الأسماء لا تُقص في القائمة، والخلية تعرض
 *  القصير وقارئ الشاشة يسمع الكامل). قائمة السيارة عرضها 288 على كل
 *  المقاسات. البطاقة والملف يكتبان الاسم الكامل. */
export const VEHICLE_TYPES: readonly { kind: string; carries: string; short: string }[] = [
  { kind: 'دراجة نارية', carries: 'أغراض صغيرة تُحمل باليد', short: 'دراجة' },
  { kind: 'سيارة صالون', carries: 'كراتين قليلة في صندوق السيارة', short: 'صالون' },
  { kind: 'سيارة عائلية أو SUV', carries: 'كراتين أكثر، وتُستعمل المقاعد الخلفية', short: 'عائلية' },
  { kind: 'فان صغير', carries: 'مثل كادي وبارتنر. بضاعة متوسطة، محمية من الشمس والمطر', short: 'فان صغير' },
  { kind: 'بكب', carries: 'بضاعة كبيرة أو ثقيلة، مكشوفة', short: 'بكب' },
  { kind: 'فان كبير', carries: 'مثل هايس. بضاعة كثيرة، محمية', short: 'فان كبير' },
  { kind: 'شاحنة صغيرة', carries: 'مثل بنقو وديانا. حمولات كبيرة ومواد بناء', short: 'شاحنة' },
];

/** O-01 المبدّل: «السائقون» أو «حجوزاتي» — نصف عمل التوصيل على بُعد ضغطة. */
/** صف الفلاتر (O-01 البند 4) — القيمة الفارغة تعني «أي …». */
export interface DeliveryFilters {
  /** «من: أي محافظة» حين ''. */
  from: string;
  /** «إلى: أي محافظة» حين ''. */
  to: string;
  /** «اليوم: أي يوم» حين '' — اختيار مفرد (ب6: القرار 2026-12-13؛
   *  المربعات كانت خطأ تنفيذ، وقواعد الترتيب مبنية على يوم واحد). */
  day: string;
  /** «السيارة: أي نوع» حين [] — MICRO-R7 (10-search §5): صارت قائمة،
   *  وأكثر من اختيار في القسم نفسه يعني أي واحد منها (§4-7). */
  vehicle: string[];
  /** «المحفوظون» — تشغيل وإطفاء بلا ورقة. */
  favoritesOnly: boolean;
  /** MICRO-R7 (10-search §5): تقييم السائق — واحد فقط (4 أو 4.5)،
   *  والسائق الجديد بلا تقييم لا يظهر معه. */
  rating: 4 | 4.5 | null;
  /** MICRO-R7 (10-search §5): «له خط ثابت على الطريق» — من خطوط
   *  السائق الموجودة. */
  fixedRoute: boolean;
  /** MICRO-R7 (10-search §5): الترتيب — الأعلى تقييماً (الافتراضي)
   *  أو الأكثر توصيلات. */
  sort: 'rating' | 'deliveries';
}

/** O-05 مسودة نموذج الحجز — تُحفظ لكل مشروع وسائق حتى الإرسال (بند المسودة). */
export interface BookingDraft {
  /** السائق الذي يُرسل إليه الطلب. */
  driverId: string;
  /** القسم 1: نوع الطلب. */
  kind: BookingKind;
  /** القسم 2: «من أين» — نقطة الجلب. */
  from: {
    governorate: string;
    area: string;
    address: string;
    /** «اسأل عن» في إحضار أغراض؛ وفي توصيل لعميل موقع المشروع نصًا. */
    contactName: string;
    contactPhone: string;
    /** الموقع مكتوبًا نصًا (موقع المشروع) وبقيمة منطقية هل يعرض كنص مع «غيّر». */
    isProjectLocation: boolean;
  };
  /** القسم 2: «إلى أين» — نقطة التسليم (null في اليوم الكامل). */
  to: {
    governorate: string;
    area: string;
    address: string;
    /** المستلم (توصيل لعميل) — الاسم والهاتف. */
    recipientName: string;
    recipientPhone: string;
  } | null;
  /** القسم 3: «جاهز للاستلام من» — يوم ووقت. */
  readyDate: string;
  readyTime: string;
  /** القسم 3: تاريخ التوصيل (اليوم في اليوم الكامل). */
  deliveryDate: string;
  /** القسم 3: فترة الوصول — null قبل أن يختار («لا افتراضي»). */
  arrival: ArrivalChoice | null;
  /** القسم 4: الحمولة — null في اليوم الكامل. */
  load: {
    category: string;
    weight: string;
    pieces: number;
    description: string;
  } | null;
  /** القسم 5: المبلغ عند التسليم (توصيل لعميل وحده) — enabled يشغّل البقية. */
  cod: {
    enabled: boolean;
    amount: string;
    feePayer: 'ownerPays' | 'driverDeducts';
  } | null;
  /** القسم 6: ملاحظات (حتى 300 حرف). */
  notes: string;
  /** من أين جاءت المسودة (شريط سياق النموذج — O-05 البند 3): من طلب
   *  في مانج (O-14)، أو من حجز قائم («أرسل لسائق آخر»)، أو من الحجز
   *  نفسه («احجز الطلب نفسه»). بلا مصدر: أول حجز يدوي. */
  source?: { kind: 'order'; orderId: string } | { kind: 'booking'; bookingId: string };
}

/** تصنيفات الحمولة (المحرر الحالي — قائمة مغلقة كما في المحرر). */
export const LOAD_CATEGORIES: readonly string[] = [
  'أقمشة',
  'إكسسوارات',
  'خيوط',
  'ملابس جاهزة',
  'إلكترونيات',
  'أثاث منزلي',
  'مواد غذائية',
  'أغراض أخرى',
];

/** شريحة واجهة التوصيل — كلها عابرة ولا تُحفظ مع الجلسة. */
export interface DeliveryUiState {
  /** O-01: الفلاتر (تُحفظ على الجهاز في التطبيق — هنا عابرة في الجلسة). */
  filters: DeliveryFilters;
  /** O-04/V-02: السائق المفتوح ملفه. */
  openDriverId: string | null;
  /** O-10/D-06/D-09: الحجز المفتوح. */
  openBookingId: string | null;
  /** D-05..D-13: تبويب واجهة السائق الرباعي. */
  driverSegment: 'requests' | 'work' | 'log' | 'mine';
  /** وضع الاختيار في الدليل (O-01): لمن يُختار السائق التالي — «أرسل
   *  لسائق آخر» من حجز قائم (يُلغى القديم عند إرسال الجديد)، أو O-14
   *  من طلب في مانج (الاسم والعنوان وحدهما — لا مبلغ، §0.6). */
  selection: { kind: 'booking'; id: string } | { kind: 'order'; id: string } | null;
  /** مسودة O-05 الحالية — سائق واحد في كل مرة. */
  draft: BookingDraft | null;
  /** O-05 وضع التعديل: الحجز الذي يُعدَّل طلبه (لم يرد سائقه بعد). */
  editOf: string | null;
  /** V-01: مبدّل الزائر بين السوق ودليل السائقين. */
  guestSegment: 'market' | 'directory';
  /** V-02: فُتح من رابط مشارَك (زر «اعرض سائقين آخرين» في آخر الملف). */
  guestFromShare: boolean;
  /** O-06: موقع كل مشروع كما حفظه صاحبه (نحفظه مرة واحدة) — بلا
   *  موقع بعدُ (حلويات الريف) يفتح O-06 قبل أول إرسال. */
  projectLocations: Partial<Record<ProjectId, { governorate: string; area: string; address: string }>>;
  /* ── S-مراجع (خطة 1.5): أهداف شاشات الإدارة الفرعية. ── */
  /** A-03/A-04/A-06/A-07: السائق الذي فتحت الإدارة شاشته. */
  adminDriverId: string | null;
  /** A-03 (تقديم) أو A-04 (تعديل) — وضع شاشة المراجعة. */
  adminReviewMode: 'apply' | 'edit';
  /** A-08: المرشح المفتوح من A-01 (null = الكل). */
  adminHoldingsFilter: 'holdings' | 'objections' | 'reports' | null;
  /** A-09: الحجز المفتوح لدى الإدارة. */
  adminBookingId: string | null;
  /** A-15: المشروع المفتوح. */
  adminProjectId: ProjectId | null;
}

/** الأفعال التي تحرّك طبقة التوصيل — تنضم إلى SimAction في المخفّض. */
export type DeliveryAction =
  // ── واجهة O-01/O-02 ──
  | { type: 'delivery/filters'; patch: Partial<DeliveryFilters> }
  | { type: 'delivery/filtersClear' }
  // ── فتح الشاشات العابرة ──
  | { type: 'delivery/openDriver'; id: string | null }
  | { type: 'delivery/openBooking'; id: string | null }
  | { type: 'delivery/driverSegment'; segment: DeliveryUiState['driverSegment'] }
  | { type: 'delivery/selection'; selection: DeliveryUiState['selection'] }
  | { type: 'delivery/draft'; draft: BookingDraft | null }
  | { type: 'delivery/draftPatch'; patch: Partial<BookingDraft> }
  | { type: 'delivery/editOf'; bookingId: string | null }
  | { type: 'delivery/guestSegment'; segment: DeliveryUiState['guestSegment'] }
  | { type: 'delivery/guestShare'; fromShare: boolean }
  | { type: 'delivery/projectLocation'; project: ProjectId; location: { governorate: string; area: string; address: string } }
  // ── المفضلة واستقبال السائق (O-01/D-13) ──
  | { type: 'driver/favorite'; driverId: string }
  | { type: 'driver/toggleReceiving' }
  // ── إنشاء الحجز (O-05 → O-07) ──
  | { type: 'booking/create'; draft: BookingDraft }
  // ── رد السائق (D-06/س1) ──
  | { type: 'booking/driverAccept'; bookingId: string; price: number; pickup: string }
  | { type: 'booking/driverDecline'; bookingId: string; reason: string }
  | { type: 'booking/acceptAll'; bookingIds: readonly string[]; price: number; pickup: string }
  // ── قرارات صاحب المشروع (O-09/O-10/O-11) ──
  | { type: 'booking/approvePrice'; bookingId: string }
  | { type: 'booking/rejectPrice'; bookingId: string }
  | { type: 'booking/ownerNoShow'; bookingId: string }
  | { type: 'booking/ownerConfirmArrival'; bookingId: string; paidAmount?: number }
  | { type: 'booking/ownerNotArrived'; bookingId: string; reason: string }
  | { type: 'booking/ownerProblem'; bookingId: string; reason: string }
  | { type: 'booking/ownerReceivedMoney'; bookingIds: readonly string[] }
  // ── تراجع القرارات الفورية (قرار 34: Toast «تراجع» بعد «كل شيء سليم»
  //    و«استلمت» — يعيد كل شيء كما كان في مكانه نفسه) ──
  | { type: 'booking/undoConfirmArrival'; snapshot: Booking }
  | { type: 'booking/undoReceivedMoney'; bookingIds: readonly string[] }
  | { type: 'booking/rate'; bookingId: string; stars: number; reason?: string }
  | { type: 'booking/cancel'; bookingId: string; by: 'owner' | 'driver'; reason: string }
  // ── الاقتراحات (G-08/قرار 19) ──
  | { type: 'booking/suggest'; bookingId: string; by: 'owner' | 'driver'; suggestion: SuggestPayload }
  | { type: 'booking/respondSuggestion'; bookingId: string; accept: boolean }
  // ── أوراق التنفيذ (D-10/س3–س7) ──
  | { type: 'booking/pickup'; bookingId: string }
  | { type: 'booking/deliver'; bookingId: string; cod?: { collected: boolean; amount?: number; reason?: string } }
  | { type: 'booking/fail'; bookingId: string; reason: string }
  | { type: 'booking/returnGoods'; bookingId: string; returnFee?: number }
  | { type: 'booking/driverHandedMoney'; bookingIds: readonly string[] }
  | { type: 'booking/objection'; bookingId: string }
  // ── S-سائق (خطة 1.3): التقديم والملف والأسعار والاعتراض على تقييم ──
  | { type: 'driver/applyDraft'; patch: Partial<DriverApplyState> }
  | { type: 'driver/applySubmit' }
  | { type: 'driver/applyOutcome'; outcome: 'accepted' | 'rejected'; reason?: string }
  | { type: 'driver/applyEdit' }
  | { type: 'driver/profileEdit'; patch: DriverProfileEdit | null }
  | { type: 'driver/priceBook'; book: DriverPriceBook }
  | { type: 'driver/routeAdd'; route: DriverFixedRoute }
  | { type: 'driver/routeEdit'; index: number; route: DriverFixedRoute }
  | { type: 'driver/routeRemove'; index: number }
  | { type: 'booking/ratingObjection'; bookingId: string }
  | { type: 'driver/ratingObjectionDecision'; bookingId: string; decision: 'removed' | 'kept' }
  /* ── S-مراجع (خطة 1.5): أفعال الإدارة على السائقين والحجوزات ── */
  | { type: 'admin/openDriver'; id: string | null; mode?: 'apply' | 'edit' }
  | { type: 'admin/openBooking'; id: string | null }
  | { type: 'admin/openProject'; id: ProjectId | null }
  | { type: 'admin/openHoldings'; filter: 'holdings' | 'objections' | 'reports' | null }
  | { type: 'admin/docDecision'; driverId: string; doc: string; decision: 'accepted' | 'rejected' }
  | { type: 'driver/editDecision'; decision: 'accepted' | 'rejected'; reason?: string }
  | { type: 'admin/closeBooking'; bookingId: string; decision: AdminCloseDecision }
  | { type: 'admin/noShowDecision'; bookingId: string; uphold: boolean; note: string }
  | { type: 'admin/suspendDriver'; driverId: string; reason: string }
  | { type: 'admin/restoreDriver'; driverId: string }
  | { type: 'admin/stopProjectDelivery'; projectId: ProjectId; reason: string }
  | { type: 'admin/restoreProjectDelivery'; projectId: ProjectId }
  | { type: 'admin/signalIgnore'; party: string }
  | { type: 'admin/sendAlert'; to: 'driver' | 'owner'; text: string }
  | { type: 'admin/reportHandled'; index: number }
  | { type: 'admin/roadRequest'; from: string; to: string; day: string }
  | { type: 'admin/driverAdmit'; driverId: string; admit: boolean; reason?: string }
  /* ── S-مراجع (خطة 1.4): الشاشات المشتركة ── */
  | { type: 'report/toAdmin'; from: 'owner' | 'driver'; reason: string; details: string; bookingId?: string }
  | { type: 'admin/notificationsToggle'; enabled: boolean }
  | { type: 'admin/testNotification' }
  | { type: 'project/quickCreate'; name: string; field: string };

/* ── S-سائق (خطة 1.3 — ر-س1/D-01..D-04): تقديم كسائق ────────────────── */

/** حالة سير التقديم: لم يبدأ، مسودة، قيد المراجعة، مقبول، أو مرفوض. */
export type DriverApplyStatus = 'none' | 'draft' | 'review' | 'accepted' | 'rejected';

/** مسودة التقديم بثماني خطوات (D-02) — كل خطوة تُحفظ عند «التالي». */
export interface DriverApplyState {
  /** آخر خطوة وصلها المتقدم (1..8) — 0 = لم يبدأ بعد. */
  step: number;
  /** D-02.1 عنك: الاسم بالعربية (كلمتان على الأقل). */
  name: string;
  /** الهاتف — يُعبّأ من الحساب إن وُجد (المحاكاة: فارغ فحقل حر). */
  phone: string;
  /** الرقم الوطني (10 أرقام). */
  nationalId: string;
  /** الصورة الشخصية — رفع محاكى (بلا ملف فعلي في المحاكاة). */
  photo: boolean;
  /** D-02.2 سيارتك: نوع السيارة (من أصناف الكونسبت §10 — قائمة المحاكاة). */
  vehicleKind: string;
  /** رقم اللوحة بالصيغة الأردنية. */
  plate: string;
  /** D-02.3 وثائقك: الهوية ورخصة القيادة وإثبات المركبة — رفع محاكى. */
  docs: { id: boolean; license: boolean; vehicle: boolean };
  /** D-02.4 أين تعمل: المحافظة والمنطقة والمحافظات التي يوصل إليها. */
  governorate: string;
  district: string;
  provinces: string[];
  /** D-02.5 أسعارك: داخل المحافظة (إلزامي) وطرق أخرى (اختياري). */
  insidePrice: number | null;
  prices: { from: string; to: string; amount: number }[];
  /** D-02.7 يوم كامل: القبول والسعر. */
  fullDay: { enabled: boolean; price: number | null };
  /** D-02.8 مربعا الإرسال: مسؤولية Micro والتعهد. */
  acceptMicro: boolean;
  pledge: boolean;
  /** حالة السير — القبول والرفض يصلان من الإدارة (مفتاحا المحاكاة). */
  status: DriverApplyStatus;
  /** سبب الرفض حرفياً كما كتبته الإدارة (D-03). */
  reason: string | null;
}

/** D-16 تعديل المعلومات المراجَع: القيم الجديدة بانتظار قرار الإدارة. */
export interface DriverProfileEdit {
  name: string;
  phone: string;
  vehicleKind: string;
  plate: string;
}

/** D-14 كتاب الأسعار: داخل المحافظة لا يُحذف، وطرق للاتجاهين. */
export interface DriverPriceBook {
  inside: number | null;
  rows: { from: string; to: string; amount: number }[];
}

/** حالات «بانتظار قرارك» (O-09 القسم 4) — الأقدم أولًا. */
export interface NeedsDecision {
  bookingId: string;
  /** رقم البطاقة (ص2، ص11…) من جدول 3.4.1. */
  card: string;
  /** جملة القرار («يطلب عمر 3.5 د»). */
  sentence: string;
  /** السطر تحتها («بدل 3 د» / «قبل 27/11 8:00 م») إن وُجد. */
  under: string | null;
  /** زر الصف: وافق / اعرض / كل شيء سليم / استلمت — null حين الصف نجوم تقييم. */
  action: 'approve' | 'show' | 'allFine' | 'received' | null;
}

/** الحجز في القوائم: أي قسم يظهر فيه (O-09). */
export type BookingListPart =
  | { part: 'needs' }
  | { part: 'past' } // «مضى يومها» — مفتوح ويومه مضى
  | { part: 'upcoming'; day: string } // بتاريخ التوصيل
  | { part: 'finished' }; // المنتهية (الإفصاح)

/** تصنيف داخلي تسليمي للمساعدة في التقسيم (لا يظهر حرفيًا). */
export type BookingBucket = 'needs' | 'past' | 'upcoming' | 'finished';

/** كل الحالات التي تظهر في «القادمة» (O-09 البند 5). */
export const UPCOMING_STATES: readonly BookingState[] = [
  'awaitingDriver',
  'awaitingPriceApproval',
  'confirmed',
  'withDriver',
  'failed',
  'delivered',
  'withAdmin',
];

/** كل الحالات التي تظهر في «المنتهية» (O-09 البند 6). */
export const FINISHED_STATES: readonly BookingState[] = [
  'done',
  'notDone',
  'cancelled',
  'declined',
  'expired',
];
