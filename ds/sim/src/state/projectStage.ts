/**
 * projectStage.ts — MICRO-R8 (القسم 4: المشروع الجديد): مرحلة المشروع
 * الذي فيه المالك — «متى يظهر كل قسم لأول مرة» تُقرأ منها ومن البيانات.
 *
 *   - 'none'   المالك بلا مشروع (لم ينشئ مشروعاً بعد): الشكل نفسه في
 *              أربعة تبويبات بزر «أنشئ مشروعك»، والسوق مفتوح كامل.
 *   - 'empty'  مشروع بلا طلب ولا مبلغ ولا توصيلة: شاشة البداية في
 *              «مشروعي الآن» و«كم معك الآن؟» في المالية.
 *   - 'active' مشروع فيه حركة واحدة على الأقل (السيناريو العادي).
 *
 * «فارغ» تُشتق من البيانات نفسها لا من علم — اختبار «بلا طلب ولا مبلغ
 * ولا توصيلة» على بيانات المشروع الحالي وحده (طلباته وحركاته وديونه
 * وتوصيلاته وحجوزاته — قرار projectView نفسه في الشاشات: الريف
 * ببياناته الثابتة وبعلم wipedProjects، والياسمين من الحالة).
 * و'none' علم صريح (`noProject`): المشروع موجود أو لا — لا يُعرف من
 * بيانات فارغة وحدها.
 *
 * الدخول من صفحة السيناريوهات بالفعل `project/enter-stage`:
 *   - 'empty' و'none' تفرغان بيانات المشروع المفتوح فعلاً — الطلبات
 *     والحركات والديون والتوصيلات والحجوزات ومواعيد الدفع والمنتجات
 *     و«أدواتي» وأجوبة «راجع فلوسك» — بعد أن تُحفظ بيانات المشروع
 *     المزروع (Zman Greens) كاملة في `stageBackup`: فلا تتغيّر بيانات
 *     Zman Greens في السيناريو العادي، وترجع كاملة بـ'active'. والنسخة
 *     المحفوظة لا تُكتب فوقها البيانات الفارغة مهما تكرر الدخول.
 *     وكل ورقة أو مسودة أو حجز مفتوح من قبل تُغلق (شريحة الواجهة
 *     والتوصيل تعودان إلى بدايتهما) — كل ما فيها يشير إلى بيانات خرج
 *     منها المالك.
 *   - 'active' يستعيد النسخة المحفوظة؛ بلا نسخة (مشروع مُسح بـ
 *     `project/wipe` مثلاً) لا يغيّر شيئاً في البيانات.
 * ورصيد البداية في الدخولين 'unasked': «كم معك الآن؟» مكان بطاقة الرصيد
 * (كتابته بـproject/opening حركتا الافتتاح، و«لاحقاً» بـproject/openingSkip).
 *
 * من الجديد الفارغ: أول طلب أو أول مبلغ (حركتا الافتتاح) أو أول حجز
 * يجعل المرحلة 'active' من البيانات وحدها — بلا فعل إضافي؛ ولهذا كل
 * شاشة تُشتق من البيانات (لا رقم قبل أول حركة تصنعه). ومسح بيانات
 * المشروع (`project/wipe`) يؤدي إلى 'empty' من البيانات وحدها كذلك.
 *
 * لا يغيّر الدور ولا شريحة السوق (السوق لكل المشاريع): الشاشة التي
 * تستعمله ترسل role/change بعده.
 */
import type { SimState } from './types';
import type { FundId } from '../data/types';
import { initialDeliveryUi, initialPricing, initialUi } from './initial';
import { REEF, SIM_TODAY } from '../data';

/** مراحل المشروع (القسم 4). */
export type ProjectStage = 'none' | 'empty' | 'active';

/** بيانات المشروع المزروع كما كانت قبل دخول مرحلة الفراغ — تُستعاد
 *  كاملة بالعودة إلى 'active'، ولا تُقرأ في أي شاشة. */
export interface ProjectStageBackup {
  orders: SimState['orders'];
  movements: SimState['movements'];
  debts: SimState['debts'];
  deliveries: SimState['deliveries'];
  bookings: SimState['bookings'];
  paymentSchedules: SimState['paymentSchedules'];
  paymentOccurrences: SimState['paymentOccurrences'];
  products: SimState['products'];
  reviews: SimState['reviews'];
  pricing: SimState['pricing'];
  delivery: SimState['delivery'];
  wipedProjects: NonNullable<SimState['wipedProjects']>;
  openingState: SimState['openingState'];
  /** قيمة مفتاح «الافتتاحية غير معروفة» في المؤشرات قبل الدخول. */
  unknownOpening: boolean;
  /** يوم إنشاء المشروع المزروع (غائب: لم يُنشأ من السيناريو) وإشعاراته
   *  وعلم أول فتح للسوق — قبل الدخول. */
  projectCreatedAt: string | undefined;
  marketOpened: boolean | undefined;
  notifications: SimState['notifications'];
}

/** بيانات المشروع الحالي وحده — قرار projectView نفسه، والحجوزات من
 *  المشروع نفسه في الحالتين (شاشة «التوصيل» تقرأها كذلك). */
function projectData(state: SimState) {
  if (state.project === 'reef') {
    const wiped = (state.wipedProjects ?? []).includes('reef');
    return {
      orders: state.orders.filter((o) => o.project === 'reef'),
      movements: wiped ? [] : REEF.movements,
      debts: [] as readonly SimState['debts'][number][],
      deliveries: [] as readonly SimState['deliveries'][number][],
      bookings: state.bookings.filter((b) => b.project === 'reef'),
    };
  }
  return {
    orders: state.orders.filter((o) => o.project === 'yasmine'),
    movements: state.movements,
    debts: state.debts,
    deliveries: state.deliveries,
    bookings: state.bookings.filter((b) => b.project === 'yasmine'),
  };
}

/** «فارغ» = بلا طلب ولا مبلغ (حركة ولا دين، ولا رصيد بداية مكتوب —
 *  والصفر المكتوب مبلغ)؛ التوصيلات والحجوزات لا تُعدّ (أمر المالك
 *  31/12: مسح بيانات المشروع لا يشمل التوصيل، فيبقى «فارغاً» بعده). */
export function projectIsEmpty(state: SimState): boolean {
  const d = projectData(state);
  return (
    state.openingState !== 'written'
    && d.orders.length === 0
    && d.movements.length === 0
    && d.debts.length === 0
  );
}

/** مرحلة المشروع الذي فيه المالك (القسم 4). */
export function projectStage(state: SimState): ProjectStage {
  if (state.noProject === true) return 'none';
  return projectIsEmpty(state) ? 'empty' : 'active';
}

/** رصيد صندوق معروف؟ — المصدر الوحيد: كل شاشة تعرض رصيد صندوق أو
 *  مجموع الصناديق تسأله ولا تقرأ علم الافتتاحية من مكان آخر.
 *  - مفتاح لوحة المحاكاة «افتتاحي غير معروف (الكاش)» (§7.3): الكاش غير
 *    معروف حتى أول مطابقة تُتمه (recon/apply بknownFund يطفئه) — والمجموع
 *    الذي فيه يصير مجهولاً. كان مواعيد الدفع تقرأ المفتاح وحدها،
 *    فلما قرأت هذه الدالة قبله ظهر «رصيدك» برقم وهو غير معروف (K2).
 *  - السيناريو العادي (openingState غائب) أو صندوق كتبه المالك (وليس
 *    في openingUnknown)؛ وفي 'unasked' و'skipped'، وفي الصندوق الذي تُرك
 *    حقلها فارغاً، الرصيد «—» لا رقم من الحركات وحدها (القسم 4). */
export function fundOpeningKnown(state: SimState, fund: FundId): boolean {
  if (state.toggles.unknownOpening && fund === 'cash') return false;
  if (state.openingState === undefined) return true;
  if (state.openingState !== 'written') return false;
  return !(state.openingUnknown ?? []).includes(fund);
}

/** «كم معك الآن؟» مكان بطاقة الرصيد: رصيد البداية لم يُكتب ولم يُتخطَ. */
export function openingUnasked(state: SimState): boolean {
  return state.openingState === 'unasked';
}

/** أنصاف «أول…» — لافتة «مشروعي الآن» الخضراء بعد أول طلب أو أول
 *  مبلغ (كتابة الرصيد) أو أول حجز. */
export type FirstKind = 'order' | 'amount' | 'delivery';

/** هل حجز واحد على الأقل لمشروع المالك الحالي؟ (شاشة «التوصيل» تقرأ
 *  الحجوزات من المشروع نفسه). */
export function projectHasBooking(state: SimState): boolean {
  return state.bookings.some((b) => b.project === state.project);
}

/** أي لافتة «أول…» تُعرض الآن: أول حصل ولم يُرَ (الخروج من «مشروعي
 *  الآن» يحفظه مرئياً في ui.firstSeen — المخفّض) — في المشروع الجديد
 *  وحده (projectCreatedAt) وإلا لقالت للسيناريو العادي «سجّلت أول
 *  طلب» عن طلبه المزروع. */
export function firstBannerKind(state: SimState): FirstKind | null {
  if (state.projectCreatedAt === undefined) return null;
  const seen = state.ui.firstSeen ?? {};
  const sandbox = state.openingState !== undefined;
  if (sandbox && projectData(state).orders.length > 0 && !seen.order) return 'order';
  if (sandbox && projectHasBooking(state) && !seen.delivery) return 'delivery';
  if (state.openingState === 'written' && !seen.amount) return 'amount';
  return null;
}

/** هل للبيع أو المصروف حركة محفوظة واحدة على الأقل؟ — «بطاقة «مبيعات
 *  اليوم» والأزرار: بعد أول بيع أو مصروف». الافتتاح حركة مال لا بيع،
 *  والدفعات المقدمة مال لا بيع. تسليم الطلب بيع: نموذج «بيع أو طلب»
 *  (الرحلة بلمس حقيقي) يسجّل بيعه حركة `deliver` («تسليم — إيراد»،
 *  القرار 80ب) مع التحصيل، فبدونها لا تظهر البطاقة بعده أبداً. */
export function hasSaleOrExpense(state: SimState): boolean {
  const { movements } = projectData(state);
  return movements.some((m) => m.saved && !m.cancelled && (m.op === 'sale' || m.op === 'expense' || m.op === 'deliver'));
}

/** نسخة كاملة مما يُفرغ بالدخول (لا تُنسخ شريحة السوق ولا الإدارة ولا
 *  الجلسة — لكل المشاريع أو للجهاز). */
function backupOf(state: SimState): ProjectStageBackup {
  return {
    orders: state.orders,
    movements: state.movements,
    debts: state.debts,
    deliveries: state.deliveries,
    bookings: state.bookings,
    paymentSchedules: state.paymentSchedules,
    paymentOccurrences: state.paymentOccurrences,
    products: state.products,
    reviews: state.reviews,
    pricing: state.pricing,
    delivery: state.delivery,
    wipedProjects: [...(state.wipedProjects ?? [])],
    openingState: state.openingState,
    unknownOpening: state.toggles.unknownOpening,
    projectCreatedAt: state.projectCreatedAt,
    marketOpened: state.marketOpened,
    notifications: state.notifications,
  };
}

/** الدخول في 'empty' أو 'none': البيانات فارغة فعلاً، والنسخة المحفوظة
 *  كما هي إن وُجدت (لا تُكتب فوقها البيانات الفارغة). */
function enterSandBox(state: SimState, noProject: boolean): SimState {
  const backup = state.stageBackup ?? backupOf(state);
  const project = state.project;
  return {
    ...state,
    noProject,
    stageBackup: backup,
    // يوم إنشاء المشروع الجديد: «أكمل متى شئت» يختفي بعد 7 أيام منه.
    projectCreatedAt: SIM_TODAY,
    // «ابحث عن مورّد» يختفي بعد أول فتح للسوق — لم يُفتح بعد.
    marketOpened: false,
    // الجرس: لا رقم قبل أول إشعار حقيقي — إشعارات المشروع المزروع
    // ليست لهذا المشروع.
    notifications: [],
    orders: state.orders.filter((o) => o.project !== project),
    movements: [],
    debts: [],
    deliveries: [],
    bookings: state.bookings.filter((b) => b.project !== project),
    paymentSchedules: [],
    paymentOccurrences: [],
    products: [],
    reviews: { ...state.reviews, orders: {}, debts: {}, payments: {}, lastDone: null, lastClean: true, lastResult: [] },
    pricing: initialPricing(),
    delivery: initialDeliveryUi(),
    wipedProjects: project === 'reef' && !(state.wipedProjects ?? []).includes('reef')
      ? [...(state.wipedProjects ?? []), 'reef']
      : state.wipedProjects,
    openingState: 'unasked',
    // المؤشرات: الافتتاحية غير معروفة في مشروع جديد حتى تُكتب.
    toggles: { ...state.toggles, unknownOpening: true },
    ui: initialUi(),
  };
}

/** العودة إلى 'active': تستعيد النسخة المحفوظة كاملة، وبلا نسخة لا
 *  يغيّر شيئاً في البيانات. */
function leaveSandBox(state: SimState): SimState {
  const b = state.stageBackup;
  if (!b) return state.noProject ? { ...state, noProject: false } : state;
  return {
    ...state,
    noProject: false,
    stageBackup: undefined,
    orders: b.orders,
    movements: b.movements,
    debts: b.debts,
    deliveries: b.deliveries,
    bookings: b.bookings,
    paymentSchedules: b.paymentSchedules,
    paymentOccurrences: b.paymentOccurrences,
    products: b.products,
    reviews: b.reviews,
    pricing: b.pricing,
    delivery: b.delivery,
    wipedProjects: b.wipedProjects,
    openingState: b.openingState,
    projectCreatedAt: b.projectCreatedAt,
    marketOpened: b.marketOpened,
    notifications: b.notifications,
    toggles: { ...state.toggles, unknownOpening: b.unknownOpening },
    ui: initialUi(),
  };
}

/** الدخول في 'active' من المشروع الجديد نفسه (بلا نسخة محفوظة — بعد
 *  `project/wipe`): بيانات المشروع كما هي، والرصيد من بياناته. */
export function enterProjectStage(state: SimState, stage: ProjectStage): SimState {
  if (stage === 'active') {
    if (state.stageBackup) return leaveSandBox(state);
    // مشروع جديد فيه حركات: مرحلته 'active' من البيانات؛ رصيد بدايته
    // باقٍ كما كتبه المالك (لا يُعرف من لا شيء).
    return state.noProject ? { ...state, noProject: false } : state;
  }
  return enterSandBox(state, stage === 'none');
}
