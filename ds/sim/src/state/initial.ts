/**
 * The initial state — §5.2 verbatim, assembled by the data module, plus the
 * neutral shell defaults (role screen, tab order ب, everything off).
 */
import { DEBTS, DELIVERIES, DRIVERS, LISTINGS, MOVEMENTS, NOTIFICATIONS, ORDERS, REEF, DRIVERS_QUEUE, REPORTS_QUEUE, REVIEW_QUEUE } from '../data';
import type { SimState, TasksState, UiState } from './types';
import { todayISO } from './clock';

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
  return { screen: 'today', navKind: 'tab', prevScreen: null, selectedDate: null, ordersView: savedView, openListing: null, sheet: null,
    accountPanel: false, landPending: null, land: null, lastDetrack: null, heldNew: [], askPending: null, askResult: null, askUnread: false,
    askPrefill: null, inviteArmed: false,
    settingsEdits: { nameOverrides: {}, projectLogo: null, personPhoto: null, personName: null } };
}

export function initialTasks(): TasksState {
  return { current: null, statuses: Array(17).fill(null), startedAt: null, taps: 0, errors: 0 };
}

export function initialState(): SimState {
  return {
    version: 1,
    role: null,
    project: 'yasmine',
    buyer: false,
    amountsHidden: false,
    movements: MOVEMENTS.map((m) => ({ ...m })),
    debts: DEBTS.map((d) => ({ ...d })),
    // جولة المستخدم ا-12: طلبا حلويات بيت الريف (2041 مؤكد، 2042 مسودة) عاشا
    // في ثابت REEF.orders ولا يقرأهما أحد — شاشة الطلبات بعد التبديل كانت
    // فارغة رغم وجود البيانات. الطلبات كلها تعيش في الحالة، وprojectView
    // هو الذي يفصل المشروعين (الآن: المالك يرى طلبا الريف بعد التبديل،
    // و«طلب جديد» في الريف يرقّم 2043).
    orders: [...ORDERS, ...REEF.orders].map((o) => ({ ...o })),
    deliveries: DELIVERIES.map((d) => ({ ...d, quotes: d.quotes.map((q) => ({ ...q })) })),
    drivers: DRIVERS.map((d) => ({ ...d, areas: [...d.areas], attachments: [...d.attachments] })),
    listings: LISTINGS.map((l) => ({
      ...l,
      tiers: l.tiers?.map((t) => ({ ...t })),
      reports: l.reports ? [...l.reports] : undefined,
    })),
    reviewQueue: REVIEW_QUEUE.map((r) => ({ ...r })),
    reportsQueue: REPORTS_QUEUE.map((r) => ({ ...r })),
    driversQueue: DRIVERS_QUEUE.map((r) => ({ ...r })),
    notifications: NOTIFICATIONS.map((n) => ({ ...n })),
    tabOrder: 'b',
    // وضع التقييم (ملحق الحركة 1.1 — أمر المالك، البند 9): حركات الهوية في
    // كل فتح — الافتراضي مفعّل، والقواعد الحقيقية بإطفائه.
    toggles: { offline: false, slow: false, saveError: false, driverMode: false, font200: false, devBar: false, evaluation: true },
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
    tasks: initialTasks(),
    // ح41 (ملحق 1.1 §3) — سجلّ الأهلية: التثبيت اليوم عند أول تشغيل،
    // واللقطات المحفوظة تحفظها عبرها (hydrate يملأ الناقص من الأساس).
    installDay: todayISO(),
    askOpenDays: [],
    lastInviteDay: null,
    askLabelUsed: false,
  };
}
