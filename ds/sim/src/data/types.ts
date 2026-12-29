/**
 * Trial data types — BATCH2-SPECS-ADDENDUM §5.2 as the project model, now
 * speaking مانج (MC2): two boxes «نقد»/«حساب» (أ4)، the five order states
 * (أ1)، the مانج operation words on every movement (§3 of the text
 * reference)، the seven balance kinds (§4.2)، and line items on orders (أ9).
 * Amounts are INTEGER FILS, dates are ISO ('YYYY-MM-DD') — displayed
 * numerically dd/mm/yyyy (R-21) — and the simulation clock is pinned to the
 * fixed Friday 27/11/2026.
 */

/** The fixed simulation date (Friday 27/11/2026). */
export const SIM_TODAY = '2026-11-27';

/** The current simulation week: Sunday 22/11 → Saturday 28/11 (weekStart = 0). */
export const WEEK_START = '2026-11-22';
export const WEEK_END = '2026-11-28';

export type ProjectId = 'yasmine' | 'reef';

export interface SimProject {
  id: ProjectId;
  name: string;
  role: string;
}

/** قرار المالك 24/12/2026 — صندوقان فقط: الكاش والحساب (حُذفت
 *  «المحفظة» من المحاكاة كلها). الرقم القديم المحفوظ يُقرأ حساباً عند
 *  الفتح (storage.ts يهجره) فلا يضيع من بيانات المالك شيء. */
export type FundId = 'cash' | 'account';

export interface Fund {
  id: FundId;
  /** أسماء مانج §5.2.2: «الكاش» / «الحساب». */
  name: string;
  /** The catalog kind: fund-cash / fund-account. */
  kind: string;
}

/**
 * مانج's operation words (MANAGE-TEXT-REFERENCE §3) — كل عملية في مكانها
 * حسب الرحلة (أ3): ورد الحركة نفسه، لا مبدّل يجمعها. الصف المجمّع R-28:
 * تسليم مع تحصيل ← «تسليم»، وبيع مباشر ← «بيع أو طلب».
 */
export type MovementOp =
  | 'opening' // الرصيد الافتتاحي (rep.opening)
  | 'priorReceivable' // مستحق سابق (f.prior_receivable)
  | 'priorPayable' // التزام سابق (f.prior_payable)
  | 'sale' // بيع أو طلب (op.sale)
  | 'prepayment' // دفعة مقدمة (a.prepayment)
  | 'deliver' // تسليم (op.deliver)
  | 'cancelSale' // إلغاء طلب (op.cancel_sale)
  | 'return' // مرتجع (a.return)
  | 'priceCorrection' // تصحيح السعر (a.price_correction)
  | 'undoDelivery' // إلغاء التسليم (a.undo_delivery)
  | 'collect' // تحصيل (op.collect)
  | 'writeoff' // لن يُحصّل (f.short_writeoff)
  | 'pay' // سداد (op.pay)
  | 'expense' // مصروف أو شراء (op.expense)
  | 'saleDeliveryCost' // توصيل طلب (sale_delivery — من حقل التوصيل في الطلب)
  | 'deposit' // إيداع (op.deposit)
  | 'withdraw' // سحب (op.withdraw — شخصي أو سلفة لشخص)
  | 'transfer' // تحويل (op.transfer)
  | 'reconcile'; // المطابقة (op.reconcile)

/** تصنيفات المصروف (§10.2) — صندوق مغلق، وتوصيل طلب داخلي من الطلب فقط. */
export type ExpenseCategory =
  | 'materials_packaging' // مواد وتغليف
  | 'utilities' // كهرباء ومياه
  | 'gas' // غاز
  | 'rent' // إيجار
  | 'salaries' // رواتب وأجور (أمر المالك 29/12/2026 البند 8)
  | 'subscriptions' // اشتراكات (البند 8)
  | 'transport' // تنقّل
  | 'ads' // إعلانات
  | 'tools' // أدوات
  | 'equipment' // معدات
  | 'other' // أخرى
  | 'sale_delivery'; // توصيل طلب (لا يظهر في اختيارات المصروف)

export type MovementType = 'in' | 'out' | 'transfer';

/** V07/V08 (MICRO-EDIT-MOVEMENT §5): نسخة واحدة من سجل التعديل —
 *  وقت التعديل والقيم القديمة للحقول التي غيّرها وحدها. */
export interface MovementEdit {
  /** متى عُدّلت (ISO) — SIM_TODAY لحظة الحفظ. */
  date: string;
  /** وقت التعديل (24h). */
  time: string;
  /** القيم قبل التعديل — الحقول المتغيرة وحدها. */
  before: {
    amount?: number;
    fund?: FundId;
    from?: FundId;
    to?: FundId;
    note?: string;
    date?: string;
    time?: string;
  };
}

export interface Movement {
  /** ح1 … ح21 (the addendum's own numbering). */
  id: string;
  /** مانج's operation word of this row (§3) — the row shows it first. */
  op: MovementOp;
  /** For op 'expense': the §10.2 category. */
  category?: ExpenseCategory;
  /** أمر المالك 29/12/2026 (الدَّين يُحسب ولا يُحفظ): ما يسدّده هذا القيد
   *  من كل دين (فلس) — خريطة معرّف الدين → المسدَّد منه. حركة قبض موزَّعة
   *  على خطَّين تحمل خريطتهما معاً؛ والمرتجع يحمل الجزء الذي خفّض المتبقي
   *  (x قد يكون أصغر من مبلغ الحركة r). بلا خريطة: الحركة تسدّد خطها
   *  المرتبط (linkedDebtId أو متبقٍّ على طلبها) بكامل مبلغها. */
  debtCredits?: Readonly<Record<string, number>>;
  /** ISO date. */
  date: string;
  /** 24h clock time, e.g. '11:20'. */
  time: string;
  type: MovementType;
  /** For in/out: the one fund. For transfer: undefined. */
  fund?: FundId;
  /** For transfer: source → destination. */
  from?: FundId;
  to?: FundId;
  /** Integer fils (signed by type is NOT applied — the type carries it). */
  amount: number;
  party: string | null;
  note: string;
  linkedOrderId?: string;
  linkedDebtId?: string;
  linkedDeliveryId?: string;
  /** false = the unsaved draft (never counted in any balance or sum) —
   *  and the cancelled movement too (V06: «تبقى ظاهرة في الحركات»
   *  مشطوبة بلا أي رصيد، فتصير false مع cancelled — تسقط من كل مجتمع
   *  قائم بلا مسّ مواضعه). */
  saved: boolean;
  /** V06 (MICRO-EDIT-MOVEMENT §4): ملغاة — تبقى في القائمة بمبلغها
   *  مشطوباً ودائرتها رمادية وشارة «ملغاة» (القرار 85 §2.1)، ولا
   *  تدخل أي رصيد ولا ربحاً. */
  cancelled?: boolean;
  /** V07/V08 (§5): سجل التعديلات — كل تعديل بوقته والقيم التي كانت
   *  قبل تغييرها؛ القائمة تعرض أحدثها أولاً، وكل نسخة تعرض ما اختلف
   *  فيها وحده. */
  edits?: ReadonlyArray<MovementEdit>;
  /**
   * Q19 — تسوية مطابقة بفرق غير مفسَّر (P-53): حركة op 'reconcile'
   * موسومة بهذا العلم يصحّح رصيد الصندوق ولا تدخل الربح أبدًا (الثابت
   * I5)، وتُعرض في لوحة المؤشرات بجانب الربح بصيغة «يوجد نقص/توجد زيادة
   * {amount} غير مفسَّر/ة» (§13.8). عقد البيانات للوحة المؤشرات (الوكيل
   * الأول يقرؤه من هنا): مجموع إشارات هذه الحركات وحدها = الفرق غير
   * المفسَّر للفترة.
   */
  unexplained?: boolean;
}

export type DebtSide = 'forYou' | 'againstYou';

/**
 * مانج's balance kinds — «بأنواعها السبعة» (MANAGE-TEXT-REFERENCE §4.2):
 * three kinds on «المستحقات لك» and four on «الالتزامات عليك». المُسدّد
 * بالكامل لا يظهر في القوائم (§4.2).
 */
export type DebtKind =
  | 'saleRemainder' // متبقٍ على طلب (l.kind_sale_remainder) — لك
  | 'priorReceivable' // مستحق سابق (f.prior_receivable) — لك
  | 'loan' // سلفة لشخص (f.withdraw_loan) — لك
  | 'supplier' // مورد (l.kind_supplier) — عليك
  | 'priorPayable' // التزام سابق (f.prior_payable) — عليك
  | 'borrowed' // مبلغ مستدان من شخص (f.source_borrowed) — عليك
  | 'customerRefund'; // رد لعميل (l.kind_customer_refund) — عليك

export interface Debt {
  id: string;
  party: string;
  /** The مانج kind (§4.2's seven). */
  kind: DebtKind;
  /** The age anchor (ISO): the day the balance opened — R-19's age from it. */
  since: string;
  /** جولة المستخدم: the debt's own story (one line a tailor would say). */
  note?: string;
  side: DebtSide;
  /** Integer fils. */
  total: number;
  paid: number;
  paidByMovement?: string;
  remaining: number;
  /** ISO date or null. */
  dueDate: string | null;
  overdue: boolean;
  settled: boolean;
  /** أمر المالك 29/12/2026 (الدَّين يُحسب): الخط أُبطِل — تسليم طلب رُجع
   *  مجدولاً فخط «متبقٍ على طلب» لا معنى له؛ مغلق بلا دفع كامل (paid
   *  يبقى مجموع قبضه الحقيقي، والمجموعُ يعرضه صفراً ومغلقاً). */
  voided?: true;
  /** أمر المالك (الجولة الرابعة — المتبقي على الطلب المسلَّم يُحسب من
   *  العمليات): خط أنشأته المزامنة (syncSaleDebts) حين بقي على طلب
   *  مسلَّم مبلغ بلا خط — إلغاء قبض على طلب مدفوع كاملاً بلا سطر دين
   *  كان يُخفي المبلغ. الخط المتزامن يُحذف حين يرجع المتبقي إلى صفر
   *  (التراجع يعيد الحالة الأولى كاملة)، والخط العادي يبقى مسدَّداً
   *  بتاريخه كما كان. */
  synced?: true;
  linkedOrderId?: string;
}

/**
 * أ1 — حالات الطلب الخمس بمانج (§4.1). «متأخر» لا يُخزّن أبدًا: هو مجدول
 * تاريخه المخطط مضى — يُشتق في orderStatusOf (المحددات).
 */
export type OrderStatus =
  | 'scheduled' // مجدول (st.scheduled)
  | 'overdue' // متأخر (st.overdue) — مشتق، لا يُخزّن
  | 'deliveredUnpaid' // مُسلّم – بانتظار الدفع (st.delivered_unpaid)
  | 'completed' // مكتمل (st.completed)
  | 'cancelled'; // ملغى (st.cancelled)

/** أ9 — بند الطلب: منتج، وكمية بكسور، ووحدة، وسعر. */
export interface OrderLine {
  /** اسم المنتج نص حر (لا سجلات عملاء أو موردين). */
  product: string;
  /** الكمية — الكسور من لوحة الأرقام (ج4). */
  qty: number;
  /** الوحدة («متر»، «قطعة»، «كغ»). */
  unit: string;
  /** سعر البيع للوحدة — فلس صحيح، null حين لا يُعرف. */
  price: number | null;
}

export interface Order {
  id: string;
  project: ProjectId;
  customer: string;
  /** موقع العميل (S-توصيل، O-14): ينقل إلى نموذج الحجز الاسم والعنوان
   *  فقط — لا أي مبلغ ينتقل بين التوصيل ومانج في أي اتجاه (التوصيل 3.3
   *  §0.6). بلا موقع = لا يُعرض زر «احجز توصيلاً» على الطلب. */
  location?: { governorate: string; area: string; address?: string };
  content: string;
  /** Integer fils, null when missing. */
  price: number | null;
  /** ISO date, null when missing. */
  dueDate: string | null;
  /** 24h clock time, null when missing. */
  time: string | null;
  durationMinutes: number | null;
  status: OrderStatus;
  /** أ9 — بنود الطلب. */
  lines?: readonly OrderLine[];
  /** أ9 — الدفعة المقدمة المسجلة مع الطلب (فلس). */
  prepaid?: number;
  /** تكلفة المنتجات (فلس) — الربح المتوقع = السعر − التكلفة حين يعرفان. */
  cost?: number | null;
  /** جولة المستخدم: طلب «يحتاج مراجعة» — علم المحاكاة، لا حالة مانج. */
  needsReview?: true;
  /** بيانات غير مكتملة: الناقص الذي تطلب خطوة «أكمل …» (1190). */
  missing?: readonly string[];
  /** سبب التأجيل (1205). */
  reason?: string;
  /** ملاحظة حقيقية على الطلب (f.note — P-21 قسم 8) — مستقلة
   *  عن content الذي هو عنوان الطلب؛ لا تُعرض قسمًا يكرر
   *  العنوان (conf90 ج1-8). */
  note?: string;
  /** ح38/T31 — إخفاء من المتتبّع فقط: يبقى الطلب وحركاته
   *  وأرقامه المالية كما هي، ويختفي من قوائم المتتبّع. */
  hiddenFromTracker?: boolean;
  linkedDebtId?: string;
  linkedMovementId?: string;
  linkedDeliveryId?: string;
}

export type DeliveryStatus =
  | 'created' // أُنشئ
  | 'awaitingQuote' // بانتظار عرض سعر
  | 'quoteArrived' // عرض سعر وصل
  | 'accepted' // مقبول
  | 'inProgress' // قيد التنفيذ
  | 'done' // تمّ
  | 'failed'; // تعذّر (off the happy track)

export interface Quote {
  /** Integer fils. */
  amount: number;
  /** 24h clock time. */
  time: string;
  state: 'valid' | 'superseded' | 'accepted';
  /** Minutes after the simulation opens; undefined = no expiry. */
  expiresInMinutes?: number;
}

export interface Delivery {
  id: string; // ت1 … ت4
  owner: string;
  from: string;
  to: string;
  /** ISO date. */
  date: string;
  /** 24h clock time, null when absent. */
  time: string | null;
  driver: string | null;
  quotes: readonly Quote[];
  status: DeliveryStatus;
  /** The evidence the flow requires: 'photo' (or null). */
  evidence: 'photo' | null;
  /** Present evidence for done jobs: 'photo'. */
  evidenceProvided?: 'photo' | null;
  /** ر4.4: an issue proposal the OWNER approved (the mission stays تعذّر, closed). */
  issueClosed?: boolean;
  linkedOrderId?: string;
  linkedMovementId?: string;
  description?: string;
}

export interface Driver {
  id: 'omar' | 'yazan';
  name: string;
  status: 'approved' | 'pendingReview' | 'rejected'; // جولة المستخدم: الرفض بسبب
  phone: string;
  vehicle: string;
  plate: string;
  areas: readonly string[];
  /** Attachment names — the files render as surface-well placeholder tiles. */
  attachments: readonly string[];
}

export type Availability = 'available' | 'onDemand' | 'temporarilyUnavailable';

export interface PriceTier {
  /** min quantity inclusive. */
  min: number;
  /** max quantity inclusive, null = فما فوق. */
  max: number | null;
  /** Integer fils. */
  price: number;
}

export type ListingStatus =
  | 'approved' // معتمد
  | 'underReview' // قيد المراجعة
  | 'rejected' // مرفوض
  | 'approvedWithEdit'; // معتمد + تعديل قيد المراجعة

export interface Listing {
  id: string; // ع1 … ع8
  supplier: string;
  title: string;
  /** Integer fils (single price; null for tiered). */
  price: number | null;
  /** Tier rows (ع2). */
  tiers?: readonly PriceTier[];
  availability: Availability;
  /** Stock quantity, null when absent. */
  qty: number | null;
  status: ListingStatus;
  /** ع4: the edited price under review. */
  editedPrice?: number | null;
  /** «5 ساعات» — العمر بلا «منذ» (عيب جولة التصليح 7ب): صف المراجعة
   *  ReviewQueueItem من المكتبة يسلف «منذ» بنفسه فتكرارها هنا ضوعفها. */
  since?: string;
  rejectReason?: string;
  imageCount: number;
  governorate: string;
  category: string;
  minOrder: string;
  /** ع6: the reports with their reasons. */
  reports?: readonly string[];
  /** جولة المستخدم: «أوقف العرض» — the reviewer's stop decision hides the
   *  listing from every buyer's market without deleting it. */
  stopped?: boolean;
  /** ع8: the supplier's first listing ever. */
  firstListing?: boolean;
}

export type ReviewKind = 'listing' | 'listingEdit' | 'driver';

export interface ReviewItem {
  kind: ReviewKind;
  /** The object id: ع3 / ع8 / ع4 / yazan. */
  ref: string;
  since: string;
}

export type NotificationKey =
  | 'quote_submitted'
  | 'quote_expiring'
  | 'status_changed'
  | 'booking_outcome'
  | 'report_replied'
  | 'booking_request_received'
  | 'evidence_expiry_reminder'
  | 'driver_review_decision'
  | 'moderation_decision'
  | 'listing_freshness_reminder'
  /* ── إشعارات السوق (أمر الجولة 3 — الإعلانات والتوثيق للمورد،
   *  ونتيجة البلاغ لمن أرسله) ── */
  | 'listing_published' // نُشر إعلانك في السوق
  | 'listing_needs_edits' // إعلانك يحتاج تعديلاً قبل النشر
  | 'listing_suspended_by_admin' // أوقفت الإدارة إعلانك
  | 'listing_hidden_no_availability' // أُخفي لعدم تأكيد التوفر
  | 'supplier_verified' // وُثّق نشاطك
  | 'supplier_verification_rejected' // لم يُقبل التوثيق
  | 'supplier_auto_publish' // إعلاناتك الجديدة ستُنشر فوراً
  | 'report_action_taken' // راجعنا بلاغك عن الإعلان واتخذنا إجراءً
  | 'report_no_violation' // راجعنا بلاغك عن الإعلان ولم نجد مخالفة
  /* ── S-مراجع (خطة 1.5): إشعارات الإدارة ── */
  | 'admin_report' // بلاغ وصل الإدارة (G-06) — يراه المراجع
  | 'admin_alert' // تنبيه من الإدارة (A-16) — يراه الطرف المُنبَّه
  | 'admin_closed' // أُغلق الحجز لدى الإدارة (A-09) — الطرفان
  | 'admin_no_show_decision' // قرار اعتراض «لم يحضر» (A-10) — الطرفان
  | 'admin_suspend' // أُوقف السائق (A-07) — السائق
  | 'admin_restore' // أُعيد السائق — السائق
  | 'admin_profile_edit' // قرار تعديل الملف (A-04) — السائق
  | 'admin_test_notification' // «جرّب الإشعار» (G-05)
  /* ── S-سائق (خطة 1.3 — أسلاك D-03/D-04): قرار الإدارة في التقديم ── */
  | 'driver_apply_accepted' // قُبل تقديمك — مرحباً بك (D-04)
  | 'driver_apply_rejected'; // مرفوض تقديمك بسببه (D-03)

export type SimRole = 'owner' | 'driver' | 'supplier' | 'reviewer' | 'guest';

export interface SimNotification {
  key: NotificationKey;
  role: Exclude<SimRole, 'guest'>;
  /** The object id the notification is about (ت1, ع6 …). */
  object: string;
  /** Display time, e.g. '10:40 ص'. */
  time: string;
  read: boolean;
}
