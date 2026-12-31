/**
 * The initial state — §5.2 verbatim, assembled by the data module, plus the
 * neutral shell defaults (role screen, tab order ب, everything off).
 */
import { DEBTS, DELIVERIES, DRIVERS, LISTINGS, MOVEMENTS, NOTIFICATIONS, ORDERS, REEF, DRIVERS_QUEUE, REPORTS_QUEUE, REVIEW_QUEUE, BOOKINGS, BOOKING_DRIVERS } from '../data';
import type { SimState, TasksState, UiState } from './types';
import type { DeliveryUiState, DriverApplyState, DriverPriceBook } from '../delivery/types';
import type { AdminState, MarketState, ListingDraft } from './types';
import { SEED_SAVED, SEEN_RECENT, MARKET_LISTINGS } from '../data/marketData';
import { PRODUCTS } from '../data/products';
import type { MarketListing } from '../data/marketTypes';
import { todayISO } from './clock';
import { loadMenuSettings } from './menuPersist';

/* الجزء 2 (الأثر المحفوظ): ما يغيّره المستخدم من القائمة يبقى بعد
   إعادة فتح التطبيق — قراءة المفتاح الواحد مرة واحدة عند البناء. */
const menuSaved = typeof window !== 'undefined' ? loadMenuSettings() : {};

export function initialUi(): UiState {
  // MAIN-SCREENS 4.3: التقويم هو الافتراضي، والتطبيق يحفظ آخر عرض اختاره
  // المستخدم — المحاكاة تحفظه على الجهاز (مسموح في المحاكاة وحدها) بجوار
  // مفاتيح تفضيلات الواجهة الأخرى (خط 200%، وما الجديد).
  let savedView: 'list' | 'calendar' = 'calendar';
  try {
    const stored = window.localStorage.getItem('micro-sim:orders-view');
    if (stored === 'list' || stored === 'calendar') savedView = stored;
  } catch {
    // بيئة بلا تخزين: الافتراضي التقويم.
  }
  return { screen: 'today', navKind: 'tab', startFlowOpen: false, prevScreen: null, navStack: [], selectedDate: null, ordersView: savedView, openListing: null, sheet: null, sheetStack: [],
    accountPanel: false, panelPage: null, phoneCleanupPending: false, landPending: null,
  cancelToast: null, savedNotice: null, land: null, lastDetrack: null, heldNew: [], askPending: null, askResult: null, askUnread: false,
    driverRatingsUnread: false, askPrefill: null, inviteArmed: false, tipOpen: false, askReturnShot: null, askReturnRun: 0, responsibilitySeen: false, search: '', searchOpen: false, searchReturn: null, lastMarketScreen: null,
    settingsEdits: menuSaved.settingsEdits ?? { nameOverrides: {}, projectLogo: null, personPhoto: null, personName: null },
    notifyPrefs: menuSaved.notify ?? { enabled: true, orders: true, finance: true, delivery: true, market: true }, recon: null };
}

export function initialTasks(): TasksState {
  return { current: null, statuses: Array(17).fill(null), startedAt: null, taps: 0, errors: 0 };
}

/** أدواتي-1 «التكلفة والسعر» (5.7): المحفوظة فارغة والجلسة نظيفة. */
export function initialPricing(): SimState['pricing'] {
  return { saved: [], openSavedId: null, draft: null, dirty: false, exitAsk: false, saveFailed: false, deletedNotice: false, rollback: null };
}

/** S-سائق (ر-س1): مسودة التقديم فارغة، والصورة والوثائق غير مرفوعة. */
export function initialDriverApply(): DriverApplyState {
  return {
    step: 0,
    name: '',
    phone: '',
    nationalId: '',
    photo: false,
    vehicleKind: '',
    plate: '',
    docs: { id: false, license: false, vehicle: false },
    governorate: '',
    district: '',
    provinces: [],
    insidePrice: null,
    prices: [],
    fullDay: { enabled: false, price: null },
    acceptMicro: false,
    pledge: false,
    status: 'none',
    reason: null,
  };
}

/** D-14 كتاب أسعار السائق الحي (D-1042) — من خطوطه المزروعة: عمّان ←
 *  الزرقاء بـ 3 د؛ وداخل محافظته بلا سعر مزروع. */
export function initialDriverPrices(): DriverPriceBook {
  return { inside: null, rows: [{ from: 'عمّان', to: 'الزرقاء', amount: 3000 }] };
}

/** المجموعة 4 — شريحة واجهة التوصيل الابتدائية (O-01 يفتح على «السائقون»). */
export function initialDeliveryUi(): DeliveryUiState {
  return {
    filters: { from: '', to: '', day: '', vehicle: [], favoritesOnly: false, rating: null, fixedRoute: false, sort: 'rating' },
    openDriverId: null,
    openBookingId: null,
    driverSegment: 'requests',
    selection: null,
    draft: null,
    editOf: null,
    guestSegment: 'market',
    guestFromShare: false,
    // O-06: الياسمين مكتمل (موقعه في بياناتها)، والريف جديد بلا موقع
    // بعد — أول حجز منه يفتح ورقة المعلومات الناقصة.
    projectLocations: {
      yasmine: { governorate: 'عمّان', area: 'ماركا الشمالية', address: 'مخزن الورشة خلف المخابز' },
    },
    /* S-مراجع (خطة 1.5): أهداف شاشات الإدارة — تُفتح من A-01/A-05. */
    adminDriverId: null,
    adminReviewMode: 'apply',
    adminHoldingsFilter: null,
    adminBookingId: null,
    adminProjectId: null,
  };
}

/** S-مراجع (خطة 1.5) — شريحة الإدارة الابتدائية: لا قرارات بعد، ولا
 *  بلاغات، والإشعارات مفعّلة (مفتاح الجهاز الافتراضي). */
export function initialAdmin(): AdminState {
  return {
    docDecisions: {},
    ignoredSignals: [],
    reports: [],
    closed: {},
    noShowDecisions: {},
    alerts: [],
    roadRequests: [],
    suspendedProjects: [],
    notificationsEnabled: true,
    quickProjectName: null,
  };
}

/** S-سوق — الفلاتر الابتدائية: بلا فلاتر، والترتيب الأحدث (3.10). */
export function initialMarketFilters(): MarketState['filters'] {
  return {
    category: null,
    sub: null,
    locations: [],
    delivers: [],
    payments: [],
    pricing: [],
    condition: [],
    availability: [],
    postedWithin: null,
    verifiedOnly: false,
    madeInJordan: false,
    priceMin: null,
    priceMax: null,
    sort: 'newest',
  };
}

/** S-سوق — مسودة المحرر الفارغة (S-05: أول إعلان فارغ عدا الرقم). */
export function emptyListingDraft(): ListingDraft {
  return {
    photos: 0,
    title: '',
    categoryId: null,
    sub: null,
    otherKind: null,
    condition: null,
    madeInJordan: false,
    description: '',
    pricing: null,
    unit: null,
    unitOther: '',
    minOrderQty: '',
    multiple: '',
    price: '',
    tiers: [],
    priceNote: '',
    availability: null,
    options: [],
    city: null,
    area: null,
    pickup: null,
    deliverCities: [],
    payments: [],
    phone: '',
    whatsappMode: null,
    whatsappNumber: '',
    preferredChannel: null,
    hoursMode: null,
    hoursDays: [],
    hoursFrom: null,
    hoursTo: null,
  };
}

/** S-سوق — شريحة السوق الابتدائية: المحفوظة والمشاهدة من البذور،
 * والمورد «مخبز الأصيل للجملة» موثّق (بياناته من marketData)، ومنطقتي
 * من محافظة الحساب (3.8: عمّان ← عمان بلا سؤال)، وبلا فلاتر. */
export function initialMarket(): MarketState {
  return {
    // نسخة عميقة من الإعلانات (المخفض يعدّلها فلا تُمَسّ الثوابت).
    listings: MARKET_LISTINGS.map(deepListing) as MarketListing[],
    filters: initialMarketFilters(),
    resultsTitle: null,
    resultsScope: 'latest',
    resultsSupplierId: null,
    resultsQuery: null,
    savedIds: [...SEED_SAVED],
    // سعر وقت الحفظ: 20932 حُفظ بـ26.500 د والسعر الآن 27.500 د — وسم
    // «تغيّر السعر» في المحفوظة (3.2: خلال سبعة أيام).
    savedPrices: { '20932': 26500 } as Record<string, number>,
    seenIds: [...SEEN_RECENT],
    myArea: { city: 'عمان', area: null },
    // بيانات المورد (S-03) — الاسم من القرار 56، والنوع من بياناته،
    // والشروط موافق عليها (محاكاة مورد مكتمل)، والتوثيق موثّق (شارة
    // «موثّق» على إعلاناته في بيانات الشبكة).
    vendor: { name: 'مخبز الأصيل للجملة', kind: 'منتج محلي', termsAccepted: true, verification: 'verified' },
    editor: null,
    editorStep: 1,
    editorMode: 'new',
    editorEditId: null,
    editorDirty: false,
    revealedNumbers: [],
    safetySeen: false,
    installPromptShown: false,
    reported: [],
    contactedToday: [],
    contactedAt: {},
    reachedAsked: [],
    reachedFor: null,
    /* جولة السوق 2.0 (الرئيسية أصل السلسلة، ودخولها أمامي — ت9):
     * السلسلة في المخزن لا في الحاوية (رجوع تفاصيل الإعلان). */
    nextFlow: { views: [{ name: 'home' }], forward: true },
    /* السوق 2.0 (خلف MARKET_NEXT_READY): عدّاد ضغطات تبويب «السوق»
     * أثناء الجولة — 0 حتى أول ضغطة (مفتاح تركيب الحاوية). */
    nextHomePress: 0,
  };
}

/** نسخة عميقة لإعلان سوق (الشرائح والخيارات مصفوفات حية). */
function deepListing(l: MarketListing): MarketListing {
  return {
    ...l,
    tiers: l.tiers?.map((t) => ({ ...t })),
    options: l.options?.map((o) => ({ ...o })),
    payments: [...l.payments],
    delivers: Array.isArray(l.delivers) ? [...l.delivers] : l.delivers,
    serves: l.serves ? [...l.serves] : undefined,
    hours: { ...l.hours, days: l.hours.days ? [...l.hours.days] : undefined },
  };
}

export function initialState(): SimState {
  return {
    version: 1,
    role: null,
    project: menuSaved.project === 'reef' ? 'reef' : 'yasmine',
    /* «ابدأ من جديد» (أمر الجولة 4 البند 3): لا مشروع مُسح في البذرة —
       اللقطة المحفوظة تحمله (يُستعاد من التخزين كما هو). */
    wipedProjects: [],
    buyer: false,
    amountsHidden: menuSaved.amountsHidden ?? false,
    photos: menuSaved.photos ?? { project: null, person: null },
    // §3.1: أول فتح «شهر» (معيار 8: الاختيار محفوظ بين الزيارات).
    dashboardPeriod: 'month',
    movements: MOVEMENTS.map((m) => ({ ...m })),
    debts: DEBTS.map((d) => ({ ...d })),
    /* «مواعيد الدفع» (0.20.0 — القرار 81ج): بذرة واقعية —
       إيجار المحل (شهري، أول الشهر)، وكهرباء ومياه (15 الشهر)،
       واشتراك منصة (مرة واحدة)، ودين مورّد بِتاريخ استحقاق
       (2.2 المصدر الثاني). الجدول الثاني يبدأ فارغًا — الدفعات
       تولد من الموعد (occurrencesOf) ولا تُخزن إلا المدفوعة
       أو المتجاوزة. */
    paymentSchedules: ([

      { id: 'PS1', name: 'إيجار المحل', amount: 45_000, firstDueOn: '2026-10-01', repeat: 'monthly', category: 'إيجار', stoppedOn: null, source: 'user' },
      { id: 'PS2', name: 'كهرباء ومياه', amount: 205_000, firstDueOn: '2026-11-15', repeat: 'monthly', category: 'كهرباء ومياه', stoppedOn: null, source: 'user' },
      { id: 'PS3', name: 'اشتراك منصة المتجر', amount: 7_500, firstDueOn: '2026-12-20', repeat: 'none', category: 'اشتراكات', stoppedOn: null, source: 'user' },
      /* conf91 ج3 (2.2): ديون «عليك» لم تعد source:'debt' في الجدول —
         تُقرأ من state.debts بdueDate (overdueDebtPayments).
         د3 بلا dueDate فلا يظهر (L8). */
    ] as { id: string; name: string; amount: number; firstDueOn: string; repeat: 'none' | 'monthly'; category: string; stoppedOn: string | null; source: 'user' | 'debt'; linkedDebtId?: string }[]).map((p) => ({ ...p })),
    paymentOccurrences: [],
    /* «راجع فلوسك» (الجزء 3): بذرة واقعية — آخر مراجعة قبل يومين نظيفة
       (لا تذكير أسبوعي افتراضياً؛ البطاقة والتذكير يظهران بشرطهما)،
       ولا محاكاة انقطاع. */
    reviews: {
      orders: {},
      debts: {},
      // §3.2-2 — خلف مفتاح 0.20.0 (featureFlags): فارغة دوماً الآن.
      payments: {},
      lastDone: '2026-11-25',
      lastClean: true,
      lastResult: [],
      simAbsenceDays: 0,
    },
    // جولة المستخدم ا-12: طلبا حلويات بيت الريف (2041 مؤكد، 2042 مسودة) عاشا
    // في ثابت REEF.orders ولا يقرأهما أحد — شاشة الطلبات بعد التبديل كانت
    // فارغة رغم وجود البيانات. الطلبات كلها تعيش في الحالة، وprojectView
    // هو الذي يفصل المشروعين (الآن: المالك يرى طلبا الريف بعد التبديل،
    // و«طلب جديد» في الريف يرقّم 2043).
    orders: [...ORDERS, ...REEF.orders].map((o) => ({ ...o })),
    deliveries: DELIVERIES.map((d) => ({ ...d, quotes: d.quotes.map((q) => ({ ...q })) })),
    drivers: DRIVERS.map((d) => ({ ...d, areas: [...d.areas], attachments: [...d.attachments] })),
    /* المجموعة 4 — الحجوزات الحية (نسخ عميقة من BOOKINGS وBOOKING_DRIVERS):
       الأفعال تعدّلها في المخفّض، وثوابت البيانات نفسها لا تُمَس. */
    bookings: BOOKINGS.map((b) => ({ ...b, events: { ...b.events }, cod: b.cod ? { ...b.cod } : null, load: b.load ? { ...b.load } : null })),
    bookingDrivers: BOOKING_DRIVERS.map((d) => ({ ...d, home: { ...d.home }, vehicle: { ...d.vehicle }, routes: d.routes.map((r) => ({ ...r })), rating: 'isNew' in d.rating ? { isNew: true } : { ...d.rating } })),
    delivery: initialDeliveryUi(),
    driverApply: initialDriverApply(),
    driverProfileEdit: null,
    driverPrices: initialDriverPrices(),
    /* S-مراجع (خطة 1.5): شريحة الإدارة. */
    admin: initialAdmin(),
    listings: LISTINGS.map((l) => ({
      ...l,
      tiers: l.tiers?.map((t) => ({ ...t })),
      reports: l.reports ? [...l.reports] : undefined,
    })),
    reviewQueue: REVIEW_QUEUE.map((r) => ({ ...r })),
    reportsQueue: REPORTS_QUEUE.map((r) => ({ ...r })),
    driversQueue: DRIVERS_QUEUE.map((r) => ({ ...r })),
    notifications: NOTIFICATIONS.map((n) => ({ ...n })),
    /* S-سوق (مواصفة السوق): شريحة السوق. */
    market: initialMarket(),
    tabOrder: 'b',
    // وضع التقييم (ملحق الحركة 1.1 — أمر المالك، البند 9): حركات الهوية في
    // كل فتح — الافتراضي مفعّل، والقواعد الحقيقية بإطفائه.
    toggles: { offline: false, slow: false, saveError: false, assistantFail: false, driverMode: false, deliverySuspended: false, font200: false, devBar: false, evaluation: true, unknownOpening: false, voice: 'allow', voiceScript: 'expense' },
    identity: {
      brandAnchor: null,
      brandText: null,
      brandData: null,
      brandSignal: null,
      canvas: null,
      radiusScale: 1,
      densityScale: 1,
      fontScale: 100,
    },
    ui: initialUi(),
  pricing: initialPricing(),
    // «منتجاتي» (الكونسبت §9): نسخ حية من البذرة — اللقطات القديمة تنقصها
    // فيملؤها hydrate من الأساس (بلا لغة ترحيل — إضافة شريحة فقط).
    products: PRODUCTS.map((p) => ({ ...p, components: p.components.map((c) => ({ ...c })) })),
    tasks: initialTasks(),
    // ح41 (ملحق 1.1 §3) — سجلّ الأهلية: التثبيت اليوم عند أول تشغيل،
    // واللقطات المحفوظة تحفظها عبرها (hydrate يملأ الناقص من الأساس).
    installDay: todayISO(),
    askOpenDays: [],
    lastInviteDay: null,
    // MICRO-R6 §3: لحظة آخر دعوة ويوم آخر بطاقة — اللقطات القديمة تنقصهما
    // فيملؤهما hydrate من الأساس (إضافة شريحة، بلا لغة ترحيل).
    lastInviteAt: null,
    tipDay: null,
    askLabelUsed: false,
    // القرار 86 (MICRO-ASK-VOICE-1.0): حالة صوت المضيف — الإذن لم يُطلب
    // بعد، والتلميح لم يظهر، والاختصار لم يُستعمل. اللقطات القديمة تنقص
    // الشريحة فيملؤها hydrate من الأساس بلا ترحيل (نمط products نفسه).
    askVoice: { asked: false, hintDone: false, shortcut: false },
  };
}
