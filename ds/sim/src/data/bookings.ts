/**
 * data/bookings.ts — طبقة بيانات التوصيل 3.3 (وكيل المحاكاة، 2026-12-07).
 *
 * المصدر: `docs/references/micro-delivery/micro-delivery-ux-spec-v3.3.md`
 * (المرجع الأعلى للتوصيل — قرار المالك 2026-12-05، والنسخة 3.3 تحل محل 3.1
 * بتحديث 2026-12-06): **الأجزاء 3 و4 والقسم 4.5** فقط — الأوقات والمهل
 * (3.1/3.2)، وأسماء الحالات بحسب من يرى (3.3)، وبطاقة الخطوة التالية لكل
 * حالة (3.4 بجدوليه ص1–ص18 و س1–س14)، وتغطية مسارات الحالات (4.5).
 *
 * هذه طبقة **بيانات محاكاة فقط**: لا شاشة ولا مكوّن — مكوّنات التوصيل
 * (DriverCard وRouteLine وNextActionCard وRatingStars وContactBar) لم تصل
 * من المكتبة بعد (أ5–أ10 على الوكيل الثاني بعد الدمج الكبير)، ولا يُبنى
 * مكوّن مكتبة داخل المحاكاة (PLAN-DELIVERY القسم 4 البند 4). الشاشات
 * تنتظر ds-v0.7.0 (القسم 4ج). البطاقة هنا محتوى نصي (جملة/شرح/أزرار
 * بترتيبها) تعرضه NextActionCard حين يصل.
 *
 * الاصطلاحات:
 * - المبالغ فلس صحيح (3500 = 3.5 د) كما في بقية بيانات المحاكاة، وتعرض
 *   بـ«د» بعد الرقم (مانج R-22) عبر filsToMoneyString — أرقام غربية 0–9
 *   حصرًا (الموجز §8، ر-24).
 * - الأوقات 'YYYY-MM-DDTHH:mm' محليًا (بلا منطقة زمنية — تقويم المحاكاة
 *   مثبت على الجمعة 27/11/2026)، والعرض DD/MM/YYYY + 12 ساعة بص/م.
 * - «الحجز 20931» في الواجهة؛ البادئة B- (وD- للسائق) للبحث في الإدارة
 *   فقط (قاموس 0.4.1) — المعرّف هنا يحملها وتُنزع عند العرض.
 * - قاموس 0.4.1 سارٍ في كل نص: «عميل» لا «زبون»، و«المبلغ عند التسليم»،
 *   و«مكتمل/لم يكتمل»، و«ملغى»، و«بلّغ الإدارة» لا «الأدمن».
 */

import { dateDisplay, time12, filsToMoneyString } from '../format';
import { formatMoney, getMoneyTexts } from '@micro/ds';
import type { ProjectId } from './types';
import { OWNER_CONTACT_PHONE } from './contact';
import { dinarText } from '../screens/parts';

/** لحظة تقييم المحاكاة الافتراضية: الجمعة 27/11/2026 11:00 ص. */
export const SIM_NOW = '2026-11-27T11:00';

/* ── الأنواع ─────────────────────────────────────────────────────────── */

/** نوع الطلب (O-05 القسم 1): توصيل لعميل، أو إحضار أغراض، أو يوم كامل. */
export type BookingKind = 'toCustomer' | 'pickup' | 'fullDay';

/**
 * الحالات الداخلية الاثنتا عشرة (3.3، والكونسبت §6.1) — «لدى الإدارة»
 * والنهايات (مكتمل/لم يكتمل/ملغى/اعتذر/انتهى) نهائية لا ترجع إلا
 * بإعادة حجز جديدة.
 */
export type BookingState =
  | 'awaitingDriver' // بانتظار السائق
  | 'awaitingPriceApproval' // بانتظار الموافقة على السعر
  | 'confirmed' // مؤكد
  | 'withDriver' // مع السائق
  | 'failed' // تعذّر
  | 'delivered' // وصل
  | 'withAdmin' // بانتظار الإدارة
  | 'done' // تم (مكتمل)
  | 'notDone' // ما تم (لم يكتمل)
  | 'cancelled' // ملغي
  | 'declined' // اعتذر
  | 'expired'; // انتهى

/** من يرى الحالة: صاحب المشروع، أو السائق، أو الإدارة (الاسم الداخلي). */
export type BookingViewer = 'owner' | 'driver' | 'admin';

/** نغمة شارة الحالة (StatusBadge) كما في جدول 3.3. */
export type BookingTone = 'info' | 'waiting' | 'neutral' | 'problem' | 'done';

/** نقطة في المسار (2.1.2 RouteLine من + إلى) — بياناتها من التطبيق. */
export interface BookingRouteStop {
  /** المحافظة (من الإثنتي عشرة — قائمة مغلقة). */
  governorate: string;
  /** المنطقة. */
  area: string;
  /** وصف العنوان (حتى 3 أسطر — «الشارع، وعلامة قريبة، والطابق»). */
  address: string;
  /** «اسأل عن» في نقطة الجلب، أو «المستلم» في نقطة التسليم. */
  contact?: { label: 'askFor' | 'recipient'; name: string; phone: string };
  /**
   * الاستعلام النصي للخرائط (2.1.2: «{الوصف}، {المنطقة}، {المحافظة}،
   * الأردن») — يبنيه الرابط في المكوّن لا هنا.
   */
  mapQuery?: string;
  /**
   * د1 (قرار المالك): الموقع الدقيق — إن مُرِّر ففتح الخرائط يفتح النقطة
   * نفسها، وإلا فالبحث النصي. أخذ الموقع وحفظه للتطبيق؛ المكتبة تعرضه فقط.
   */
  mapLocation?: { lat: number; lng: number };
}

/** اختيار فترة الوصول (O-05 القسم 3) — «أي وقت» له قاعدته في 3.1. */
export type ArrivalChoice =
  | { kind: 'slot'; slot: 'morning' | 'noon' | 'afternoon' | 'evening' }
  | { kind: 'anyTime' }
  | { kind: 'specific'; start: string; end: string };

/** فترات الوصول الجاهزة (O-05: الرقائق الأربع). */
export const ARRIVAL_SLOTS: Record<Exclude<ArrivalChoice & { kind: 'slot' }, never>['slot'], { start: string; end: string; name: string }> = {
  morning: { start: '09:00', end: '12:00', name: 'الصباح' },
  noon: { start: '12:00', end: '15:00', name: 'الظهر' },
  afternoon: { start: '15:00', end: '18:00', name: 'العصر' },
  evening: { start: '18:00', end: '20:00', name: 'المساء' },
};

/** المبلغ عند التسليم (O-05 القسم 5 — لـ«توصيل لعميل» فقط، 0.6). */
export interface CodMoney {
  /** المبلغ الذي يستلمه السائق من العميل (فلس). */
  amount: number;
  /** «أدفعها أنا للسائق» أو «يخصمها السائق من المبلغ». */
  feePayer: 'ownerPays' | 'driverDeducts';
  /** سجّل السائق استلام المبلغ من العميل (D-10.2). */
  collectedByDriver?: boolean;
  /** لم يستلمه مع سبب (D-10.2: «لم أستلم المبلغ» + السبب). */
  notReceivedReason?: string;
  /** سجّل السائق أنه سلّم المبلغ لصاحب المشروع («سلّمت المبلغ»). */
  driverHandedToOwner?: boolean;
  /** أكّد صاحب المشروع الاستلام («استلمت المبلغ») — يُصفَّر الرصيد بعده. */
  ownerConfirmedHandover?: boolean;
}

/**
 * الاقتراح المفتوح (G-08 — الكونسبت §6.2): سعر أو موعد جديد يقترحه أحد
 * الطرفين بعد التأكيد، ويرد الطرف الآخر من بطاقة الخطوة التالية (2.2.6).
 * يسقط وحده حين يُغلق الحجز.
 */
export interface BookingSuggestion {
  /** من اقترح: صاحب المشروع أو السائق. */
  by: 'owner' | 'driver';
  /** السعر الجديد (فلس) إن اقترح سعرًا. */
  price?: number;
  /** الوقت الجديد إن اقترح موعدًا — تاريخ التوصيل ووقت الوصول (ورقائق O-05 نفسها). */
  deliveryDate?: string;
  arrival?: ArrivalChoice;
  /** وقت جلب جديد (السائق وحده، قبل الاستلام). */
  pickup?: string;
  /** أجرة الإرجاع الكاملة مع الإرجاع (قرار 19 — بعد «أرجعت الغرض»). */
  returnFee?: boolean;
  /** متى أُرسل. */
  suggestedAt: string;
}

/** الحمولة (O-05 القسم 4 — لا تظهر في اليوم الكامل). */
export interface BookingLoad {
  category: string;
  /** الوزن التقريبي نصًا كما في المحرر. */
  weight?: string;
  /** عدد القطع (QuantityStepper من 1). */
  pieces: number;
  /** وصف اختياري حتى سطرين. */
  description?: string;
}

/** أسباب «لم يكتمل» (ص15) — نص صاحب المشروع أمام كل سبب. */
export type NotDoneReason = 'driverNoShow' | 'goodsReturned' | 'noMovement' | 'adminDecision';

/** من ألغى الحجز (ص16/س12). */
export type CancelledBy = 'owner' | 'driver' | 'driverSuspended' | 'projectSuspended';

/** أحداث الحجز المسجّلة (تُبنى منها الجمل والمهل في 3.4/3.2). */
export interface BookingEvents {
  /** أُرسل الطلب إلى السائق. */
  requestedAt: string;
  /** وافق السائق (بالسعر المتوقع أو بغيره) أو اعتذر. */
  driverRespondedAt?: string;
  /** سجّل السائق الاستلام («استلمت الغرض» / «بدأت اليوم»). */
  pickupAt?: string;
  /** سجّل السائق التسليم («وصّلت» / «أنهيت اليوم»). */
  deliveredAt?: string;
  /** تعذّر التسليم مع سببه. */
  failedAt?: string;
  failedReason?: string;
  /** أرجع السائق الغرض. */
  returnedAt?: string;
  /** سجّل صاحب المشروع «لم يحضر السائق». */
  noShowAt?: string;
  /** اعترض السائق على «لم يحضر» (ر-س7 — ينتقل الاعتراض إلى الإدارة). */
  driverObjectionAt?: string;
  /** الإلغاء مع من ألغى وسببه. */
  cancelledAt?: string;
  cancelledBy?: CancelledBy;
  cancelReason?: string;
  /** انتهى الطلب بلا رد عند بداية_الوصول. */
  expiredAt?: string;
  /** انتقل الحجز إلى الإدارة (عالق، أو «هناك مشكلة»، أو «الغرض لم يصل»). */
  adminAt?: string;
  /** سبب الانتقال إلى الإدارة (نص الجملة في ص12/س8). */
  adminReason?: 'ownerProblem' | 'notArrived' | 'noMovement';
  adminNote?: string;
  /** أُغلق الحجز (مكتمل أو لم يكتمل). */
  closedAt?: string;
  /** فُتحت نافذة التقييم (مع المكتمل). */
  ratingOpenedAt?: string;
  /** تقييم صاحب المشروع للسائق إن قيّم. `objection` — اعتراض السائق على
   *  التقييم (D-12): بانتظار الإدارة، أو أزلته، أو أبقته (قرار 15). */
  rating?: { stars: number; note?: string; objection?: 'pending' | 'removed' | 'kept' };
}

/** الحجز — نموذج بيانات 3.3 كاملًا (O-05 عند الإنشاء، و3.2/3.4 لاحقًا). */
export interface Booking {
  /** 'B-20931' — يُعرض «الحجز 20931» (البادئة للبحث في الإدارة فقط). */
  id: string;
  /** المشروع صاحب الحجز (yasmine أو reef). */
  project: ProjectId;
  /** السائق (D-xxxx) — null قبل اختياره؟ لا: الحجز دائمًا لسائق محدد في
   *  هذا النموذج («أرسل لسائق آخر» ينشئ طلبًا جديدًا ويُلغي هذا وحده). */
  driverId: string;
  kind: BookingKind;
  /** «من» (نقطة الجلب) و«إلى» (نقطة التسليم) — اليوم الكامل بلا «إلى». */
  from: BookingRouteStop;
  to: BookingRouteStop | null;
  /** جاهز_من (3.1): يوم وساعة يحددهما صاحب المشروع. */
  readyFrom: string;
  /** تاريخ التوصيل (O-05 القسم 3) — في اليوم الكامل هو «اليوم». */
  deliveryDate: string;
  /** فترة الوصول (3.1) — تُحل إلى بداية/نهاية بـresolveArrivalWindow. */
  arrival: ArrivalChoice;
  /**
   * الجلب (3.1): وقت واحد لا فترة، يحدده السائق عند الموافقة (وفي اليوم
   * الكامل = وقت البداية ثابتًا لا يختاره) — null قبل رد السائق.
   */
  pickup: string | null;
  /** السعر المتوقع (فلس) أو null حين «يحدد السائق السعر». */
  expectedPrice: number | null;
  /** السعر الذي عرضه السائق عند الموافقة (فلس) حين يختلف أو لا متوقع. */
  offeredPrice: number | null;
  /** المبلغ عند التسليم (لـ«توصيل لعميل» فقط). */
  cod: CodMoney | null;
  /** الحمولة. */
  load: BookingLoad | null;
  /** ملاحظات صاحب المشروع (O-05 القسم 6). */
  notes?: string;
  /** رقم طلب مانج الذي أُنشئ منه الحجز (O-14) — بلا أي مبلغ (0.6). */
  linkedOrderId?: string;
  state: BookingState;
  /** سبب «لم يكتمل» (ص15) في حالتي notDone. */
  notDoneReason?: NotDoneReason;
  /** الاقتراح المفتوح (G-08) — واحد في كل مرة. */
  suggestion?: BookingSuggestion;
  events: BookingEvents;
}

/** سطر الخط الثابت في ملف السائق (O-04 «خطوطه الثابتة»). */
export interface DriverFixedRoute {
  /** أيام الأسبوع بالاسم («السبت والثلاثاء» — التكرار لا التاريخ، 0.5.2). */
  days: string;
  /** المسار بالمحافظات («عمّان ← الزرقاء»). */
  fromGovernorate: string;
  toGovernorates: string;
  /** وقت الجلب المعتاد («الجلب 10:00 ص»). */
  pickupTime: string;
  /** سعر الخط (فلس) إن كان له سعر (D-14). */
  price: number | null;
}

/**
 * السائق في عالم 3.3 — بيانات الملف (O-04) والدليل (O-01/DriverCard).
 * حالة الاستقبال تلي القيد: التقديم قيد المراجعة (D-03) لا يظهر في
 * الدليل (قرار 14)، والموقوف كذلك.
 */
export interface BookingDriver {
  /** 'D-1042' — يُعرض «السائق 1042». */
  id: string;
  name: string;
  phone: string;
  /** نوع السيارة وما تحمله (O-02: قائمة الكونسبت §10). */
  vehicle: { kind: string; carries: string };
  /** رقم اللوحة — يظهر للطرفين في «مؤكد» (ص4)، ولا يظهر في الملف (O-04). */
  plate: string;
  /** «من {المنطقة}، {المحافظة}». */
  home: { area: string; governorate: string };
  /** خطوطه الثابتة. */
  routes: readonly DriverFixedRoute[];
  /** السمعة: التقييم وعدده وعدد التوصيلات (2.2.9) — أو سائق جديد. */
  rating: { value: number; count: number; deliveries: number } | { isNew: true };
  /** استقبال الطلبات: يقبل (يظهر في الدليل)، أوقف مؤقتًا، أو قيد المراجعة. */
  status: 'receiving' | 'paused' | 'pendingReview' | 'suspended' | 'rejected';
  /** مفضّل لدى المشروع الحالي (قلب DriverCard). */
  favorite?: boolean;
  /** تاريخ التقديم (لسائق جديد قيد المراجعة — ر-أ1/D-03). */
  submittedAt?: string;
}

/** بطاقة الخطوة التالية (3.4) — محتوى نصي بلا مكوّن (NextActionCard يعرضه). */
export interface NextActionCard {
  /** رقم البطاقة في جدول 3.4: «ص4» (صاحب المشروع) أو «س3» (السائق). */
  id: string;
  audience: 'owner' | 'driver';
  /** الجملة (السطر الأول في البطاقة). */
  sentence: string;
  /** الشرح (السطر الثاني) أو null حين لا شرح. */
  explanation: string | null;
  /**
   * الزر الرئيسي — `contact` معناه ContactBar (2.2.11: «اتصل» و«واتساب»)
   * بمكان الزر الرئيسي؛ `action` زر واحد بمعرّفه النصي (يفعله التركيب).
   */
  primary: { kind: 'contact' | 'action'; label: string } | null;
  /** الثانوي/الروابط بترتيب الجدول. */
  secondary: readonly string[];
  /**
   * ContactBar في موضع الثانوي (س3 لـ«اسأل عن» وس5 للمستلم — 2.2.11:
   * التواصل حين يكون هو الخطوة التالية لا الزر) — وصف هدفه النصي.
   */
  secondaryContact: string | null;
  /** قائمة «⋯» (ContextBar الحجز). */
  menu: readonly string[];
  /** كتلة المبالغ لدى السائقين آخر البطاقة (3.4.1 خاتمة «المبالغ لدى السائق») — لصاحب المشروع وحده. */
  codBlock: { line: string; button: string } | null;
}

/* ── مساعدات الوقت (محلية 'YYYY-MM-DDTHH:mm') ────────────────────────── */

/** 'YYYY-MM-DDTHH:mm' → التاريخ والوقت معًا للعرض: «27/11/2026 · 4:00 م». */
export function dateTimeDisplay(iso: string): string {
  const [d, t] = iso.split('T');
  return `${dateDisplay(d)} · ${time12(t)}`;
}

/** اليوم كلمةً قصيرة أو تاريخًا كاملًا — «27/11/2026» (بطاقات 3.4). */
export function dayDisplay(iso: string): string {
  return dateDisplay(iso.split('T')[0]!)!;
}

/** الوقت وحده: '27/11/2026T16:00' → «4:00 م». */
export function clockOf(iso: string): string {
  return time12(iso.split('T')[1]!)!;
}

/** فترة بداية/نهاية للعرض: «من 9:00 ص إلى 12:00 م» (0.5.4). */
export function periodDisplay(startIso: string, endIso: string): string {
  return `من ${clockOf(startIso)} إلى ${clockOf(endIso)}`;
}

function parseLocal(iso: string): Date {
  return new Date(`${iso}:00`);
}

function toLocal(d: Date): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}

function shiftIso(iso: string, hours: number): string {
  const d = parseLocal(iso);
  d.setHours(d.getHours() + hours);
  return toLocal(d);
}

function atClock(dateIso: string, clock: string): string {
  return `${dateIso.split('T')[0]}T${clock}`;
}

function maxIso(a: string, b: string): string {
  return a >= b ? a : b;
}

/** هل مضى الوقت المعطى (مقارنة نصية كافية بصيغة ISO الموحدة). */
export function isPast(iso: string, now: string = SIM_NOW): boolean {
  return iso <= now;
}

/** المال للجمل (ج3، 79ز/ف2): مصدرها الوحيد منسّق المكتبة formatMoney —
 *  الشكل الواحد: كل مبلغ بثلاث خانات عشرية وفاصل آلاف دائماً
 *  («82.500» و«1,472.000» و«9.000»)، ولا يُقرَّب أبدًا. كانت هذه يدًا
 *  موازية (Math.floor + toLocaleString) فمكن أن تنفصل عن المكتبة —
 *  قُطعت. الوحدة «د» عند من يستدعيها. */
export function moneyD(fils: number): string {
  const r = formatMoney(filsToMoneyString(fils), { texts: getMoneyTexts() });
  return `${r.sign}${r.int}${r.frac}`;
}

/* ── 3.1: حلّ فترة الوصول ────────────────────────────────────────────── */

/**
 * 3.1 — بداية_الوصول ونهاية_الوصول من اختيار صاحب المشروع:
 * - الفترة الجاهزة: نافذتها (الصباح 9–12، الظهر 12–15، العصر 15–18، المساء 18–20).
 * - «أي وقت في اليوم»: البداية = الأبعد بين 8:00 ص يوم التوصيل وجاهز_من،
 *   والنهاية = 8:00 م يوم التوصيل [قرار 1 والكونسبت §3.3].
 * - «وقت محدد»: كما اختاره (فترة ساعة على الأقل — تحقق النموذج).
 */
export function resolveArrivalWindow(booking: Pick<Booking, 'readyFrom' | 'deliveryDate' | 'arrival' | 'kind'>): { start: string; end: string } {
  const day = booking.deliveryDate.split('T')[0]!;
  if (booking.kind === 'fullDay') {
    // اليوم الكامل [قرار 3]: البداية والنهاية هما وقتا الحجز نفسه.
    return { start: booking.arrival.kind === 'specific' ? atClock(day, booking.arrival.start) : atClock(day, '08:00'), end: booking.arrival.kind === 'specific' ? atClock(day, booking.arrival.end) : atClock(day, '17:00') };
  }
  switch (booking.arrival.kind) {
    case 'slot':
      return { start: atClock(day, ARRIVAL_SLOTS[booking.arrival.slot].start), end: atClock(day, ARRIVAL_SLOTS[booking.arrival.slot].end) };
    case 'anyTime':
      return { start: maxIso(atClock(day, '08:00'), booking.readyFrom), end: atClock(day, '20:00') };
    case 'specific':
      return { start: atClock(day, booking.arrival.start), end: atClock(day, booking.arrival.end) };
  }
}

/** الجلب (3.1): الوقت الواحد الذي يأتي فيه السائق — أو بداية اليوم الكامل. */
export function pickupOf(booking: Pick<Booking, 'pickup' | 'kind' | 'readyFrom' | 'deliveryDate' | 'arrival'>): string | null {
  if (booking.kind === 'fullDay') return resolveArrivalWindow(booking).start;
  return booking.pickup;
}

/** أوقات الحجز كلها محلولة (3.1) — أساس كل المهلة في 3.2. */
export interface ResolvedTimes {
  readyFrom: string;
  pickup: string | null;
  arrivalStart: string;
  arrivalEnd: string;
}

export function resolveTimes(booking: Booking): ResolvedTimes {
  const window = resolveArrivalWindow(booking);
  return { readyFrom: booking.readyFrom, pickup: pickupOf(booking), arrivalStart: window.start, arrivalEnd: window.end };
}

/* ── 3.2: المهل ──────────────────────────────────────────────────────── */

const DAY_H = 24;

/** مهلة واحدة محلولة: مفتاحها وموعدها وسطرها أمام المستخدم. */
export interface BookingDeadline {
  key: string;
  at: string;
  note: string;
}

/**
 * 3.2 — كل مهلة تنطبق على الحجز بحسب حالته. المهلة بلا شرط حالة
 * (مثل تذكير المساء 9:00 م) جدولها زمني لا بيانات حجز، وتحسبها الشاشات
 * عند بنائها؛ هنا ما يحسبه الحجز نفسه.
 */
export function bookingDeadlines(booking: Booking, now: string = SIM_NOW): readonly BookingDeadline[] {
  const t = resolveTimes(booking);
  const out: BookingDeadline[] = [];
  const push = (key: string, at: string, note: string) => out.push({ key, at, note });
  switch (booking.state) {
    case 'awaitingDriver':
    case 'awaitingPriceApproval':
      push('requestExpires', t.arrivalStart, 'ينتهي الطلب بلا رد عند بداية_الوصول');
      break;
    case 'confirmed':
      push('arrivedAction', t.arrivalStart, 'ظهور «وصل الغرض» لصاحب المشروع');
      if (t.pickup) push('noShowAction', shiftIso(t.pickup, 1), 'ظهور «لم يحضر السائق»');
      push('autoIncomplete', shiftIso(t.arrivalEnd, DAY_H), '«مؤكد» بلا حركة ← «لم يكتمل» تلقائيًا');
      break;
    case 'withDriver':
      push('notArrivedAction', t.arrivalEnd, 'ظهور «الغرض لم يصل»');
      push('autoAdmin', shiftIso(t.arrivalEnd, DAY_H), '«مع السائق» ← «لدى الإدارة» تلقائيًا');
      break;
    case 'failed':
      push('autoAdmin', maxIso(shiftIso(t.arrivalEnd, DAY_H), shiftIso(booking.events.failedAt ?? now, DAY_H)), '«تعذّر» ← «لدى الإدارة» تلقائيًا');
      break;
    case 'delivered':
      push('autoDoneReminder', shiftIso(booking.events.deliveredAt ?? now, DAY_H - 4), 'تذكير قبل الإغلاق التلقائي بأربع ساعات');
      push('autoDone', shiftIso(booking.events.deliveredAt ?? now, DAY_H), '«وصل» ← «مكتمل» تلقائيًا');
      break;
    case 'withAdmin':
      // لدى الإدارة: لا مهلة زمنية — قرار الإدارة (ر-أ3) يغلقه.
      break;
    case 'done':
    case 'notDone':
    case 'cancelled':
    case 'declined':
    case 'expired': {
      const closed = booking.events.closedAt ?? now;
      push('reportWindow', shiftIso(closed, 48), 'نافذة «بلّغ الإدارة» بعد الإغلاق');
      if (booking.state === 'done' && booking.events.ratingOpenedAt) {
        push('ratingWindow', shiftIso(booking.events.ratingOpenedAt, 48), 'نافذة التقييم');
        push('ratingReminder', shiftIso(booking.events.ratingOpenedAt, DAY_H), 'تذكير التقييم بعد 24 ساعة');
      }
      if (booking.state === 'notDone' && booking.notDoneReason === 'driverNoShow' && booking.events.noShowAt) {
        push('noShowObjection', shiftIso(booking.events.noShowAt, 48), 'مهلة اعتراض السائق على «لم يحضر»');
      }
      break;
    }
  }
  return out;
}

/**
 * «حجز مضى وقته ولم تُسجَّل خطوته» (3.2، تذكير المساء): «مؤكد» ومضى
 * الجلب + ساعة، أو «مع السائق» ومضت نهاية_الوصول.
 */
export function needsUpdate(booking: Booking, now: string = SIM_NOW): boolean {
  const t = resolveTimes(booking);
  if (booking.state === 'confirmed' && t.pickup) return isPast(shiftIso(t.pickup, 1), now);
  if (booking.state === 'withDriver') return isPast(t.arrivalEnd, now);
  return false;
}

/* ── 3.3: أسماء الحالات بحسب من يرى ─────────────────────────────────── */

export interface StateLabel {
  text: string;
  tone: BookingTone;
  /** «مؤكد» محايد بأيقونة status-scheduled (3.3). */
  icon?: 'status-scheduled';
}

const STATE_LABELS_ADMIN: Record<BookingState, string> = {
  awaitingDriver: 'بانتظار السائق',
  awaitingPriceApproval: 'بانتظار الموافقة على السعر',
  confirmed: 'مؤكد',
  withDriver: 'مع السائق',
  failed: 'تعذّر',
  delivered: 'وصل',
  withAdmin: 'بانتظار الإدارة',
  done: 'تم',
  notDone: 'ما تم',
  cancelled: 'ملغي',
  declined: 'اعتذر',
  expired: 'انتهى',
};

/**
 * 3.3 — الاسم بحسب من يرى (النغمة لأيقونة StatusBadge): «مع السائق» عند
 * صاحب المشروع يوم كامل «اليوم جارٍ» وعند السائق «معك»/«جارٍ»؛ و«وصل»
 * «وصل، أكّد» / يوم كامل «انتهى اليوم، أكّد». الإدارة (والاسم الداخلي)
 * يرى عمود الحالة الأول.
 */
export function bookingStateLabel(state: BookingState, viewer: BookingViewer, fullDay = false): StateLabel {
  if (viewer === 'admin') return { text: STATE_LABELS_ADMIN[state], tone: state === 'failed' || state === 'notDone' ? 'problem' : state === 'done' ? 'done' : state === 'withAdmin' || state === 'delivered' || state === 'awaitingPriceApproval' ? 'waiting' : 'neutral' };
  if (viewer === 'owner') {
    switch (state) {
      case 'awaitingDriver': return { text: 'بانتظار رد السائق', tone: 'info' };
      case 'awaitingPriceApproval': return { text: 'بانتظار موافقتك على السعر', tone: 'waiting' };
      case 'confirmed': return { text: 'مؤكد', tone: 'neutral', icon: 'status-scheduled' };
      case 'withDriver': return { text: fullDay ? 'اليوم جارٍ' : 'مع السائق', tone: 'info' };
      case 'failed': return { text: 'تعذّر التسليم', tone: 'problem' };
      case 'delivered': return { text: fullDay ? 'انتهى اليوم، أكّد' : 'وصل، أكّد', tone: 'waiting' };
      case 'withAdmin': return { text: 'لدى الإدارة', tone: 'waiting' };
      case 'done': return { text: 'مكتمل', tone: 'done' };
      case 'notDone': return { text: 'لم يكتمل', tone: 'problem' };
      case 'cancelled': return { text: 'ملغى', tone: 'neutral' };
      case 'declined': return { text: 'اعتذر', tone: 'neutral' };
      case 'expired': return { text: 'انتهى بلا رد', tone: 'neutral' };
    }
  }
  switch (state) {
    case 'awaitingDriver': return { text: 'طلب جديد', tone: 'info' };
    case 'awaitingPriceApproval': return { text: 'بانتظار موافقته على السعر', tone: 'info' };
    case 'confirmed': return { text: 'مؤكد', tone: 'neutral', icon: 'status-scheduled' };
    case 'withDriver': return { text: fullDay ? 'جارٍ' : 'معك', tone: 'info' };
    case 'failed': return { text: 'تعذّر التسليم', tone: 'problem' };
    case 'delivered': return { text: 'بانتظار تأكيده', tone: 'info' };
    case 'withAdmin': return { text: 'لدى الإدارة', tone: 'waiting' };
    case 'done': return { text: 'مكتمل', tone: 'done' };
    case 'notDone': return { text: 'لم يكتمل', tone: 'problem' };
    case 'cancelled': return { text: 'ملغى', tone: 'neutral' };
    case 'declined': return { text: 'اعتذرت', tone: 'neutral' };
    case 'expired': return { text: 'انتهى', tone: 'neutral' };
  }
}

/** رقم الحجز للعرض: 'B-20931' → «الحجز 20931» (البادئة للبحث الإداري). */
export function bookingNumber(id: string): string {
  return id.replace(/^B-/, '');
}

/** رقم السائق للعرض: 'D-1042' → «السائق 1042». */
export function driverNumber(id: string): string {
  return id.replace(/^D-/, '');
}

/* ── السائقون (عالم 3.3) ─────────────────────────────────────────────── */

/**
 * سائقو المحاكاة في عالم 3.3: عمر وسائد مقبولان يقبلان الطلبات (يظهران
 * في الدليل)، ومهند **سائق جديد** قيد مراجعة الإدارة (D-03/ر-أ1 — لا
 * يظهر في الدليل حتى القبول، قرار 14) — بلا سمعة بعد، فبطاقته تحمل شارة
 * «سائق جديد» بدل سطر التقييم (2.1.1).
 */
export const BOOKING_DRIVERS: readonly BookingDriver[] = [
{
    id: 'D-1042',
    name: 'عمر الزعبي',
    phone: OWNER_CONTACT_PHONE,
    vehicle: { kind: 'بكب', carries: 'بضاعة كبيرة أو ثقيلة، مكشوفة' },
    plate: '13-55021',
    home: { area: 'ماركا', governorate: 'عمّان' },
    routes: [
      { days: 'السبت والثلاثاء', fromGovernorate: 'عمّان', toGovernorates: 'الزرقاء', pickupTime: '10:00 ص', price: 3000 },
    ],
    rating: { value: 4.8, count: 23, deliveries: 47 },
    status: 'receiving',
    favorite: true,
  },
{
    /** القرار 76: عشرة سائقين رجال بحالات متنوعة — بكب بخط ثابت. */
    id: 'D-1047',
    name: 'خالد الشوابكة',
    phone: OWNER_CONTACT_PHONE,
    vehicle: { kind: 'بكب', carries: 'بضاعة كبيرة أو ثقيلة، مكشوفة' },
    plate: '19-33084',
    home: { area: 'الجبيهة', governorate: 'عمّان' },
    routes: [{ days: 'الخميس', fromGovernorate: 'عمّان', toGovernorates: 'إربد', pickupTime: '10:30 ص', price: 3500 }],
    rating: { value: 4.6, count: 18, deliveries: 39 },
    status: 'receiving',
  },
{
    /** القرار 76: فان صغير بلا خط ثابت. */
    id: 'D-1050',
    name: 'يوسف الخطيب',
    phone: OWNER_CONTACT_PHONE,
    vehicle: { kind: 'فان صغير', carries: 'مثل كادي وبارتنر. بضاعة متوسطة، محمية من الشمس والمطر' },
    plate: '27-11460',
    home: { area: 'الحصن', governorate: 'إربد' },
    routes: [],
    rating: { value: 4.1, count: 6, deliveries: 12 },
    status: 'receiving',
  },
{
    /** القرار 76: شاحنة صغيرة (دينا) بخط ثابت. */
    id: 'D-1053',
    name: 'رامي الدلابيح',
    phone: OWNER_CONTACT_PHONE,
    vehicle: { kind: 'شاحنة صغيرة', carries: 'مثل بنقو وديانا. حمولات كبيرة ومواد بناء' },
    plate: '41-55209',
    home: { area: 'الهاشمي', governorate: 'الزرقاء' },
    routes: [{ days: 'الاثنين', fromGovernorate: 'الزرقاء', toGovernorates: 'عمّان', pickupTime: '8:00 ص', price: 4000 }],
    rating: { value: 3.9, count: 4, deliveries: 7 },
    status: 'receiving',
  },
{
    id: 'D-1055',
    name: 'سائد الحوراني',
    phone: OWNER_CONTACT_PHONE,
    vehicle: { kind: 'فان صغير', carries: 'مثل كادي وبارتنر. بضاعة متوسطة، محمية من الشمس والمطر' },
    plate: '22-48913',
    home: { area: 'حي معصوم', governorate: 'الزرقاء' },
    routes: [{ days: 'الخميس', fromGovernorate: 'الزرقاء', toGovernorates: 'إربد', pickupTime: '9:30 ص', price: 4500 }],
    rating: { value: 4.5, count: 11, deliveries: 29 },
    status: 'receiving',
  },
{
    /** القرار 76: سيارة صغيرة للطرود بخط ثابت. */
    id: 'D-1058',
    name: 'سامي الرواشدة',
    phone: OWNER_CONTACT_PHONE,
    vehicle: { kind: 'سيارة صالون', carries: 'كراتين قليلة في صندوق السيارة' },
    plate: '33-90261',
    home: { area: 'وسط المدينة', governorate: 'مادبا' },
    routes: [{ days: 'الأحد', fromGovernorate: 'مادبا', toGovernorates: 'عمّان', pickupTime: '9:00 ص', price: 3000 }],
    rating: { value: 4.7, count: 15, deliveries: 34 },
    status: 'receiving',
  },
{
    /** السائق الجديد (PLAN-DELIVERY القسم 4 البند 3: «حالات للتجربة: سائق جديد»). */
    id: 'D-1061',
    name: 'مهند العامري',
    phone: OWNER_CONTACT_PHONE,
    vehicle: { kind: 'سيارة صالون', carries: 'كراتين قليلة في صندوق السيارة' },
    plate: '36-20174',
    home: { area: 'طبربور', governorate: 'عمّان' },
    routes: [],
    rating: { isNew: true },
    status: 'pendingReview',
    submittedAt: '2026-11-26T09:15',
  },
{
    /** القرار 76: بكب بلا خط ثابت. */
    id: 'D-1064',
    name: 'إبراهيم العموش',
    phone: OWNER_CONTACT_PHONE,
    vehicle: { kind: 'بكب', carries: 'بضاعة كبيرة أو ثقيلة، مكشوفة' },
    plate: '15-48733',
    home: { area: 'سحاب', governorate: 'عمّان' },
    routes: [],
    rating: { value: 4.3, count: 9, deliveries: 21 },
    status: 'receiving',
  },
{
    /** القرار 76: أوقف الاستقبال بخط ثابت — الخط موقوف معه حتى يعود. */
    id: 'D-1068',
    name: 'أحمد الطراونة',
    phone: OWNER_CONTACT_PHONE,
    vehicle: { kind: 'فان صغير', carries: 'مثل كادي وبارتنر. بضاعة متوسطة، محمية من الشمس والمطر' },
    plate: '24-66018',
    home: { area: 'الثنية', governorate: 'الكرك' },
    routes: [{ days: 'الأربعاء', fromGovernorate: 'الكرك', toGovernorates: 'عمّان', pickupTime: '7:30 ص', price: 6000 }],
    rating: { value: 4.9, count: 26, deliveries: 58 },
    status: 'paused',
  },
{
    /** القرار 76: شاحنة صغيرة (دينا) بخط بعيد. */
    id: 'D-1072',
    name: 'زياد المجالي',
    phone: OWNER_CONTACT_PHONE,
    vehicle: { kind: 'شاحنة صغيرة', carries: 'مثل بنقو وديانا. حمولات كبيرة ومواد بناء' },
    plate: '48-20917',
    home: { area: 'وادي السير', governorate: 'عمّان' },
    routes: [{ days: 'الجمعة', fromGovernorate: 'عمّان', toGovernorates: 'العقبة', pickupTime: '6:00 ص', price: 9000 }],
    rating: { value: 4.4, count: 12, deliveries: 26 },
    status: 'receiving',
  },
];

/** تقييمات السائقين للعرض في ملفه (O-04 البند «التقييمات» — P12): صف
 *  نجومه وجملته وصاحبه وتاريخه. المعدّل نفسه أعلى الملف. */
export interface DriverReview {
  reviewer: string;
  stars: number;
  text: string;
  /** dd/mm — كما تُعرض التواريخ في المحاكاة. */
  date: string;
}

export const DRIVER_REVIEWS: Record<string, readonly DriverReview[]> = {
  'D-1042': [
    { reviewer: 'سلمى الحوراني', stars: 5, text: 'وصل قبل الموعد واتصل قبلها. الغرض سليم.', date: '26/11' },
    { reviewer: 'خالد الشمالي', stars: 5, text: 'التغليف محترم والتعامل أهدى من الزحمة.', date: '24/11' },
    { reviewer: 'رنا العبادي', stars: 4, text: 'تأخر ربع ساعة لكنه أخطرني قبلها.', date: '21/11' },
  ],
  'D-1055': [
    { reviewer: 'أبو خالد', stars: 5, text: 'حمل الأغراض بحرص وانتظرني أقفل الدكان.', date: '25/11' },
  ],
  'D-1047': [
    { reviewer: 'منال العضايلة', stars: 5, text: 'خط الخميس ثابت ولا يتأخر، والتحميل سريع.', date: '24/11' },
  ],
  'D-1072': [
    { reviewer: 'فرن النخيل', stars: 4, text: 'نقل معدات الفرن كاملة بلا خدش، وسعره العاطف معقول.', date: '23/11' },
  ],
};

/** سائقو الدليل (O-01): المقبولون الذين يستقبلون الطلبات فقط — قرار 14. */
export function directoryDrivers(drivers: readonly BookingDriver[] = BOOKING_DRIVERS): readonly BookingDriver[] {
  return drivers.filter((d) => d.status === 'receiving');
}

/** ابحث سائقًا بمعرّفه. */
export function driverById(id: string, drivers: readonly BookingDriver[] = BOOKING_DRIVERS): BookingDriver {
  const found = drivers.find((d) => d.id === id);
  if (!found) throw new Error(`سائق غير موجود: ${id}`);
  return found;
}

/* ── الحجوزات: كل الحالات والمواضع الزمنية حول الجمعة 27/11/2026 11:00 ── */

/**
 * الحجوزات — كل حالة داخلية موصوفة (3.3)، ومواضعها الزمنية داخل الحالة
 * مقصودة حول SIM_NOW (الجمعة 11:00 ص) لتظهر بطاقات 3.4 كلها: مؤكد قبل
 * الجلب+ساعة (ص4/س3) وبعده قبل بداية الوصول (ص5/س4) وبعد بداية الوصول
 * (ص6)، ومع السائق قبل الفترة (ص7) وداخلها (ص8) وبعدها (ص9)، والباقي
 * بحالاته النهائية. **د1:** B-20912 بنقطة تسليم بموقع دقيق (lat/lng)
 * وB-20931 بلا موقع (استعلام نصي وحده). الحجوزات 20844 و20755 لمشروع
 * «صالون لمسة» — لكل مشروع حجوزاته (ر-ص15).
 */
export const BOOKINGS: readonly Booking[] = [
  // بانتظار السائق — ص1/س1. بلا موقع دقيق (د1: البحث النصي وحده).
  {
    id: 'B-20931',
    project: 'yasmine',
    driverId: 'D-1042',
    kind: 'toCustomer',
    from: { governorate: 'عمّان', area: 'طبربور', address: 'شارع المدارس، مقابل مشتل الزهور', contact: { label: 'askFor', name: 'أم حسين', phone: OWNER_CONTACT_PHONE }, mapQuery: 'شارع المدارس، طبربور، عمّان، الأردن' },
    to: { governorate: 'الزرقاء', area: 'حي معصوم', address: 'بناية 12، الطابق الثاني', contact: { label: 'recipient', name: 'سلمى الحوراني', phone: OWNER_CONTACT_PHONE }, mapQuery: 'حي معصوم، الزرقاء، الأردن' },
    readyFrom: '2026-11-27T16:00',
    deliveryDate: '2026-11-27T00:00',
    arrival: { kind: 'slot', slot: 'afternoon' },
    pickup: null,
    expectedPrice: 3500,
    offeredPrice: null,
    cod: { amount: 7500, feePayer: 'ownerPays' },
    load: { category: 'عصاريات', weight: 'نحو 20 كغ', pieces: 3, description: 'توزيعات عصارية — عبوات كونكريت' },
    notes: 'الغرض مغلّف ومكتوب عليه اسم المستلمة',
    state: 'awaitingDriver',
    events: { requestedAt: '2026-11-27T09:40' },
  },
  // بانتظار موافقتك على السعر — كان سعر متوقع (ص2/س2). فترة أي وقت.
  {
    id: 'B-20925',
    project: 'yasmine',
    driverId: 'D-1042',
    kind: 'toCustomer',
    from: { governorate: 'عمّان', area: 'ماركا الشمالية', address: 'مخزن الاستوديو خلف المخابز', mapQuery: 'ماركا الشمالية، عمّان، الأردن' },
    to: { governorate: 'إربد', area: 'شارع الجامعة', address: 'عمارة الطبيب، الطابق الثالث', contact: { label: 'recipient', name: 'خالد الشمالي', phone: OWNER_CONTACT_PHONE }, mapQuery: 'شارع الجامعة، إربد، الأردن' },
    readyFrom: '2026-11-28T09:00',
    deliveryDate: '2026-11-28T00:00',
    arrival: { kind: 'anyTime' },
    pickup: '2026-11-28T10:00',
    expectedPrice: 3000,
    offeredPrice: 3500,
    cod: null,
    load: { category: 'طباعة واستيكرات', weight: 'نحو 5 كغ', pieces: 1, description: 'صناديق طباعة UV DTF — شعار الزبون' },
    state: 'awaitingPriceApproval',
    events: { requestedAt: '2026-11-26T15:00', driverRespondedAt: '2026-11-27T10:30' },
  },
  // بانتظار موافقتك — بلا سعر متوقع: «يحدد السائق السعر» (ص3/س2).
  {
    id: 'B-20918',
    project: 'yasmine',
    driverId: 'D-1055',
    kind: 'pickup',
    from: { governorate: 'عمّان', area: 'وسط البلد', address: 'سوق المزارعين، دكان 8', contact: { label: 'askFor', name: 'أبو خالد', phone: OWNER_CONTACT_PHONE }, mapQuery: 'سوق المزارعين، وسط البلد، عمّان، الأردن' },
    to: { governorate: 'عمّان', area: 'ماركا الشمالية', address: 'مخزن الاستوديو خلف المخابز', mapQuery: 'ماركا الشمالية، عمّان، الأردن' },
    readyFrom: '2026-11-28T10:00',
    deliveryDate: '2026-11-28T00:00',
    arrival: { kind: 'slot', slot: 'noon' },
    pickup: '2026-11-28T11:30',
    expectedPrice: null,
    offeredPrice: 2750,
    cod: null,
    load: { category: 'تغليف وهدايا', weight: 'نحو 8 كغ', pieces: 2 },
    state: 'awaitingPriceApproval',
    events: { requestedAt: '2026-11-27T08:20', driverRespondedAt: '2026-11-27T09:50' },
  },
  // مؤكد قبل الجلب+ساعة — ص4/س3. **د1: نقطة التسليم بموقع دقيق.**
  {
    id: 'B-20912',
    project: 'yasmine',
    driverId: 'D-1042',
    kind: 'toCustomer',
    from: { governorate: 'عمّان', area: 'ماركا الشمالية', address: 'مخزن الاستوديو خلف المخابز', mapQuery: 'ماركا الشمالية، عمّان، الأردن' },
    to: { governorate: 'الزرقاء', area: 'حي معصوم', address: 'بناية 12، الطابق الثاني', contact: { label: 'recipient', name: 'سلمى الحوراني', phone: OWNER_CONTACT_PHONE }, mapQuery: 'حي معصوم، الزرقاء، الأردن', mapLocation: { lat: 32.0719, lng: 36.0928 } },
    readyFrom: '2026-11-27T10:00',
    deliveryDate: '2026-11-27T00:00',
    arrival: { kind: 'slot', slot: 'afternoon' },
    pickup: '2026-11-27T15:00',
    expectedPrice: 3500,
    offeredPrice: null,
    cod: { amount: 9000, feePayer: 'ownerPays' },
    load: { category: 'شموع', weight: 'نحو 15 كغ', pieces: 2, description: 'بكر طقم شموع معطرة' },
    linkedOrderId: '1175',
    state: 'confirmed',
    events: { requestedAt: '2026-11-26T11:00', driverRespondedAt: '2026-11-26T13:10' },
  },
  // يوم كامل جارٍ — التسميات الخاصة (3.3) وأفعال اليوم الكامل (3.4.2).
  {
    id: 'B-20905',
    project: 'yasmine',
    driverId: 'D-1055',
    kind: 'fullDay',
    from: { governorate: 'عمّان', area: 'ماركا الشمالية', address: 'مخزن الاستوديو خلف المخابز', mapQuery: 'ماركا الشمالية، عمّان، الأردن' },
    to: null,
    readyFrom: '2026-11-27T08:00',
    deliveryDate: '2026-11-27T00:00',
    arrival: { kind: 'specific', start: '08:00', end: '17:00' },
    pickup: null,
    expectedPrice: 12000,
    offeredPrice: null,
    cod: null,
    load: null,
    notes: 'توزيع طلبات الخياطات المتعاونات خلال اليوم',
    state: 'withDriver',
    events: { requestedAt: '2026-11-25T12:00', driverRespondedAt: '2026-11-25T14:00', pickupAt: '2026-11-27T08:30' },
  },
  // مؤكد، مضى الجلب+ساعة قبل بداية الوصول — ص5/س4.
  {
    id: 'B-20897',
    project: 'yasmine',
    driverId: 'D-1042',
    kind: 'toCustomer',
    from: { governorate: 'عمّان', area: 'طبربور', address: 'شارع المدارس، مقابل مشتل الزهور', contact: { label: 'askFor', name: 'أم حسين', phone: OWNER_CONTACT_PHONE }, mapQuery: 'شارع المدارس، طبربور، عمّان، الأردن' },
    to: { governorate: 'الزرقاء', area: 'الجديدة', address: 'قرب جامع الرحمة', contact: { label: 'recipient', name: 'عائشة الخطيب', phone: OWNER_CONTACT_PHONE }, mapQuery: 'الجديدة، الزرقاء، الأردن' },
    readyFrom: '2026-11-27T09:00',
    deliveryDate: '2026-11-27T00:00',
    arrival: { kind: 'slot', slot: 'evening' },
    pickup: '2026-11-27T09:30',
    expectedPrice: 3000,
    offeredPrice: null,
    cod: null,
    load: { category: 'تغليف وهدايا', weight: 'نحو 10 كغ', pieces: 1 },
    state: 'confirmed',
    events: { requestedAt: '2026-11-26T10:00', driverRespondedAt: '2026-11-26T12:00' },
  },
  // مؤكد، بعد بداية_الوصول (استلم العميل أو لم يتحرك أحد) — ص6/س4.
  {
    id: 'B-20880',
    project: 'yasmine',
    driverId: 'D-1042',
    kind: 'toCustomer',
    from: { governorate: 'عمّان', area: 'ماركا الشمالية', address: 'مخزن الاستوديو خلف المخابز', mapQuery: 'ماركا الشمالية، عمّان، الأردن' },
    to: { governorate: 'عمّان', area: 'القبليات', address: 'خلف مصرف الاستثمار', contact: { label: 'recipient', name: 'رائد النجار', phone: OWNER_CONTACT_PHONE }, mapQuery: 'القبليات، عمّان، الأردن' },
    readyFrom: '2026-11-27T08:30',
    deliveryDate: '2026-11-27T00:00',
    arrival: { kind: 'slot', slot: 'morning' },
    pickup: '2026-11-27T08:45',
    expectedPrice: 2500,
    offeredPrice: null,
    cod: null,
    load: { category: 'عصاريات', weight: 'نحو 12 كغ', pieces: 2 },
    state: 'confirmed',
    events: { requestedAt: '2026-11-25T14:00', driverRespondedAt: '2026-11-25T16:00' },
  },
  // مع السائق قبل بداية_الوصول — ص7/س5. معه مبلغ عند التسليم.
  {
    id: 'B-20876',
    project: 'yasmine',
    driverId: 'D-1042',
    kind: 'toCustomer',
    from: { governorate: 'عمّان', area: 'ماركا الشمالية', address: 'مخزن الاستوديو خلف المخابز', mapQuery: 'ماركا الشمالية، عمّان، الأردن' },
    to: { governorate: 'الزرقاء', area: 'حي معصوم', address: 'بناية 7، الطابق الأول', contact: { label: 'recipient', name: 'فاطمة الزعبي', phone: OWNER_CONTACT_PHONE }, mapQuery: 'حي معصوم، الزرقاء، الأردن' },
    readyFrom: '2026-11-26T16:00',
    deliveryDate: '2026-11-30T00:00',
    arrival: { kind: 'slot', slot: 'morning' },
    pickup: '2026-11-27T09:00',
    expectedPrice: 3500,
    offeredPrice: null,
    cod: { amount: 7500, feePayer: 'ownerPays' },
    load: { category: 'شموع', weight: 'نحو 18 كغ', pieces: 3 },
    state: 'withDriver',
    events: { requestedAt: '2026-11-25T09:00', driverRespondedAt: '2026-11-25T11:00', pickupAt: '2026-11-27T09:00' },
  },
  // مع السائق بين بداية ونهاية الوصول — ص8/س5. معه مبلغ يخصمه.
  {
    id: 'B-20861',
    project: 'yasmine',
    driverId: 'D-1055',
    kind: 'toCustomer',
    from: { governorate: 'عمّان', area: 'وسط البلد', address: 'سوق المزارعين، دكان 8', contact: { label: 'askFor', name: 'أبو خالد', phone: OWNER_CONTACT_PHONE }, mapQuery: 'سوق المزارعين، وسط البلد، عمّان، الأردن' },
    to: { governorate: 'عمّان', area: 'ماركا الشمالية', address: 'مخزن الاستوديو خلف المخابز', mapQuery: 'ماركا الشمالية، عمّان، الأردن' },
    readyFrom: '2026-11-27T08:00',
    deliveryDate: '2026-11-27T00:00',
    arrival: { kind: 'slot', slot: 'morning' },
    pickup: '2026-11-27T09:15',
    expectedPrice: 2750,
    offeredPrice: null,
    cod: { amount: 5000, feePayer: 'driverDeducts' },
    load: { category: 'تغليف وهدايا', weight: 'نحو 6 كغ', pieces: 2 },
    state: 'withDriver',
    events: { requestedAt: '2026-11-26T12:00', driverRespondedAt: '2026-11-26T14:00', pickupAt: '2026-11-27T09:15' },
  },
  // مع السائق بعد نهاية_الوصول (لمشروع صالون لمسة) — ص9/س5.
  {
    id: 'B-20844',
    project: 'reef',
    driverId: 'D-1042',
    kind: 'toCustomer',
    from: { governorate: 'عمّان', area: 'تلاع العلي', address: 'مجمع الصالون، المدخل الخلفي', mapQuery: 'تلاع العلي، عمّان، الأردن' },
    to: { governorate: 'إربد', area: 'شارع الجامعة', address: 'عمارة الطبيب، الطابق الثالث', contact: { label: 'recipient', name: 'خالد الشمالي', phone: OWNER_CONTACT_PHONE }, mapQuery: 'شارع الجامعة، إربد، الأردن' },
    readyFrom: '2026-11-27T07:30',
    deliveryDate: '2026-11-27T00:00',
    arrival: { kind: 'specific', start: '08:00', end: '10:00' },
    pickup: '2026-11-27T07:30',
    expectedPrice: 4500,
    offeredPrice: null,
    cod: null,
    load: { category: 'مستحضرات', weight: 'نحو 4 كغ', pieces: 1, description: 'صندوق مستحضرات عناية زجاجي' },
    state: 'withDriver',
    events: { requestedAt: '2026-11-25T10:00', driverRespondedAt: '2026-11-25T13:00', pickupAt: '2026-11-27T07:30' },
  },
  // تعذّر التسليم — ص10/س6.
  {
    id: 'B-20830',
    project: 'yasmine',
    driverId: 'D-1042',
    kind: 'toCustomer',
    from: { governorate: 'عمّان', area: 'ماركا الشمالية', address: 'مخزن الاستوديو خلف المخابز', mapQuery: 'ماركا الشمالية، عمّان، الأردن' },
    to: { governorate: 'الزرقاء', area: 'الجديدة', address: 'قرب جامع الرحمة', contact: { label: 'recipient', name: 'عائشة الخطيب', phone: OWNER_CONTACT_PHONE }, mapQuery: 'الجديدة، الزرقاء، الأردن' },
    readyFrom: '2026-11-27T07:00',
    deliveryDate: '2026-11-27T00:00',
    arrival: { kind: 'slot', slot: 'noon' },
    pickup: '2026-11-27T08:00',
    expectedPrice: 3000,
    offeredPrice: null,
    cod: null,
    load: { category: 'تغليف وهدايا', weight: 'نحو 9 كغ', pieces: 1 },
    state: 'failed',
    events: { requestedAt: '2026-11-26T09:00', driverRespondedAt: '2026-11-26T10:00', pickupAt: '2026-11-27T08:00', failedAt: '2026-11-27T10:00', failedReason: 'الزبون غير موجود في العنوان ورقمه لا يرد' },
  },
  // وصل — بانتظار تأكيد صاحب المشروع — ص11/س7. استلم المبلغ من العميل.
  {
    id: 'B-20822',
    project: 'yasmine',
    driverId: 'D-1042',
    kind: 'toCustomer',
    from: { governorate: 'عمّان', area: 'طبربور', address: 'شارع المدارس، مقابل مشتل الزهور', contact: { label: 'askFor', name: 'أم حسين', phone: OWNER_CONTACT_PHONE }, mapQuery: 'شارع المدارس، طبربور، عمّان، الأردن' },
    to: { governorate: 'الزرقاء', area: 'حي معصوم', address: 'بناية 12، الطابق الثاني', contact: { label: 'recipient', name: 'سلمى الحوراني', phone: OWNER_CONTACT_PHONE }, mapQuery: 'حي معصوم، الزرقاء، الأردن' },
    readyFrom: '2026-11-27T07:30',
    deliveryDate: '2026-11-27T00:00',
    arrival: { kind: 'slot', slot: 'morning' },
    pickup: '2026-11-27T08:45',
    expectedPrice: 3000,
    offeredPrice: null,
    cod: { amount: 12000, feePayer: 'ownerPays', collectedByDriver: true },
    load: { category: 'عصاريات', weight: 'نحو 14 كغ', pieces: 2 },
    state: 'delivered',
    events: { requestedAt: '2026-11-26T08:00', driverRespondedAt: '2026-11-26T09:00', pickupAt: '2026-11-27T08:45', deliveredAt: '2026-11-27T10:15' },
  },
  // لدى الإدارة — سجّل صاحب المشروع أن الغرض لم يصل — ص12/س8.
  {
    id: 'B-20815',
    project: 'yasmine',
    driverId: 'D-1055',
    kind: 'toCustomer',
    from: { governorate: 'عمّان', area: 'وسط البلد', address: 'سوق المزارعين، دكان 8', contact: { label: 'askFor', name: 'أبو خالد', phone: OWNER_CONTACT_PHONE }, mapQuery: 'سوق المزارعين، وسط البلد، عمّان، الأردن' },
    to: { governorate: 'عمّان', area: 'ماركا الشمالية', address: 'مخزن الاستوديو خلف المخابز', mapQuery: 'ماركا الشمالية، عمّان، الأردن' },
    readyFrom: '2026-11-26T14:00',
    deliveryDate: '2026-11-26T00:00',
    arrival: { kind: 'slot', slot: 'afternoon' },
    pickup: '2026-11-26T15:00',
    expectedPrice: 2750,
    offeredPrice: null,
    cod: null,
    load: { category: 'تغليف وهدايا', weight: 'نحو 7 كغ', pieces: 2 },
    state: 'withAdmin',
    events: { requestedAt: '2026-11-25T11:00', driverRespondedAt: '2026-11-25T12:30', pickupAt: '2026-11-26T15:00', adminAt: '2026-11-26T18:00', adminReason: 'notArrived' },
  },
  // مكتمل والتقييم مفتوح — ص13/س11.
  {
    id: 'B-20801',
    project: 'yasmine',
    driverId: 'D-1042',
    kind: 'toCustomer',
    from: { governorate: 'عمّان', area: 'ماركا الشمالية', address: 'مخزن الاستوديو خلف المخابز', mapQuery: 'ماركا الشمالية، عمّان، الأردن' },
    to: { governorate: 'الزرقاء', area: 'حي معصوم', address: 'بناية 7، الطابق الأول', contact: { label: 'recipient', name: 'فاطمة الزعبي', phone: OWNER_CONTACT_PHONE }, mapQuery: 'حي معصوم، الزرقاء، الأردن' },
    readyFrom: '2026-11-26T10:00',
    deliveryDate: '2026-11-26T00:00',
    arrival: { kind: 'slot', slot: 'noon' },
    pickup: '2026-11-26T11:00',
    expectedPrice: 3500,
    offeredPrice: null,
    cod: null,
    load: { category: 'شموع', weight: 'نحو 16 كغ', pieces: 2 },
    state: 'done',
    events: { requestedAt: '2026-11-25T09:30', driverRespondedAt: '2026-11-25T10:30', pickupAt: '2026-11-26T11:00', deliveredAt: '2026-11-26T14:30', closedAt: '2026-11-26T20:00', ratingOpenedAt: '2026-11-26T20:00' },
  },
  // مكتمل بعد التقييم — ص14/س11. مبلغ مستكمل التسليم جزئيًا (كتلة المبالغ).
  {
    id: 'B-20790',
    project: 'yasmine',
    driverId: 'D-1042',
    kind: 'toCustomer',
    from: { governorate: 'عمّان', area: 'طبربور', address: 'شارع المدارس، مقابل مشتل الزهور', contact: { label: 'askFor', name: 'أم حسين', phone: OWNER_CONTACT_PHONE }, mapQuery: 'شارع المدارس، طبربور، عمّان، الأردن' },
    to: { governorate: 'الزرقاء', area: 'حي معصوم', address: 'بناية 12، الطابق الثاني', contact: { label: 'recipient', name: 'سلمى الحوراني', phone: OWNER_CONTACT_PHONE }, mapQuery: 'حي معصوم، الزرقاء، الأردن' },
    readyFrom: '2026-11-25T09:00',
    deliveryDate: '2026-11-25T00:00',
    arrival: { kind: 'slot', slot: 'morning' },
    pickup: '2026-11-25T10:00',
    expectedPrice: 3000,
    offeredPrice: null,
    cod: { amount: 6000, feePayer: 'ownerPays', collectedByDriver: true, driverHandedToOwner: true, ownerConfirmedHandover: false },
    load: { category: 'تغليف وهدايا', weight: 'نحو 11 كغ', pieces: 2 },
    state: 'done',
    events: { requestedAt: '2026-11-24T10:00', driverRespondedAt: '2026-11-24T12:00', pickupAt: '2026-11-25T10:00', deliveredAt: '2026-11-25T11:45', closedAt: '2026-11-25T15:00', ratingOpenedAt: '2026-11-25T15:00', rating: { stars: 5, note: 'سريع ومحترم' } },
  },
  // لم يكتمل: أرجع السائق الغرض — ص15/س10.
  {
    // MICRO-R7 (14-delivery §5 — قرار المالك 27/12): مبلغ متأخر عند رامي
    // الدلابيح — مر على تسليم الغرض أكثر من 24 ساعة ولم تسلّمه ولا
    // سجّل هو تسليمه («متأخر 3 أيام» كما نموذج B01). مكتمل بتقييم معطى
    // فلا يضيف قراراً في «بانتظار قرارك».
    id: 'B-20785',
    project: 'yasmine',
    driverId: 'D-1053',
    kind: 'toCustomer',
    from: { governorate: 'عمّان', area: 'طبربور', address: 'شارع المدارس، مقابل مشتل الزهور', contact: { label: 'askFor', name: 'أم حسين', phone: OWNER_CONTACT_PHONE }, mapQuery: 'شارع المدارس، طبربور، عمّان، الأردن' },
    to: { governorate: 'الزرقاء', area: 'حي معصوم', address: 'بناية 12، الطابق الثاني', contact: { label: 'recipient', name: 'سلمى الحوراني', phone: OWNER_CONTACT_PHONE }, mapQuery: 'حي معصوم، الزرقاء، الأردن' },
    readyFrom: '2026-11-24T08:00',
    deliveryDate: '2026-11-24T00:00',
    arrival: { kind: 'slot', slot: 'morning' },
    pickup: '2026-11-24T09:00',
    expectedPrice: 3000,
    offeredPrice: null,
    cod: { amount: 6000, feePayer: 'ownerPays', collectedByDriver: true },
    load: { category: 'تغليف وهدايا', weight: 'نحو 9 كغ', pieces: 2 },
    state: 'done',
    events: { requestedAt: '2026-11-23T10:00', driverRespondedAt: '2026-11-23T12:00', pickupAt: '2026-11-24T09:00', deliveredAt: '2026-11-24T10:00', closedAt: '2026-11-24T20:00', ratingOpenedAt: '2026-11-24T20:00', rating: { stars: 4 } },
  },
  {
    // MICRO-R7 (B03 — «عليك لسائق»): أجرة الخصم أكبر من المبلغ فالرصيد
    // سالب — قسم «عليك لسائقين» في صفحة المبالغ (سجّل خالد استلامه
    // وسلّم المبلغ، والأجرة 5.000 د خصمها من 2.500 د — عليك 2.500 د
    // كما نموذج B03).
    id: 'B-20788',
    project: 'yasmine',
    driverId: 'D-1047',
    kind: 'toCustomer',
    from: { governorate: 'عمّان', area: 'طبربور', address: 'شارع المدارس، مقابل مشتل الزهور', contact: { label: 'askFor', name: 'أم حسين', phone: OWNER_CONTACT_PHONE }, mapQuery: 'شارع المدارس، طبربور، عمّان، الأردن' },
    to: { governorate: 'الزرقاء', area: 'حي معصوم', address: 'بناية 7، الطابق الأول', contact: { label: 'recipient', name: 'فاطمة الزعبي', phone: OWNER_CONTACT_PHONE }, mapQuery: 'حي معصوم، الزرقاء، الأردن' },
    readyFrom: '2026-11-26T08:00',
    deliveryDate: '2026-11-26T00:00',
    arrival: { kind: 'slot', slot: 'morning' },
    pickup: '2026-11-26T09:00',
    expectedPrice: 5000,
    offeredPrice: null,
    cod: { amount: 2500, feePayer: 'driverDeducts', collectedByDriver: true },
    load: { category: 'تغليف وهدايا', weight: 'نحو 4 كغ', pieces: 1 },
    state: 'done',
    events: { requestedAt: '2026-11-25T09:00', driverRespondedAt: '2026-11-25T10:00', pickupAt: '2026-11-26T09:00', deliveredAt: '2026-11-26T10:30', closedAt: '2026-11-26T20:00', ratingOpenedAt: '2026-11-26T20:00', rating: { stars: 5 } },
  },
  {
    id: 'B-20778',
    project: 'yasmine',
    driverId: 'D-1055',
    kind: 'toCustomer',
    from: { governorate: 'عمّان', area: 'وسط البلد', address: 'سوق المزارعين، دكان 8', contact: { label: 'askFor', name: 'أبو خالد', phone: OWNER_CONTACT_PHONE }, mapQuery: 'سوق المزارعين، وسط البلد، عمّان، الأردن' },
    to: { governorate: 'عمّان', area: 'ماركا الشمالية', address: 'مخزن الاستوديو خلف المخابز', mapQuery: 'ماركا الشمالية، عمّان، الأردن' },
    readyFrom: '2026-11-26T11:00',
    deliveryDate: '2026-11-26T00:00',
    arrival: { kind: 'slot', slot: 'afternoon' },
    pickup: '2026-11-26T12:00',
    expectedPrice: 2750,
    offeredPrice: null,
    cod: null,
    load: { category: 'تغليف وهدايا', weight: 'نحو 5 كغ', pieces: 1 },
    state: 'notDone',
    notDoneReason: 'goodsReturned',
    events: { requestedAt: '2026-11-25T13:00', driverRespondedAt: '2026-11-25T15:00', pickupAt: '2026-11-26T12:00', failedAt: '2026-11-26T16:00', failedReason: 'العنوان مغلق والزبون مسافر', returnedAt: '2026-11-26T17:00', closedAt: '2026-11-26T17:00' },
  },
  // لم يكتمل: «لم يحضر» واعتراض السائق قيد المهلة (48 ساعة) — ص15/س9.
  {
    id: 'B-20770',
    project: 'yasmine',
    driverId: 'D-1042',
    kind: 'toCustomer',
    from: { governorate: 'عمّان', area: 'ماركا الشمالية', address: 'مخزن الاستوديو خلف المخابز', mapQuery: 'ماركا الشمالية، عمّان، الأردن' },
    to: { governorate: 'الزرقاء', area: 'الجديدة', address: 'قرب جامع الرحمة', contact: { label: 'recipient', name: 'عائشة الخطيب', phone: OWNER_CONTACT_PHONE }, mapQuery: 'الجديدة، الزرقاء، الأردن' },
    readyFrom: '2026-11-26T09:30',
    deliveryDate: '2026-11-26T00:00',
    arrival: { kind: 'slot', slot: 'morning' },
    pickup: '2026-11-26T09:45',
    expectedPrice: 2500,
    offeredPrice: null,
    cod: null,
    load: { category: 'عصاريات', weight: 'نحو 8 كغ', pieces: 1 },
    state: 'notDone',
    notDoneReason: 'driverNoShow',
    events: { requestedAt: '2026-11-25T08:00', driverRespondedAt: '2026-11-25T09:00', noShowAt: '2026-11-26T12:00', closedAt: '2026-11-26T12:00', ratingOpenedAt: '2026-11-26T12:00' },
  },
  // ملغي (ألغاه صاحب المشروع قبل الجلب بسببه) — ص16/س12.
  {
    id: 'B-20762',
    project: 'yasmine',
    driverId: 'D-1042',
    kind: 'toCustomer',
    from: { governorate: 'عمّان', area: 'ماركا الشمالية', address: 'مخزن الاستوديو خلف المخابز', mapQuery: 'ماركا الشمالية، عمّان، الأردن' },
    to: { governorate: 'إربد', area: 'شارع الجامعة', address: 'عمارة الطبيب، الطابق الثالث', contact: { label: 'recipient', name: 'خالد الشمالي', phone: OWNER_CONTACT_PHONE }, mapQuery: 'شارع الجامعة، إربد، الأردن' },
    readyFrom: '2026-11-26T13:00',
    deliveryDate: '2026-11-26T00:00',
    arrival: { kind: 'slot', slot: 'evening' },
    pickup: '2026-11-26T14:00',
    expectedPrice: 4500,
    offeredPrice: null,
    cod: null,
    load: { category: 'شموع', weight: 'نحو 22 كغ', pieces: 3 },
    state: 'cancelled',
    events: { requestedAt: '2026-11-25T14:00', driverRespondedAt: '2026-11-25T16:00', cancelledAt: '2026-11-26T09:00', cancelledBy: 'owner', cancelReason: 'لم أعد بحاجة إلى التوصيل اليوم' },
  },
  // اعتذر السائق (لمشروع صالون لمسة) — ص17/س13.
  {
    id: 'B-20755',
    project: 'reef',
    driverId: 'D-1055',
    kind: 'toCustomer',
    from: { governorate: 'عمّان', area: 'تلاع العلي', address: 'مجمع الصالون، المدخل الخلفي', mapQuery: 'تلاع العلي، عمّان، الأردن' },
    to: { governorate: 'إربد', area: 'شارع الجامعة', address: 'عمارة الطبيب، الطابق الثالث', contact: { label: 'recipient', name: 'خالد الشمالي', phone: OWNER_CONTACT_PHONE }, mapQuery: 'شارع الجامعة، إربد، الأردن' },
    readyFrom: '2026-11-26T10:00',
    deliveryDate: '2026-11-26T00:00',
    arrival: { kind: 'slot', slot: 'noon' },
    pickup: null,
    expectedPrice: 4500,
    offeredPrice: null,
    cod: null,
    load: { category: 'مستحضرات', weight: 'نحو 3 كغ', pieces: 1 },
    state: 'declined',
    events: { requestedAt: '2026-11-26T11:00', driverRespondedAt: '2026-11-26T13:00', cancelledAt: '2026-11-26T13:00', cancelledBy: 'driver', cancelReason: 'سيارتي في الورشة حتى مساء الخميس' },
  },
  // انتهى بلا رد عند بداية_الوصول — ص18/س14.
  {
    id: 'B-20741',
    project: 'yasmine',
    driverId: 'D-1042',
    kind: 'toCustomer',
    from: { governorate: 'عمّان', area: 'طبربور', address: 'شارع المدارس، مقابل مشتل الزهور', contact: { label: 'askFor', name: 'أم حسين', phone: OWNER_CONTACT_PHONE }, mapQuery: 'شارع المدارس، طبربور، عمّان، الأردن' },
    to: { governorate: 'الزرقاء', area: 'حي معصوم', address: 'بناية 12، الطابق الثاني', contact: { label: 'recipient', name: 'سلمى الحوراني', phone: OWNER_CONTACT_PHONE }, mapQuery: 'حي معصوم، الزرقاء، الأردن' },
    readyFrom: '2026-11-26T08:00',
    deliveryDate: '2026-11-26T00:00',
    arrival: { kind: 'slot', slot: 'morning' },
    pickup: null,
    expectedPrice: 2500,
    offeredPrice: null,
    cod: null,
    load: { category: 'تغليف وهدايا', weight: 'نحو 6 كغ', pieces: 1 },
    state: 'expired',
    events: { requestedAt: '2026-11-25T07:30', expiredAt: '2026-11-26T09:00' },
  },
];

/** كل الحالات الداخلية ممثَّلة في BOOKINGS (اختبار الوحدة يوثّقه). */
export const BOOKINGS_BY_STATE: Record<BookingState, Booking | undefined> = {
  awaitingDriver: BOOKINGS.find((b) => b.state === 'awaitingDriver'),
  awaitingPriceApproval: BOOKINGS.find((b) => b.state === 'awaitingPriceApproval'),
  confirmed: BOOKINGS.find((b) => b.state === 'confirmed'),
  withDriver: BOOKINGS.find((b) => b.state === 'withDriver'),
  failed: BOOKINGS.find((b) => b.state === 'failed'),
  delivered: BOOKINGS.find((b) => b.state === 'delivered'),
  withAdmin: BOOKINGS.find((b) => b.state === 'withAdmin'),
  done: BOOKINGS.find((b) => b.state === 'done'),
  notDone: BOOKINGS.find((b) => b.state === 'notDone'),
  cancelled: BOOKINGS.find((b) => b.state === 'cancelled'),
  declined: BOOKINGS.find((b) => b.state === 'declined'),
  expired: BOOKINGS.find((b) => b.state === 'expired'),
};

/* ── 3.4: بطاقة الخطوة التالية لكل حالة ──────────────────────────────── */

/** اسم المشروع من معرّفه (بيانات المحاكاة نفسها). */
function projectNameOf(b: Booking): string {
  return b.project === 'yasmine' ? 'Zman Greens' : 'صالون لمسة';
}

/** نص سبب «لدى الإدارة» (ص12/س8 — «ثم:» في الشرح). */
function adminReasonLine(b: Booking, who: 'owner' | 'driver'): string {
  switch (b.events.adminReason) {
    case 'ownerProblem':
      return `${who === 'owner' ? 'سجّلت مشكلة' : `سجّل المشروع مشكلة`}: ${b.events.adminNote ?? ''}.`;
    case 'notArrived': return who === 'owner' ? 'سجّلت أن الغرض لم يصل.' : 'سجّل المشروع أن الغرض لم يصل.';
    case 'noMovement': return 'لم تُسجَّل أي خطوة منذ يوم.';
    default: return '';
  }
}

/** نص سبب «لم يكتمل» (ص15 لصاحب المشروع وس11 للسائق — بصياغة الرائي). */
function notDoneReasonLine(b: Booking, viewer: 'owner' | 'driver'): string {
  const project = projectNameOf(b);
  switch (b.notDoneReason) {
    case 'driverNoShow': return viewer === 'owner' ? 'سجّلت أن السائق لم يحضر.' : `سجّل ${project} أنك لم تحضر.`;
    case 'goodsReturned': return 'أرجع السائق الغرض.';
    case 'noMovement': return viewer === 'owner' ? 'لم يسجّل أحد شيئاً.' : 'لم تُسجَّل أي خطوة.';
    case 'adminDecision': return `قرار الإدارة: ${b.events.adminNote ?? ''}`;
    default: return '';
  }
}

/** من ألغى (ص16/س12) — بصياغة القوس في الجدولين. */
function cancelledByLine(b: Booking, viewer: 'owner' | 'driver'): string {
  switch (b.events.cancelledBy) {
    case 'owner': return viewer === 'owner' ? 'ألغيته أنت' : 'ألغاه المشروع';
    case 'driver': return viewer === 'owner' ? 'ألغاه السائق' : 'ألغيته أنت';
    case 'driverSuspended': return 'أُلغي لإيقاف السائق';
    case 'projectSuspended': return 'أُلغي لإيقاف حجز التوصيل لمشروعك';
    default: return 'أُلغي';
  }
}

/** كتلة المبالغ لدى السائق آخر البطاقة (خاتمة 3.4.1) — لصاحب المشروع في الحالات النهائية. */
function codBlockOf(b: Booking, viewer: 'owner' | 'driver'): NextActionCard['codBlock'] {
  if (viewer !== 'owner') return null;
  const cod = b.cod;
  if (!cod || !cod.collectedByDriver || cod.ownerConfirmedHandover) return null;
  const finalStates: readonly BookingState[] = ['done', 'notDone'];
  if (!finalStates.includes(b.state)) return null;
  const driver = driverName(b);
  return cod.driverHandedToOwner
    ? { line: `سجّل ${driver} أنه سلّمك المبلغ. أكّد إن استلمته.`, button: 'استلمت المبلغ' }
    : { line: `لدى ${driver} ${moneyD(cod.amount)} د.`, button: 'استلمت المبلغ' };
}

function driverName(b: Booking): string {
  return driverById(b.driverId).name;
}

/** «ومع مبلغ عند التسليم» في سطر ص11 الثاني. */
function codSentenceOf(b: Booking): string {
  const cod = b.cod;
  if (!cod) return '';
  if (cod.collectedByDriver) return ` واستلم ${moneyD(cod.amount)} د.`;
  if (cod.notReceivedReason) return ` ولم يستلم المبلغ: ${cod.notReceivedReason}.`;
  return '';
}

/**
 * 3.4 — بطاقة الخطوة التالية بحسب الحالة والوقت ومن يرى. الجدولان
 * حرفيًا: ص1–ص18 لصاحب المشروع وس1–س14 للسائق، مع تكييف اليوم الكامل
 * (3.4.2 خاتمة: أفعال «بدأت اليوم/أنهيت اليوم/تعذّر إكمال اليوم/أنهيت
 * اليوم دون إكماله»، والجمل «بالمنطق نفسه»).
 */
export function nextActionCard(b: Booking, viewer: 'owner' | 'driver', now: string = SIM_NOW): NextActionCard {
  const t = resolveTimes(b);
  const driver = driverName(b);
  const fullDay = b.kind === 'fullDay';
  const card = (id: string, sentence: string, explanation: string | null, primary: NextActionCard['primary'], secondary: readonly string[], menu: readonly string[], secondaryContact: string | null = null): NextActionCard =>
    ({ id, audience: viewer, sentence, explanation, primary, secondary, secondaryContact, menu, codBlock: codBlockOf(b, viewer) });
  const contact = (label: string): NonNullable<NextActionCard['primary']> => ({ kind: 'contact', label });

  if (viewer === 'owner') {
    switch (b.state) {
      case 'awaitingDriver': // ص1
        return card('ص1', `طلبك لدى ${driver}، ولم يرد بعد.`, `يمكنك تعديل الطلب أو إلغاؤه حتى يرد. إن لم يرد، ينتهي الطلب ${clockOf(t.arrivalStart)}.`, contact('اتصل وذكّره عبر واتساب'), ['عدّل الطلب', 'أرسل لسائق آخر', 'طلب آخر للسائق'], ['ألغِ الطلب', 'بلّغ الإدارة']);
      case 'awaitingPriceApproval': {
        const pickupLine = t.pickup ? `الجلب ${dayDisplay(t.pickup)} ${clockOf(t.pickup)}. ` : '';
        if (b.expectedPrice != null && b.offeredPrice != null) {
          // ص2 — كان هناك سعر متوقع
          return card('ص2', `وافق ${driver}، لكن بـ ${moneyD(b.offeredPrice)} د بدل ${moneyD(b.expectedPrice)} د.`, `${pickupLine}إن رفضت، يُلغى الطلب. وإن لم ترد، ينتهي ${clockOf(t.arrivalStart)}.`, { kind: 'action', label: `وافق بـ ${dinarText(moneyD(b.offeredPrice))}` }, ['ارفض'], ['بلّغ الإدارة']);
        }
        // ص3 — لم يكن هناك سعر متوقع
        return card('ص3', `وافق ${driver} بـ ${moneyD(b.offeredPrice ?? 0)} د.`, `${pickupLine}إن رفضت، يُلغى الطلب. وإن لم ترد، ينتهي ${clockOf(t.arrivalStart)}.`, { kind: 'action', label: `وافق بـ ${dinarText(moneyD(b.offeredPrice ?? 0))}` }, ['ارفض'], ['بلّغ الإدارة']);
      }
      case 'confirmed': {
        const noShowPassed = t.pickup ? isPast(shiftIso(t.pickup, 1), now) : false;
        const plate = driverById(b.driverId).plate;
        if (!noShowPassed) {
          // ص4 — قبل الجلب + ساعة
          const sentence = fullDay
            ? `مؤكد. يبدأ ${driver} اليوم ${t.pickup ? clockOf(t.pickup) : clockOf(t.arrivalStart)}.`
            : `مؤكد. يأتي ${driver} للاستلام ${dayDisplay(t.pickup ?? b.readyFrom)} الساعة ${t.pickup ? clockOf(t.pickup) : '—'}.`;
          return card('ص4', sentence, `قبل تسليم الغرض، تأكد أن رقم اللوحة ${plate}.`, contact('اتصل وذكّره عبر واتساب'), [], ['اقترح تغيير السعر أو الموعد', 'ألغِ الحجز', 'بلّغ الإدارة']);
        }
        if (!isPast(t.arrivalStart, now)) {
          // ص5 — بعد الجلب + ساعة وقبل بداية_الوصول
          return card('ص5', 'مضت ساعة على وقت الجلب، ولم يسجّل السائق الاستلام.', 'إن أخذ الغرض ونسي التسجيل فلا مشكلة. اتصل به أولاً.', contact('اتصل وذكّره عبر واتساب'), ['لم يحضر السائق'], ['اقترح تغيير السعر أو الموعد', 'ألغِ الحجز', 'بلّغ الإدارة']);
        }
        // ص6 — بعد بداية_الوصول
        const closeAt = shiftIso(t.arrivalEnd, DAY_H);
        return card('ص6', 'لم يسجّل السائق استلاماً ولا تسليماً.', `إن استلم الزبون الغرض، أكّد وصوله. وإن لم يتحرك أحد، يُغلق الحجز «لم يكتمل» ${dayDisplay(closeAt)} ${clockOf(closeAt)}.`, { kind: 'action', label: 'وصل الغرض' }, noShowPassed ? ['لم يحضر السائق'] : [], ['اقترح تغيير السعر أو الموعد', 'ألغِ الحجز', 'بلّغ الإدارة']);
      }
      case 'withDriver': {
        if (fullDay) {
          // «الجمل تتغير بالمنطق نفسه» (3.4.2 خاتمة)
          return card('ص7', `بدأ ${driver} اليوم ${b.events.pickupAt ? clockOf(b.events.pickupAt) : clockOf(t.arrivalStart)}.`, `يوم كامل لمشروعك حتى ${clockOf(t.arrivalEnd)}.`, null, [], ['اقترح تغيير السعر أو الموعد', 'بلّغ الإدارة']);
        }
        if (!isPast(t.arrivalStart, now)) {
          // ص7 — قبل بداية_الوصول
          return card('ص7', `استلم ${driver} الغرض ${b.events.pickupAt ? `${dayDisplay(b.events.pickupAt)} ${clockOf(b.events.pickupAt)}` : '—'}.`, `يسلّمه ${dayDisplay(t.arrivalStart)} ${periodDisplay(t.arrivalStart, t.arrivalEnd)}.`, null, [], ['اقترح تغيير السعر أو الموعد', 'بلّغ الإدارة']);
        }
        if (!isPast(t.arrivalEnd, now)) {
          // ص8 — بين بداية_الوصول ونهايته
          return card('ص8', 'الغرض في الطريق.', `الوصول حتى ${clockOf(t.arrivalEnd)}.`, null, ['وصل الغرض'], ['اقترح تغيير السعر أو الموعد', 'بلّغ الإدارة']);
        }
        // ص9 — بعد نهاية_الوصول
        const adminAt = shiftIso(t.arrivalEnd, DAY_H);
        return card('ص9', 'انتهى وقت الوصول، ولم يسجّل السائق التسليم.', `اتصل به أولاً. إن لم يتحرك أحد، ينتقل الحجز إلى الإدارة ${dayDisplay(adminAt)} ${clockOf(adminAt)}.`, contact('اتصل وذكّره عبر واتساب'), ['وصل الغرض', 'الغرض لم يصل'], ['اقترح تغيير السعر أو الموعد', 'بلّغ الإدارة']);
      }
      case 'failed': // ص10
        return card('ص10', `تعذّر على ${driver} التسليم: ${b.events.failedReason ?? '—'}.`, 'تفاهما بالهاتف أو بواتساب. يسجّل السائق إن سلّم الغرض أو أرجعه.', contact('اتصل وذكّره عبر واتساب'), [], ['اقترح تغيير السعر أو الموعد', 'بلّغ الإدارة']);
      case 'delivered': {
        // ص11 — سطر المبلغ عند التسليم إن وُجد
        const amountLine = codSentenceOf(b);
        const closeAt = shiftIso(b.events.deliveredAt ?? now, DAY_H);
        return card('ص11', `سجّل ${driver} التسليم ${b.events.deliveredAt ? `${dayDisplay(b.events.deliveredAt)} ${clockOf(b.events.deliveredAt)}` : '—'}.${amountLine}`, `أكّد إن كان كل شيء سليماً. إن لم تؤكد، يصير الحجز «مكتملاً» ${dayDisplay(closeAt)} ${clockOf(closeAt)}.`, { kind: 'action', label: 'لا توجد مشكلة' }, ['هناك مشكلة'], ['بلّغ الإدارة']);
      }
      case 'withAdmin': // ص12
        return card('ص12', 'الحجز لدى الإدارة.', `${adminReasonLine(b, 'owner')} تتواصل الإدارة معكما وتغلق الحجز.`, null, [], ['بلّغ الإدارة']);
      case 'done': {
        if (b.events.ratingOpenedAt && !b.events.rating && !isPast(shiftIso(b.events.ratingOpenedAt, 48), now)) {
          // ص13 — التقييم مفتوح ولم يُنجز
          const closeAt = shiftIso(b.events.ratingOpenedAt, 48);
          return card('ص13', 'اكتمل التوصيل.', `قيّم ${driver} قبل ${dayDisplay(closeAt)} ${clockOf(closeAt)}.`, { kind: 'action', label: `قيّم ${driver}` }, ['احجز الطلب نفسه'], ['بلّغ الإدارة']);
        }
        // ص14 — بعد التقييم أو انتهاء نافذته
        const rated = b.events.rating ? ` وقيّمت ${driver} ${b.events.rating.stars} من 5.` : '';
        return card('ص14', `اكتمل التوصيل.${rated}`, null, { kind: 'action', label: 'احجز الطلب نفسه' }, [], ['بلّغ الإدارة']);
      }
      case 'notDone': {
        // ص15 — مع سطر الاعتراض إن كان (ر-ص4)
        const objection = b.events.driverObjectionAt ? ' اعترض السائق، والإدارة ستقرر.' : '';
        return card('ص15', 'لم يكتمل.', `${notDoneReasonLine(b, 'owner')}${objection}`, { kind: 'action', label: 'احجز الطلب نفسه' }, b.notDoneReason === 'driverNoShow' ? ['قيّم السائق'] : [], ['بلّغ الإدارة']);
      }
      case 'cancelled': // ص16
        return card('ص16', 'أُلغي الحجز.', `${cancelledByLine(b, 'owner')}: ${b.events.cancelReason ?? '—'}.`, { kind: 'action', label: 'احجز الطلب نفسه' }, [], []);
      case 'declined': // ص17
        return card('ص17', `اعتذر ${driver}.`, `السبب: ${b.events.cancelReason ?? '—'}.`, { kind: 'action', label: 'أرسل لسائق آخر' }, ['احجز الطلب نفسه'], []);
      case 'expired': // ص18
        return card('ص18', 'انتهى الطلب بلا رد.', `لم يرد ${driver} قبل وقت الوصول.`, { kind: 'action', label: 'أرسل لسائق آخر' }, ['احجز الطلب نفسه'], []);
    }
  }

  // ── السائق (س1–س14) ──
  const project = projectNameOf(b);
  const from = b.from;
  switch (b.state) {
    case 'awaitingDriver': // س1
      return card('س1', `طلب جديد من ${project}.`, `إن لم ترد، ينتهي الطلب ${clockOf(t.arrivalStart)}.`, { kind: 'action', label: 'وافق' }, ['اعتذر'], ['بلّغ الإدارة']);
    case 'awaitingPriceApproval': // س2
      return card('س2', `وافقت بـ ${moneyD(b.offeredPrice ?? 0)} د.`, `بانتظار موافقة ${project} على السعر. إن لم يرد، ينتهي الطلب ${clockOf(t.arrivalStart)}.`, null, [], ['بلّغ الإدارة']);
    case 'confirmed': {
      const pickupPassed = t.pickup ? isPast(t.pickup, now) : false;
      const sentence = fullDay
        ? `اليوم يبدأ ${clockOf(t.pickup ?? t.arrivalStart)}.`
        : `الجلب ${dayDisplay(t.pickup ?? b.readyFrom)} الساعة ${t.pickup ? clockOf(t.pickup) : '—'}.`;
      const explanation = `من ${from.area}، ${from.governorate}.${from.contact ? ` اسأل عن ${from.contact.name}.` : ''}`;
      if (!pickupPassed) {
        // س3 — قبل الجلب (ContactBar لـ«اسأل عن» في الثانوي)
        return card('س3', sentence, explanation, { kind: 'action', label: fullDay ? 'بدأت اليوم' : 'استلمت الغرض' }, [], ['اقترح تغيير السعر أو الموعد', 'ألغِ الحجز', 'بلّغ الإدارة'], from.contact ? `اسأل عن ${from.contact.name}` : null);
      }
      // س4 — بعد الجلب (وقت الجلب بلون waiting — الشكل عند التركيب)
      return card('س4', sentence, 'إن استلمت، سجّل الآن.', { kind: 'action', label: fullDay ? 'بدأت اليوم' : 'استلمت الغرض' }, ['سلّمت الغرض أيضاً؟ سجّل التسليم'], ['اقترح تغيير السعر أو الموعد', 'ألغِ الحجز', 'بلّغ الإدارة']);
    }
    case 'withDriver': {
      if (fullDay) {
        // اليوم الكامل عند السائق (3.4.2): «أنهيت اليوم» و«تعذّر إكمال اليوم»
        const codNote = b.cod ? ` استلم ${moneyD(b.cod.amount)} د قبل نهاية اليوم.` : '';
        return card('س5', 'اليوم جارٍ.', `أنهِ اليوم عند الانتهاء، حتى ${clockOf(t.arrivalEnd)}.${codNote}`, { kind: 'action', label: 'أنهيت اليوم' }, ['تعذّر إكمال اليوم'], ['اقترح تغيير السعر أو الموعد', 'بلّغ الإدارة']);
      }
      const to = b.to;
      const codNote = b.cod ? ` استلم ${moneyD(b.cod.amount)} د قبل التسليم.` : '';
      // س5 — مع السائق (ContactBar للمستلم في الثانوي ثم تعذّر التسليم)
      return card('س5', 'الغرض معك.', `التسليم ${dayDisplay(t.arrivalStart)} ${periodDisplay(t.arrivalStart, t.arrivalEnd)}${to ? ` في ${to.area}، ${to.governorate}` : ''}.${codNote}`, { kind: 'action', label: 'وصّلت' }, ['تعذّر التسليم'], ['اقترح تغيير السعر أو الموعد', 'بلّغ الإدارة'], to?.contact ? `المستلم ${to.contact.name}` : null);
    }
    case 'failed': // س6
      return card('س6', `سجّلت أن التسليم تعذّر: ${b.events.failedReason ?? '—'}.`, `تفاهم مع ${project} بالهاتف أو بواتساب، وسجّل ما حدث.`, { kind: 'action', label: 'وصّلت' }, ['أرجعت الغرض'], ['اقترح تغيير السعر أو الموعد', 'بلّغ الإدارة']);
    case 'delivered': {
      // س7 — «سلّمت المبلغ» إن كان لديك مبلغ ولم تسلّمه بعد
      const hasPendingMoney = b.cod?.collectedByDriver && !b.cod.driverHandedToOwner;
      const closeAt = shiftIso(b.events.deliveredAt ?? now, DAY_H);
      return card('س7', `وصّلت ${b.events.deliveredAt ? `${dayDisplay(b.events.deliveredAt)} ${clockOf(b.events.deliveredAt)}` : '—'}.`, `بانتظار تأكيد ${project}. إن لم يؤكد، يصير الحجز «مكتملاً» ${dayDisplay(closeAt)} ${clockOf(closeAt)}.`, hasPendingMoney ? { kind: 'action', label: 'سلّمت المبلغ' } : null, [], ['بلّغ الإدارة']);
    }
    case 'withAdmin': // س8
      return card('س8', 'الحجز لدى الإدارة.', `${adminReasonLine(b, 'driver')} تتواصل الإدارة معك.`, null, [], ['بلّغ الإدارة']);
    case 'notDone': {
      if (b.notDoneReason === 'driverNoShow' && b.events.noShowAt && !b.events.driverObjectionAt && !isPast(shiftIso(b.events.noShowAt, 48), now)) {
        // س9 — مهلة الاعتراض مفتوحة
        return card('س9', `سجّل ${project} أنك لم تحضر.`, 'إن لم يكن صحيحاً، اعترض والإدارة تقرر. وإن استلمت الغرض فعلاً، سجّل الاستلام.', { kind: 'action', label: 'غير صحيح' }, ['استلمت الغرض'], []);
      }
      if (b.notDoneReason === 'goodsReturned') {
        // س10 — بعد «أرجعت الغرض» [قرار 19]
        return card('س10', 'أرجعت الغرض.', 'إن اتفقتما على أجرة للإرجاع، اقترحها.', { kind: 'action', label: 'اقترح أجرة الإرجاع' }, [], ['بلّغ الإدارة']);
      }
      // س11 — ما سبق (مكتمل أو لم يكتمل)
      const hasPendingMoney = b.cod?.collectedByDriver && !b.cod.driverHandedToOwner;
      return card('س11', 'لم يكتمل.', notDoneReasonLine(b, 'driver'), hasPendingMoney ? { kind: 'action', label: 'سلّمت المبلغ' } : null, [], ['بلّغ الإدارة']);
    }
    case 'done': {
      // س11 — مكتمل
      const hasPendingMoney = b.cod?.collectedByDriver && !b.cod.driverHandedToOwner;
      const rated = b.events.rating ? `قيّمك ${project} ${b.events.rating.stars} من 5.` : null;
      return card('س11', 'اكتمل.', rated, hasPendingMoney ? { kind: 'action', label: 'سلّمت المبلغ' } : null, [], ['بلّغ الإدارة']);
    }
    case 'cancelled': // س12
      return card('س12', 'أُلغي الحجز.', `${cancelledByLine(b, 'driver')}: ${b.events.cancelReason ?? '—'}.`, null, [], []);
    case 'declined': // س13
      return card('س13', 'اعتذرت عن الطلب.', `السبب: ${b.events.cancelReason ?? '—'}.`, null, [], []);
    case 'expired': // س14
      return card('س14', 'انتهى الطلب.', b.events.driverRespondedAt ? `لم يوافق ${project} على السعر قبل وقت الوصول.` : 'لم ترد قبل وقت الوصول.', null, [], []);
  }
}

/* ── 4.5: تغطية مسارات الحالات ──────────────────────────────────────── */

/** انتقال حالة في جدول الكونسبت §6.1 كما غطّته رحلة أو رحلات 3.3. */
export interface DeliveryTransition {
  from: BookingState;
  to: BookingState;
  /** ما يحدث (نص الجدول). */
  trigger: string;
  /** الرحلات التي تغطيه (ر-ص/ر-س/ر-أ — الجزء 4). */
  journeys: readonly string[];
}

/**
 * جدول 4.5 حرفيًا (19 صفًا) — يربط كل انتقال برحلته، والاختبار يتحقق أن
 * كل حالة داخلية وردت وأن كل انتقال بين حالات معروفة.
 */
export const DELIVERY_TRANSITIONS: readonly DeliveryTransition[] = [
  { from: 'awaitingDriver', to: 'confirmed', trigger: 'وافق السائق بالسعر المتوقع', journeys: ['ر-ص2', 'ر-س3/4'] },
  { from: 'awaitingDriver', to: 'awaitingPriceApproval', trigger: 'وافق بسعر آخر أو لم يكن هناك سعر', journeys: ['ر-ص2', 'ر-س3/4'] },
  { from: 'awaitingDriver', to: 'declined', trigger: 'اعتذر السائق', journeys: ['ر-ص2', 'ر-س3/5'] },
  { from: 'awaitingDriver', to: 'cancelled', trigger: 'ألغى صاحب المشروع أو أرسل لسائق آخر', journeys: ['ر-ص2'] },
  { from: 'awaitingDriver', to: 'expired', trigger: 'لم يرد حتى بداية_الوصول', journeys: ['ر-ص2'] },
  { from: 'awaitingPriceApproval', to: 'confirmed', trigger: 'وافق صاحب المشروع على السعر', journeys: ['ر-ص2'] },
  { from: 'awaitingPriceApproval', to: 'cancelled', trigger: 'رفض صاحب المشروع السعر', journeys: ['ر-ص2'] },
  { from: 'awaitingPriceApproval', to: 'expired', trigger: 'لم يرد حتى بداية_الوصول', journeys: ['ر-ص2'] },
  { from: 'confirmed', to: 'withDriver', trigger: '«استلمت الغرض»', journeys: ['ر-ص3', 'ر-س4'] },
  { from: 'confirmed', to: 'delivered', trigger: '«وصّلت» دون «استلمت»', journeys: ['ر-س4', 'البطاقة س4'] },
  { from: 'confirmed', to: 'cancelled', trigger: 'أي طرف قبل الجلب', journeys: ['ر-ص8', 'ر-س6'] },
  { from: 'confirmed', to: 'notDone', trigger: '«لم يحضر السائق»', journeys: ['ر-ص4'] },
  { from: 'confirmed', to: 'done', trigger: '«وصل الغرض» من صاحب المشروع', journeys: ['ر-ص5'] },
  { from: 'confirmed', to: 'notDone', trigger: 'مضى يوم بلا إشارة', journeys: ['ر-ص5'] },
  { from: 'withDriver', to: 'delivered', trigger: '«وصّلت»', journeys: ['ر-س4', 'ر-س5'] },
  { from: 'withDriver', to: 'failed', trigger: '«تعذّر التسليم»', journeys: ['ر-س4', 'ر-س5'] },
  { from: 'withDriver', to: 'done', trigger: '«وصل الغرض» أكّده صاحب المشروع', journeys: ['ر-ص5'] },
  { from: 'withDriver', to: 'withAdmin', trigger: '«الغرض لم يصل» أو حجز عالق', journeys: ['ر-ص5'] },
  { from: 'failed', to: 'delivered', trigger: 'نجحت المحاولة الثانية', journeys: ['ر-ص6', 'ر-س5'] },
  { from: 'failed', to: 'notDone', trigger: '«أرجعت الغرض»', journeys: ['ر-ص6', 'ر-س5'] },
  { from: 'failed', to: 'withAdmin', trigger: 'لم يتحرك أحد حتى المهلة', journeys: ['ر-ص6', 'ر-س5'] },
  { from: 'delivered', to: 'done', trigger: '«لا توجد مشكلة» أو تلقائيًا بعد 24 ساعة', journeys: ['ر-ص3'] },
  { from: 'delivered', to: 'withAdmin', trigger: '«هناك مشكلة»', journeys: ['ر-ص3'] },
  { from: 'withAdmin', to: 'done', trigger: 'قرار الإدارة بالإغلاق مكتملًا', journeys: ['ر-أ3'] },
  { from: 'withAdmin', to: 'notDone', trigger: 'قرار الإدارة بالإغلاق غير مكتمل', journeys: ['ر-أ3'] },
  { from: 'notDone', to: 'withDriver', trigger: '«استلمت الغرض» بعد «لم يحضر»', journeys: ['ر-ص4', 'ر-س7'] },
];

/** الحالات النهائية — لا رجوع منها إلا بحجز جديد (الكونسبت §6.1). */
export const FINAL_BOOKING_STATES: readonly BookingState[] = ['done', 'notDone', 'cancelled', 'declined', 'expired'];
