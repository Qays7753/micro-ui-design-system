/**
 * barSearch.ts — S3 (K1.3، وL8، والقراران 27 و40): بحث مربع الشريط في
 * المحاكاة.
 *
 * المعمارية (K1.2: المكتبة لا تحفظ شيئاً — المضيف يملك كل شيء):
 * - **البحث المعتمد** في المخزن (`ui.search`): الشاشة تقرؤه وتفلتر
 *   قوائمها به، والشريط يعرض سطر «بحث: {النص}» حتى المسح أو مغادرة
 *   الشاشة (المسح في ui/navigate وui/back وrole/change).
 * - **عمليات البحث الأخيرة** على الجهاز (التخزين مسموح في المحاكاة
 *   وحدها — 23.18): لكل شاشة حتى 5 (quality.recent-searches-max)، يُحفظ
 *   منها ما بُحث به فعلاً (بمفتاح البحث أو بفتح نتيجة)، ولكل صف ×
 *   (onRecentRemove)، ومعها «امسح الكل» (قرار المالك 62).
 * - **سجلّ البحث** (BAR_SEARCH): خريطة (الدور، الشاشة) → عناصرها
 *   القابلة للبحث بنصوصها (21.1: ما يبحث فيه المربع لكل دور) — منها
 *   تُركّب نتائج اللوحة الحية (حتى 5 ثم «عرض الكل ({N})»، والجزء
 *   المطابق بوزن 600)، ومنها تُفلتر الشاشة نفسها بالمساعدات المشتركة
 *   نفسها فلا يفترق المطابقة بين اللوحة والشاشة.
 * - **الصفحة التي لا بحث فيها: لا بحث في شريطها** (K1.3) — الخريطة
 *   هي الحكم. والزائر استثناء القرار 40: بحثه SearchField في المحتوى
 *   تحت GuestShell (يبقى في MarketBody)، لا مربع له أصلاً.
 */
import { useMemo, useState, type ReactNode } from 'react';
import { Button, ObjectRow, formatMoney, getMoneyTexts, t } from '@micro/ds';
import { useSim, useSimDispatch } from '../state/store';
import type { SimAction, SimState } from '../state/types';
import type { Screen } from '../state/types';
import { bookingNumber, bookingStateLabel, moneyD } from '../data/bookings';
import { HOME_CATEGORY_ORDER, MARKET_CATEGORIES, marketCategoryById } from '../data/marketCategories';
import type { ReviewItem } from '../data/types';
import { PROJECTS, REEF, FUNDS } from '../data/workspace';
import { EXPENSE_CATEGORIES, QUICK_DRAWER } from '../texts';
import { cardPriceLine } from './market/marketParts';
import { codNetOf, liveDriver, projectNameOf } from '../delivery/parts';
import { SIM_DRIVER_ID } from '../delivery/reducer';

/* ── عمليات البحث الأخيرة على الجهاز (23.18 — المحاكاة وحدها) ─────────── */

const RECENTS_KEY = 'sim.recentSearches.v1';
/** quality.recent-searches-max (K1.3). */
const RECENTS_MAX = 5;

type RecentsMap = Record<string, string[]>;

function readRecentsMap(): RecentsMap {
  try {
    const raw = localStorage.getItem(RECENTS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as RecentsMap;
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

function writeRecentsMap(map: RecentsMap): void {
  try {
    localStorage.setItem(RECENTS_KEY, JSON.stringify(map));
  } catch {
    // بيئة بلا تخزين: القائمة تعيش في الذاكرة لهذه الجلسة فقط.
  }
}

/** مفتاح الشاشة في سجلّ الجهاز — الشاشة وحدها (البحث داخلها). الزائر
 * وحده يُضاف إليه دوره (أمر المالك 28/12، الجزء 3: «الزائر لا يرى
 * نتائج المالك»): «بحثت عنه» سجلّ مستخدم لا شاشة فحسب — كلمات المالك
 * في سوقه لا تظهر لمن يتصفح بلا حساب، والعكس. */
function recentsKey(screen: Screen, guest = false): string {
  return guest ? `guest:${screen}` : screen;
}

export function loadRecentSearches(screen: Screen, guest = false): string[] {
  return readRecentsMap()[recentsKey(screen, guest)] ?? [];
}

/** يُحفظ ما بُحث به فعلاً (K1.3): مقدَّماً، بلا تكرار، حتى الحد. */
export function pushRecentSearch(screen: Screen, text: string, guest = false): string[] {
  const q = text.trim();
  if (!q) return loadRecentSearches(screen, guest);
  const map = readRecentsMap();
  const next = [q, ...(map[recentsKey(screen, guest)] ?? []).filter((t) => t !== q)].slice(0, RECENTS_MAX);
  map[recentsKey(screen, guest)] = next;
  writeRecentsMap(map);
  return next;
}

export function removeRecentSearch(screen: Screen, text: string, guest = false): string[] {
  const map = readRecentsMap();
  const next = (map[recentsKey(screen, guest)] ?? []).filter((t) => t !== text);
  map[recentsKey(screen, guest)] = next;
  writeRecentsMap(map);
  return next;
}

/** «امسح الكل» (قرار المالك 62). */
export function clearRecentSearches(screen: Screen, guest = false): string[] {
  const map = readRecentsMap();
  delete map[recentsKey(screen, guest)];
  writeRecentsMap(map);
  return [];
}

/* ── المساعدات المشتركة: نص البحث لكل نوع (اللوحة والشاشة سواء) ───────── */

export function textIncludes(haystack: string, query: string): boolean {
  const q = query.trim();
  return !q || haystack.includes(q);
}

/** الحركات: الطرف والملاحظة والرقم (سلوك البحث القائم نفسه). */
export function movementSearchText(m: { id: string; party: string | null; note: string }): string {
  return `${m.party ?? ''} ${m.note} ${m.id}`;
}

/** الحجز: رقمه وسائقه ووجهته (21.1: كل حقول A-01 عند الإدارة). */
export function bookingSearchText(b: { id: string; driverId: string; from: { governorate: string; area: string }; to?: { governorate: string; area: string } | null }, state: SimState): string {
  const driver = liveDriver(state.bookingDrivers, b.driverId);
  return `${bookingNumber(b.id)} ${driver?.name ?? ''} ${b.from.governorate} ${b.from.area} ${b.to ? `${b.to.governorate} ${b.to.area}` : ''}`;
}

/** الطلب في شاشة الطلبات: العميل والمحتوى والرقم. */
export function orderSearchText(o: { id: string; customer: string; content: string }): string {
  return `${o.customer} ${o.content} ${o.id}`;
}

/** خريطة مفاتيح الموردين إلى أسمائهم (بيانات السوق). */
const MARKET_SUPPLIER_BY_ID: Record<string, string> = {
  aseel: 'مخبز الأصيل للجملة',
  khatib: 'مؤسسة الخطيب للتغليف',
  ramadan: 'مستودر رمضان للمواد الغذائية',
  matareq: 'الشركة الحديثة لمعدات المطاعم',
  zayn: 'ورشة زين للخياطة',
  bina: 'مؤسسة البناء للمواد الإنشائية',
  masbh: 'مصباح للصيانة العامة',
  waraq: 'مطبعة الورق الحديثة',
};

/** إعلان المورد (21.1 عمود المورد): العنوان أو رقم الإعلان. */
export function listingSearchText(l: { id: string; title: string }): string {
  return `${l.title} ${l.id}`;
}

/** حجز السائق (21.1 عمود السائق): رقم الحجز، أو المشروع، أو المستلم. */
export function driverBookingSearchText(b: { id: string; project: string; to?: { contact?: { label: string; name: string } } | null }): string {
  const recipient = b.to?.contact?.label === 'recipient' ? b.to.contact.name : '';
  const project = PROJECTS.find((p) => p.id === b.project)?.name ?? b.project;
  return `${bookingNumber(b.id)} ${project} ${recipient}`;
}

/** سائق الدليل (21.1 عمود المراجع — السائقون): الاسم أو الهاتف أو اللوحة أو الرقم. */
export function driverDirectorySearchText(d: { id: string; name: string; phone: string; plate: string }): string {
  return `${d.name} ${d.phone} ${d.plate} ${d.id.replace(/^D-/, '')} ${d.id}`;
}

/* عرض المشروع الحالي (نسخة محلية بلا استيراد دائري مع parts — نفس منطق
 * projectView هناك). */
function projectViewOf(state: SimState): { movements: readonly SimState['movements'][number][]; orders: SimState['orders']; debts: SimState['debts'] } {
  if (state.project === 'reef') {
    /* «ابدأ من جديد» (أمر الجولة 4 البند 3): حركات الريف عرض ثابت —
       مشروع مُسح يُعرض فارغاً (نفس منطق projectView في parts). */
    const wiped = (state.wipedProjects ?? []).includes('reef');
    return {
      movements: wiped ? [] : REEF.movements,
      orders: state.orders.filter((o) => o.project === 'reef'),
      debts: [],
    };
  }
  return {
    movements: state.movements,
    orders: state.orders.filter((o) => o.project === 'yasmine'),
    debts: state.debts,
  };
}

function ordersOf(state: SimState): SimState['orders'] {
  return projectViewOf(state).orders;
}

/* ── سجلّ البحث: (الدور، الشاشة) → العناصر (21.1) ─────────────────────── */

/** عنصر قابل للبحث: نصه ونتيجته وفتحه. */
export interface BarSearchItem {
  key: string;
  /** الحصادة: كل الحقول التي يغطيها البحث. */
  text: string;
  /** مجموعة النتيجة في شاشة البحث (§0 «النتائج مقسومة إلى») — صريحة
   *  لا مشتقة من السطر الثاني (جولة عيوب البحث: السطر صار معلومة). */
  group?: string;
  /** سطر النتيجة (P1). */
  label: string;
  /** سطر صغير تحت التسمية. */
  caption?: string;
  /** فتح النتيجة يفتح الكائن نفسه (ويُحفظ البحث — K1.3 «بفتح نتيجة»).
   *  مصفوفة حين يحتاج الفتح أكثر من فعل (فتح الكائن ثم الانتقال إلى
   *  شاشته — تفاصيل الحجز لدى السائق مثلاً). */
  open: SimAction | SimAction[];
}


/* ── جولة عيوب البحث 27/12 (أمر المنسق): عناوين النتائج — القرار 83
 *  ونموذج 12-search: نوع الحركة/الغرض أولاً، والسطر الثاني اسم ومبلغ
 *  وموعد مفيدة لا تكرار عنوان المجموعة. المساعدان هنا لا من parts
 *  (parts يستورد من هذا الملف — استيراده هنا دائر). */
const NBSP = '\u00A0';

/** المبلغ بوحدته «45.000 د» — شكل dinarText نفسه (مسافة غير منكسرة). */
function moneyDisplay(fils: number): string {
  return `${moneyD(fils)}${NBSP}د`;
}

/** كلمة الموعد: «اليوم»/«غداً» أو اليوم من الأسبوع مع ق/ش (النموذج B12). */
function dayWord(iso: string | null | undefined, base = '2026-11-27'): string {
  if (!iso) return '';
  if (iso === base) return 'اليوم';
  const [y, m, d] = iso.split('-');
  const day = new Date(Number(y), Number(m) - 1, Number(d));
  const tomorrow = new Date(Number(base.split('-')[0]), Number(base.split('-')[1]) - 1, Number(base.split('-')[2]));
  tomorrow.setDate(tomorrow.getDate() + 1);
  if (iso === `${tomorrow.getFullYear()}-${String(tomorrow.getMonth() + 1).padStart(2, '0')}-${String(tomorrow.getDate()).padStart(2, '0')}`) return 'غداً';
  try {
    const weekday = day.toLocaleDateString('ar', { weekday: 'long' });
    return `${weekday} ${Number(d)}/${Number(m)}`;
  } catch {
    return `${Number(d)}/${Number(m)}`;
  }
}

/** كلمة العملية للنتيجة: الزر القائم، والمصروف بتصنيفه (النموذج B13). */
const OP_REST: Record<string, string> = {
  opening: 'رصيد افتتاحي',
  deliver: 'تسليم طلب',
  priorReceivable: t('f.prior_receivable'),
  priorPayable: t('f.prior_payable'),
  writeoff: 'شطب',
};

function opWordOf(m: SimState['movements'][number]): string {
  if (m.op === 'expense') {
    return EXPENSE_CATEGORIES.find((c) => c.value === m.category)?.label ?? 'مصروف';
  }
  return QUICK_DRAWER.find((q) => q.value === m.op)?.label ?? OP_REST[m.op] ?? 'حركة';
}

function financeItems(state: SimState): BarSearchItem[] {
  // المالية (§0): الحركات والصناديق ولك وعليك — كل الحركات المحفوظة
  // لا المسودات وحدها («خالد» يجد حركاته أيضاً)، والسطر الثاني اسم
  // ومبلغ وموعد (النموذج B13: «سلمى الحوراني · 35.250 د · اليوم»).
  // أمر الجولة 3 (البند 1): كل نتيجة تفتح الشيء نفسه — الحركة ورقتها
  // والصندوق ورقته والدين ورقته (فعل صفها في شاشتها بعينه)، لا الشاشة
  // العامة.
  const view = projectViewOf(state);
  const movements = view.movements
    .filter((m) => m.saved)
    .map((m) => ({
      key: `movement:${m.id}`,
      text: `${movementSearchText(m)} ${opWordOf(m)}`,
      label: opWordOf(m),
      caption: [m.party, moneyDisplay(m.amount), dayWord(m.date)].filter(Boolean).join(' · '),
      group: 'حركات',
      open: { type: 'ui/openSheet', id: `object:${m.id}` } as SimAction,
    }));
  const drafts = view.movements
    .filter((m) => !m.saved)
    .map((m) => ({
      key: `draft:${m.id}`,
      text: `${movementSearchText(m)} ${opWordOf(m)}`,
      label: opWordOf(m),
      caption: `مسودة${dayWord(m.date) ? ` · ${dayWord(m.date)}` : ''}`,
      group: 'حركات',
      open: { type: 'ui/openSheet', id: `object:${m.id}` } as SimAction,
    }));
  const openDebts = view.debts.filter((d) => !d.settled);
  return [
    ...movements,
    ...drafts,
    ...FUNDS.map((f) => ({
      key: `fund:${f.id}`,
      text: f.name,
      label: f.name,
      caption: 'صندوق',
      group: 'صناديق',
      open: { type: 'ui/openSheet', id: `object:${f.id}` } as SimAction,
    })),
    ...openDebts.map((d) => ({
      key: `debt:${d.party}`,
      text: d.party,
      label: d.party,
      caption: `${d.side === 'forYou' ? 'لك' : 'عليك'} ${moneyDisplay(d.remaining)}`,
      group: t('s.balances'),
      open: { type: 'ui/openSheet', id: `object:${d.id}` } as SimAction,
    })),
  ];
}

function marketItems(state: SimState): BarSearchItem[] {
  // السوق كله (21.1): العنوان والمورد — المنشور وحده. S-سوق: المصدر
  // صار إعلانات السوق الحية (state.market.listings — البند 111: سجّل
  // عناصر سوقك إن تغيرت مصادرها)، والفتح شاشة التفاصيل M-09.
  // أمر المالك 28/12 (الجزء 2 — «البحث في السوق يجد الإعلانات بأسمائها
  // وأقسامها»): نص المطابقة يسع القسم أيضاً (اسمه واسمه القصير وفرعه)
  // — فكلمة القسم تجد إعلاناته. السطر المعروض لا يتغير (label العنوان
  // وحده) — القسم يوسّع حصاد المطابقة لا الرسم.
  return state.market.listings
    .filter((l) => l.status === 'published')
    .map((l) => {
      const supplier = MARKET_SUPPLIER_BY_ID[l.supplierId] ?? '';
      const cat = marketCategoryById(l.category);
      /* النموذج B05: «من 0.450 د · عمّان» — سطر السعر نفسه الذي ترسمه
       * بطاقة السوق (cardPriceLine: أدنى درجة، و«عند التواصل») والمدينة. */
      const price = cardPriceLine(l);
      const caption = [
        price.byRequest || price.amount == null
          ? 'السعر عند التواصل'
          : `${price.prefix ?? ''} ${formatMoney(String(price.amount), { texts: getMoneyTexts() }).display}`.trim(),
        l.city,
      ]
        .filter(Boolean)
        .join(' · ');
      return {
        key: `listing:${l.id}`,
        text: [l.title, l.sub, cat?.name, cat?.short, supplier].filter(Boolean).join(' '),
        group: 'إعلانات',
        label: l.title,
        caption,
        open: { type: 'market/openListing', id: l.id } as SimAction,
      };
    });
}

function movementsItems(state: SimState): BarSearchItem[] {
  // الحركات: الطرف والملاحظة والرقم — والنتيجة تفتح ورقة الحركة نفسها
  // (فعل صفها في شاشة الحركات — أمر الجولة 3 البند 1).
  return state.movements
    .filter((m) => m.saved)
    .map((m) => ({
      key: `movement:${m.id}`,
      text: movementSearchText(m),
      label: m.party ?? m.note,
      caption: m.note,
      open: { type: 'ui/openSheet', id: `object:${m.id}` } as SimAction,
    }));
}

function balancesItems(state: SimState): BarSearchItem[] {
  // لك وعليك (O-15): مجموعات السائقين — اسم السائق وأرقام حجوزاته
  // (نفس تجزئة BalancesScreen: حجوزات الدفع عند الاستلام قيد التحصيل).
  const mine = state.bookings.filter((b) => b.project === state.project);
  const withCod = mine.filter((b) => b.cod && codNetOf(b) !== null);
  const byDriver = new Map<string, typeof withCod>();
  for (const b of withCod) {
    const list = byDriver.get(b.driverId) ?? [];
    list.push(b);
    byDriver.set(b.driverId, list);
  }
  return [...byDriver.entries()].map(([driverId, list]) => {
    const driver = liveDriver(state.bookingDrivers, driverId);
    const nums = list.map((b) => bookingNumber(b.id)).join('، ');
    return {
      key: `balance:${driverId}`,
      text: `${driver?.name ?? ''} ${nums}`,
      label: driver?.name ?? driverId,
      caption: nums,
      open: { type: 'ui/navigate', screen: 'balances' } as SimAction,
    };
  });
}

function ordersItems(state: SimState): BarSearchItem[] {
  // الطلبات (طريقتا العرض تريان القائمة نفسها) — القرار 83 والنموذج B12:
  // المنتج أولاً، والسطر الثاني الاسم ورقم الطلب والموعد. والنتيجة تفتح
  // صفحة الطلب نفسه (فعل صفه في شاشة الطلبات — أمر الجولة 3 البند 1).
  return ordersOf(state).map((o) => ({
    key: `order:${o.id}`,
    text: orderSearchText(o),
    group: 'طلبات',
    label: o.content,
    caption: [o.customer, `طلب ${o.id}`, dayWord(o.dueDate)]
      .filter((x) => x !== '' && x !== undefined && x !== null)
      .join(' · ') || undefined,
    open: { type: 'ui/openSheet', id: `object:${o.id}` } as SimAction,
  }));
}

function deliveryItems(state: SimState): BarSearchItem[] {
  // حجوزاتي (O-09) — القرار 83 (عيب المنسق: «أرقام فقط»): اسم الغرض
  // أولاً ثم المكان، والسطر الثاني السائق ورقم الحجز وحاله (النموذج
  // B21: «فستان سهرة، إلى الزرقاء / عمر الزعبي · حجز 20931 · ينتظر
  // موافقتك»). والنتيجة تفتح صفحة الحجز نفسه (فعل صفه في شاشة التوصيل
  // — أمر الجولة 3 البند 1).
  return state.bookings
    .filter((b) => b.project === state.project)
    .map((b) => {
      const text = bookingSearchText(b, state);
      const item = b.load?.description ?? b.load?.category ?? 'توصيل';
      const label = b.to?.area ? `${item}، إلى ${b.to.area}` : item;
      return {
        key: `booking:${b.id}`,
        text: `${text} ${item}`,
        group: 'توصيلات',
        label,
        caption: [
          liveDriver(state.bookingDrivers, b.driverId)?.name,
          `حجز ${bookingNumber(b.id)}`,
          bookingStateLabel(b.state, 'owner').text,
        ]
          .filter(Boolean)
          .join(' · '),
        open: [
          { type: 'delivery/openBooking', id: b.id },
          { type: 'ui/navigate', screen: 'bookingDetail', kind: 'forward' as const },
        ] as SimAction[],
      };
    });
}

/* ── السائق (21.1): الطلبات وعملي وسجلّي — رقم الحجز أو المشروع أو
   المستلم. «ملفي» بلا بحث. ── */

/** الطلب الجديد بانتظار رد السائق (س1) أو بانتظار موافقتهم على السعر (س2). */
function driverOrdersItems(state: SimState): BarSearchItem[] {
  const openBooking = (id: string): SimAction[] => [
    { type: 'delivery/openBooking', id },
    { type: 'ui/navigate', screen: 'driverBooking', kind: 'forward' as const },
  ];
  return state.bookings
    .filter((b) => b.driverId === SIM_DRIVER_ID && ['awaitingDriver', 'awaitingPriceApproval'].includes(b.state))
    .map((b) => ({
      key: `dbooking:${b.id}`,
      text: driverBookingSearchText(b),
      label: bookingNumber(b.id),
      caption: b.state === 'awaitingDriver' ? 'طلب جديد' : 'بانتظار موافقتهم على السعر',
      open: openBooking(b.id),
    }));
}

/** عملي (D-08): الحجوزات المؤكدة والقائمة — حالات العمل. */
function driverWorkItems(state: SimState): BarSearchItem[] {
  const openBooking = (id: string): SimAction[] => [
    { type: 'delivery/openBooking', id },
    { type: 'ui/navigate', screen: 'driverBooking', kind: 'forward' as const },
  ];
  return state.bookings
    .filter((b) => b.driverId === SIM_DRIVER_ID && ['confirmed', 'withDriver', 'failed', 'awaitingPriceApproval', 'withAdmin'].includes(b.state))
    .map((b) => ({
      key: `dbooking:${b.id}`,
      text: driverBookingSearchText(b),
      label: bookingNumber(b.id),
      caption: projectNameOf(b),
      open: openBooking(b.id),
    }));
}

/** سجلّي (D-11): الأجزاء الثلاثة — التوصيلات المنتهية، والمقيَّمة،
 *  والمبالغ القائمة (اتحادها — الشاشة نفسها تعرضها بأجزائها). */
function driverLogItems(state: SimState): BarSearchItem[] {
  const mine = state.bookings.filter((b) => b.driverId === SIM_DRIVER_ID);
  const finished = mine.filter((b) => ['done', 'notDone', 'cancelled', 'declined', 'expired'].includes(b.state));
  const rated = mine.filter((b) => b.events.rating);
  const codPending = mine.filter((b) => (codNetOf(b) ?? 0) > 0);
  const seen = new Set<string>();
  const out: BarSearchItem[] = [];
  const push = (b: (typeof mine)[number], caption: string) => {
    if (seen.has(b.id)) return;
    seen.add(b.id);
    out.push({
      key: `dlog:${b.id}`,
      text: driverBookingSearchText(b),
      label: bookingNumber(b.id),
      caption,
      open: [
        { type: 'delivery/openBooking', id: b.id },
        { type: 'ui/navigate', screen: 'driverBooking', kind: 'forward' as const },
      ],
    });
  };
  for (const b of finished) push(b, 'توصيلاتي');
  for (const b of rated) push(b, 'تقييماتي');
  for (const b of codPending) push(b, 'مبالغ لديك');
  return out;
}

/** خريطة البحث الأساسية (بدون مشروعي الآن — عناصره في parts لأن
 *  مصادرها هناك): (الدور، الشاشة) → العناصر. الشاشة الغائبة لا بحث في
 *  شريطها (K1.3). ملاحظة السوق: للمالك وحده (عمود المورد في 21.1 لا
 *  يذكر السوق)، والزائر استثناء القرار 40 أصلاً. */
/** §5 (MICRO-POLISH-R2-1.0): مربع البحث في إعلاناتي يظهر عند أكثر من
 * 30 إعلاناً فقط — «12 إعلاناً لا تحتاج فلتراً تحتاج ترتيباً»؛ المجموعات
 * تكفي حتى 30. الحد في الرمز المصدري للرسم والمسبر. */
export const MY_LISTINGS_SEARCH_MIN = 31;

function myListingsItems(state: SimState): BarSearchItem[] | null {
  // إعلاناتي (21.1 عمود المورد): العنوان أو رقم الإعلان — إعلاناته
  // وحده. S-سوق: مصدرها إعلانات السوق الحية للمورد (aseel).
  // §5: المربع فقط فوق حد الثلاثين — وإلا لا بحث في الشريط.
  const mine = state.market.listings.filter((l) => l.supplierId === 'aseel');
  if (mine.length < MY_LISTINGS_SEARCH_MIN) return null;
  return mine.map((l) => ({
    key: `mylisting:${l.id}`,
    text: listingSearchText(l),
    label: l.title,
    caption: l.id,
    open: { type: 'market/openListing', id: l.id } as SimAction,
  }));
}

/* ── المراجع والإدارة (21.1): المراجعة والبلاغات والسائقون والتوصيل ── */

/** سطر عنصر الطابور كما يعرضه (اللوحة والشاشة سواء). */
export function reviewItemRow(state: SimState, r: ReviewItem): { label: string; caption: string; text: string } {
  if (r.kind === 'driver') {
    const driver = state.drivers.find((d) => d.id === r.ref);
    const name = driver?.name ?? r.ref;
    return { label: name, caption: 'سائق جديد', text: `${name} سائق جديد` };
  }
  const listing = state.listings.find((l) => l.id === r.ref);
  const kind = r.kind === 'listingEdit' ? 'تعديل إعلان' : 'إعلان جديد';
  const title = listing?.title ?? r.ref;
  const supplier = listing?.supplier ?? '';
  return { label: title, caption: `${kind} · ${supplier}`, text: `${title} ${kind} ${supplier}` };
}

/** المراجعة (21.1 عمود المراجع): الطابور — عنوان الإعلان أو نوعه أو
 *  مورده، واسم السائق المتقدم. ترتيبها ترتيب الطابور نفسه (1:1) فتفلتر
 *  الشاشة بها بالدليل نفسه. */
export function reviewQueueItems(state: SimState): BarSearchItem[] {
  return state.reviewQueue.map((r) => {
    const row = reviewItemRow(state, r);
    return {
      key: `review:${r.ref}:${r.since}`,
      text: row.text,
      label: row.label,
      caption: row.caption,
      open: { type: 'ui/openSheet', id: `decision:${r.ref}` } as SimAction,
    };
  });
}

/** البلاغات (21.1 عمود المراجع): الإعلانات المبلَّغ عنها — عنوانها. */
export function reportsItems(state: SimState): BarSearchItem[] {
  return state.reportsQueue.map((r) => {
    const listing = state.listings.find((l) => l.id === r.ref);
    const mostCommon = listing?.reports?.[0] ?? '';
    return {
      key: `report:${r.ref}`,
      text: `${listing?.title ?? r.ref} ${mostCommon}`,
      label: listing?.title ?? r.ref,
      caption: `السبب الأكثر تكرارًا: ${mostCommon}`,
      open: { type: 'ui/openSheet', id: `reports:${r.ref}` } as SimAction,
    };
  });
}

/** السائقون (A-05/21.1): الاسم أو الهاتف أو اللوحة أو الرقم — الدليل كله. */
function driversDirectoryItems(state: SimState): BarSearchItem[] {
  return [...state.bookingDrivers]
    .sort((a, b) => Number(b.id.replace('D-', '')) - Number(a.id.replace('D-', '')))
    .map((d) => ({
      key: `driver:${d.id}`,
      text: driverDirectorySearchText(d),
      label: d.name,
      caption: `السائق ${d.id.replace(/^D-/, '')} · ${d.vehicle.kind} · ${d.home.governorate}`,
      open: [
        { type: 'admin/openDriver', id: d.id },
        { type: 'ui/navigate', screen: 'adminDriverRecord', kind: 'forward' as const },
      ] as SimAction[],
    }));
}

/** التوصيل (A-01/21.1): كل حقول البحث — الحجز برقمه ومساره، والسائق
 *  باسمه ورقمه وهاتفه ولوحته، والمشروع باسمه (يفتح A-15). */
export function deliveryAdminItems(state: SimState): BarSearchItem[] {
  const out: BarSearchItem[] = [];
  for (const b of state.bookings) {
    const route = `${b.from.governorate} ${b.from.area} ${b.to ? `${b.to.governorate} ${b.to.area}` : 'يوم كامل'}`;
    const project = PROJECTS.find((p) => p.id === b.project)?.name ?? b.project;
    out.push({
      key: `abooking:${b.id}`,
      text: `${bookingNumber(b.id)} ${b.id} ${project} ${route}`,
      label: `الحجز ${bookingNumber(b.id)}`,
      caption: `${project} · ${route}`,
      open: b.state === 'withAdmin'
        ? ([{ type: 'admin/openBooking', id: b.id }, { type: 'ui/navigate', screen: 'adminBooking', kind: 'forward' as const }] as SimAction[])
        : ([{ type: 'delivery/openBooking', id: b.id }, { type: 'ui/navigate', screen: 'bookingDetail', kind: 'forward' as const }] as SimAction[]),
    });
  }
  for (const d of state.bookingDrivers) {
    out.push({
      key: `adriver:${d.id}`,
      text: driverDirectorySearchText(d),
      label: `${d.name} · السائق ${d.id.replace(/^D-/, '')}`,
      caption: `${d.vehicle.kind} · ${d.home.governorate}`,
      open: [
        { type: 'admin/openDriver', id: d.id },
        { type: 'ui/navigate', screen: 'adminDriverRecord', kind: 'forward' as const },
      ],
    });
  }
  for (const p of PROJECTS) {
    out.push({
      key: `aproject:${p.id}`,
      text: p.name,
      label: p.name,
      caption: 'مشروع',
      open: [
        { type: 'admin/openProject', id: p.id },
        { type: 'ui/navigate', screen: 'adminProject', kind: 'forward' as const },
      ],
    });
  }
  return out;
}

/** الجزء 1 (خيال الصفحة السابقة): الشاشة تُمرَّر بارامتراً (بمفتاح
 *  التثبيت من طبقة الخروج في parts) لا تُقرأ من المخزن — فلا يتبدّل
 *  سجلّ بحث الصفحة المغادَرة إلى سجلّ الجديدة أثناء خروجها. */
export function baseBarSearchItems(state: SimState, todayItems: BarSearchItem[], screen: string): BarSearchItem[] | null {
  if (state.role === 'owner') {
    switch (screen) {
      case 'today':
        return todayItems;
      case 'finance':
        return financeItems(state);
      case 'orders':
        return ordersItems(state);
      case 'delivery':
        return deliveryItems(state);
      case 'market':
        return marketItems(state);
      case 'movements':
        return movementsItems(state);
      case 'balances':
        return balancesItems(state);
      default:
        return null;
    }
  }
  if (state.role === 'supplier') {
    return screen === 'myListings' ? myListingsItems(state) : null;
  }
  if (state.role === 'driver') {
    // 21.1 عمود السائق: «الطلبات» و«عملي» و«سجلّي» — «ملفي» بلا بحث.
    switch (screen) {
      case 'driverOrders':
        return driverOrdersItems(state);
      case 'myJobs':
        return driverWorkItems(state);
      case 'driverLog':
        return driverLogItems(state);
      default:
        return null;
    }
  }
  if (state.role === 'reviewer') {
    // 21.1 عمود المراجع: «المراجعة» و«البلاغات» و«السائقون» و«التوصيل».
    switch (screen) {
      case 'review':
        return reviewQueueItems(state);
      case 'reports':
        return reportsItems(state);
      case 'drivers':
        return driversDirectoryItems(state);
      case 'deliveryAdmin':
        return deliveryAdminItems(state);
      default:
        return null;
    }
  }
  /* أمر المالك 28/12 (الجزء 2 — السوق داخل البحث للزائر): سوق الزائر
   * إعلاناته المنشورة نفسها (عامة) — يجدها بحثه بأسمائها وأقسامها كما
   * المالك، ولا شيء من صفحات المالك (مالية وطلبات وتوصيل) في نتائجه:
   * البحث داخل صفحته وحدها (§0). */
  if (state.role === 'guest') {
    return screen === 'market' ? marketItems(state) : null;
  }
  return null;
}

/* ── الخطاف: كل ما يمرره المضيف لمربع ContextBar (K1.2) ──────────────── */

/** الجزء المطابق بوزن 600 (K1.3). */
function MatchedLabel({ label, query }: { label: string; query: string }): ReactNode {
  const q = query.trim();
  const i = q ? label.indexOf(q) : -1;
  if (i < 0) return label;
  return (
    <>
      {label.slice(0, i)}
      <span className="sim-barsearch-hit">{q}</span>
      {label.slice(i + q.length)}
    </>
  );
}

export interface BarSearchProps {
  search: { onOpen: () => void; onQueryChange: (query: string) => void; onSubmit: (query: string) => void; onCancel: () => void; resume: { query: string; token: number } | null };
  query: string;
  results: ReactNode;
  recent: string[];
  onRecentPress: (text: string) => void;
  onRecentRemove: (text: string) => void;
  searchState: 'idle' | 'loading' | 'empty' | 'error';
  applied: string | undefined;
  onClearApplied: () => void;
}

/** الخطاف المشترك: يقرأ الشاشة الحالية ويربط البحث كله.
 *  `getItems` من parts (سجلّ البحث الكامل — عناصر «مشروعي الآن» مصادرها
 *  هناك فلا استيراد دائري). الجزء 1: `screenOverride` يمرَّر من
 *  ContextBarShell بمفتاح التثبيت — طبقة الخروج تعيد رسم الصفحة
 *  المغادَرة فيظل بحث شريطها سجلّها هي لا سجلّ الشاشة الجديدة. */
export function useBarSearch(
  getItems: (state: SimState, screen: string) => BarSearchItem[] | null,
  screenOverride?: string,
): BarSearchProps | null {
  const state = useSim();
  const dispatch = useSimDispatch();
  const screen = (screenOverride ?? state.ui.screen) as Screen;
  const items = useMemo(() => getItems(state, screen), [state, getItems, screen]);
  const [draft, setDraft] = useState('');
  const [recents, setRecents] = useState<string[]>(() => loadRecentSearches(screen));

  // مغادرة الشاشة: قائمة جديدة (لكل شاشة سجلّها) ومسح المسودة — بالنمط
  // الرسمي «إعداد الحالة أثناء الرسم عند تغيّر المدخل» (react.dev:
  // You Might Not Need an Effect) لا بأثر داخل useEffect: مقارنة الشاشة
  // السابقة ثم الضبط في الرسم نفسه — بلا أثر جانبي غير مسموح وبلا
  // إعادة رسم متسلسلة (React يتخلص من الرسم الحالي ويعيد فوراً).
  const [prevScreen, setPrevScreen] = useState(screen);
  if (prevScreen !== screen) {
    setPrevScreen(screen);
    setDraft('');
    setRecents(loadRecentSearches(screen));
  }

  // الجزء 1أ (تدقيق R2): المطابقة بخطاف مذكّر — كانت تُحسب في كل رسم
  // (matches.filter حي)، فكل رسم للمضيف (المخزن المشترك يرسم
  // ContextBarShell مع كل تغيير حالة في الشاشة) يعيد الترشيح كاملاً.
  // الخطاف هنا قبل أي return كي يبقى ترتيب الخطافات ثابتًا بين
  // الشاشات (ببحثها وبلا بحثها) — React تشترط ذلك.
  const q = useMemo(() => draft.trim(), [draft]);
  const matches = useMemo(
    () => (items && q ? items.filter((it) => it.text.includes(q)) : []),
    [q, items],
  );

  /* أمر الجولة 3 (البند 1 — §6): جلسة رجوع البحث. فتح نتيجة يذكرها
   * (ui/searchSession)، فرجوع الهاتف من شاشة النتيجة (الحجز صفحته)
   * يفتح المخزن البحث (backSearch في ui/back) والشريط يستأنف حقه من
   * كلمة الجلسة — بلا تركيز فلا لوحة مفاتيح، وبنتائجها كما كانت.
   * الطلب يُعاد عدّه لكل جلسة جديدة (كائن جديد) فيميّز الشريط طلباً
   * ثانياً ولو كانت الكلمة نفسها. */
  const session = state.ui.searchReturn;
  const [resumeToken, setResumeToken] = useState(0);
  const [seenSession, setSeenSession] = useState<typeof session>(null);
  if (session !== null && seenSession !== session) {
    setSeenSession(session);
    setResumeToken((n) => n + 1);
  }
  const resume =
    state.ui.searchOpen && session !== null && session.screen === screen && session.query
      ? { query: session.query, token: resumeToken }
      : null;

  if (items === null) return null;

  const commit = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    dispatch({ type: 'ui/searchApply', query: clean });
    setRecents(pushRecentSearch(screen, clean));
  };

  /* 79ج (MICRO-POLISH-R2 §7 «مركّز وفارغ» و«لا نتائج»): في السوق
     وحده، «الأقسام» شريط اختصارات أفقي من روابط الأقسام (القسم 3
     نمط «رابط اختصار»: رقاقة surface بحد surface-edge، بلا سهم —
     تفتح نتائج القسم المفلترة، ولا تحمل حالة). بلا عمليات أخيرة
     يبدأ الشريط أول الشاشة (لا يظهر عنوان «الأقسام» في الحقل
     الفارغ — الرقائق نفسها هي القسم). */
  const categoriesStrip: ReactNode =
    screen === 'market' ? (
      <div className="sim-barsearch-cats" aria-label="الأقسام">
        {[...HOME_CATEGORY_ORDER, ...MARKET_CATEGORIES.filter((c) => !HOME_CATEGORY_ORDER.includes(c.id)).map((c) => c.id)]
          .slice(0, 12)
          .map((id: string) => {
            const cat = marketCategoryById(id);
            if (!cat) return null;
            return (
              <button
                key={id}
                type="button"
                className="sim-barsearch-cat"
                onClick={() => {
                  dispatch({ type: 'ui/searchClear' });
                  dispatch({ type: 'ui/navigate', screen: 'marketAllCats', kind: 'forward' });
                }}
              >
                {cat.short}
              </button>
            );
          })}
      </div>
    ) : null;

  const results: ReactNode = q ? (
    matches.length ? (
      <div className="sim-barsearch-results">
        <div className="sim-rows">
          {matches.slice(0, 5).map((it) => (
            <ObjectRow
              key={it.key}
              label={<MatchedLabel label={it.label} query={q} />}
              caption={it.caption}
              leading={false}
              onPress={() => {
                // فتح نتيجة = بحث فعلي (K1.3: يُحفظ) ثم فتح الكائن
                // (المركّب: فتح الكائن ثم الانتقال إلى شاشته). §6: الجلسة
                // تُذكر قبل الفتح — ورقة تفتح فوق البحث المفتوح فيبقى
                // تحتها بكلمته، وشاشة (الحجز) يستعيدها رجوعها.
                setRecents(pushRecentSearch(screen, q));
                dispatch({ type: 'ui/searchSession', screen, query: q });
                if (Array.isArray(it.open)) {
                  for (const a of it.open) dispatch(a);
                } else {
                  dispatch(it.open);
                }
              }}
            />
          ))}
        </div>
        {matches.length > 5 ? (
          <Button variant="text" size="sm" onPress={() => commit(q)}>
            عرض الكل ({matches.length})
          </Button>
        ) : null}
      </div>
) : (
      /* §7 «لا نتائج»: يبقى شريط «الأقسام» تحت النص الفارغ حتى لا
         تكون الشاشة نهاية طريق (السوق وحده). */
      categoriesStrip
    )
  ) : recents.length ? (
    <>
      {/* «امسح الكل» (قرار المالك 62) — تحت قائمة العمليات الأخيرة */}
      <Button variant="text" size="sm" onPress={() => setRecents(clearRecentSearches(screen))}>
        امسح الكل
      </Button>
      {categoriesStrip}
    </>
  ) : (
    /* §7 «بلا عمليات أخيرة»: تبدأ الشاشة بـ«الأقسام» — الشريط
       وحده (بلا عنوان إضافي؛ ف18: لا سطر إرشادي). */
    categoriesStrip
  );

  return {
    search: {
      onOpen: () => {
        setDraft(state.ui.search);
        // قرار 21 (سوق v1 — الجزء 5): البحث الموسّع صفحة فوق الشاشة
        // (K1.3) فشريط التبويبات يخفي ما دام مفتوحاً.
        dispatch({ type: 'ui/searchOpen' });
      },
      onQueryChange: (next) => setDraft(next),
      onSubmit: commit,
      onCancel: () => {
        setDraft('');
        // طيّ المربع (إلغاء/Escape): الشريط يعود.
        dispatch({ type: 'ui/searchClose' });
      },
      /* §6: طلب الاستئناف بعد رجوع النظام إلى شاشة البحث (الحقل يفتح
       * بكلمة الجلسة بلا تركيز). */
      resume,
    },
    query: state.ui.search,
    results,
    recent: recents,
    onRecentPress: (text) => {
      dispatch({ type: 'ui/searchApply', query: text });
      setRecents(pushRecentSearch(screen, text));
    },
    onRecentRemove: (text) => setRecents(removeRecentSearch(screen, text)),
    searchState: q && matches.length === 0 ? 'empty' : 'idle',
    applied: state.ui.search || undefined,
    onClearApplied: () => dispatch({ type: 'ui/searchClear' }),
  };
}
