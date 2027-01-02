/**
 * OrdersScreen — «الطلبات» (§2.2.5) — MICRO-ORDERS-CALENDAR-1.0 (القرار
 * 81أ، 22/12/2026 — يحل محل تركيب K3.3 القديم وMAIN-SCREENS §4 القديم:
 * تقويم الأيام بالمربعات البيضاء tile والطيّ من تمرير الصفحة وحده).
 * 
 * البنية (أ1) — تمرير الصفحة نفسه (ب3-1: لا منطقة تمرير داخلية):
 * الشريط العلوي (لاصق في هذه الشاشة وحدها — أ1: «ثابت»)، ثم صف الشهر
 * والأزرار (لاصق تحت الشريط)، ثم التقويم tile (لاصق تحت الصف، محتفظ
 * بارتفاعه الكامل في الصفحة دائماً — ب3-2: القص بclip-path والصفوف
 * والمقبض بtransform وحدهما، فطول الصفحة رقم واحد لا يتغير — ح6)، ثم
 * عنوان اليوم (لاصق تحت الطيّ: أسماء + صف واحد + مقبض — ب3-3)، ثم قائمة
 * اليوم، ولها ارتفاع أدنى حتى ينطوي يوم بلا طلبات (ب3-5).
 *
 * - **ج1 — مصدر واحد:** selectedDate في المخزن هو وحده الحقيقة. الشهر
 *   المعروض مشتق منه (لا حالة شهر مستقلة)، واليوم من ساعة المحاكاة
 *   المثبتة (SIM_TODAY — يوم عمّان R-4 من ساعة التطبيق لا من Date داخل
 *   المكوّن — م9). والمطوي مشتق من التمرير — لا يُخزَّن أبداً.
 * - **الطيّ من تمرير الصفحة وحده** (ب1/ب2): محرك useMonthFold للمكتبة
 *   يقرأ التمرير ويكتب القص والإزاحات مرة في الإطار، والاكتمال بعد
 *   90ms بآخر اتجاه (ب4)، والسحب الأفقي بقفل المحور (ب5 — لليمين
 *   التالي، القرار 6 المعتمد). القذفة القديمة (useCollapseSwipe) وطيّ
 *   useStripGestures حُذفا حذفاً كاملاً — لا تعطيل.
 * - **ج3 — الانتقالات:** كلها من الجدول؛ النقض للـD الجديدة في وضع
 *   الأسبوع يحدث في الإطار نفسه (useLayoutEffect على selectedDate)،
 *   والوضع «أسبوع» يُحدَّد قبل تغيير اليوم لا بعده.
 * - **ج2 — أي طلب في أي يوم:** كل طلب متتبَّع له تاريخ (المحاكاة
 *   تستعمل التاريخ المخطط لكل الحالات كما في المرجع)، والنقطة من
 *   الاستعلام نفسه، وترتيب القائمة بالوقت ثم بلا وقت ثم برقم الطلب،
 *   و«N متأخرة» عدد كل المتأخرة لا متأخرة اليوم وحده.
 * - **أ5 — عنوان اليوم:** 48 دائماً، واليوم بالنقطة والكلمة
 *   بالتراكوتا (وحدة إشارة واحدة — علامة l6-today للفحص 34) والعدد
 *   caption ثانوي في الحالتين، و«N متأخرة» في نهايته تفتح القائمة
 *   على المتأخرة، ويوم آخر «الثلاثاء 29/12» وزر نصي «ارجع لليوم».
 * - **أ6 — الصفوف:** Surface على هامش 16 بفواصل شعرية، السطر الأول
 *   الاسم وفي نهايته الوقت (بلا وقت: «بلا وقت» — أمر الجولة 4
 *   البند 3)، والثاني المحتوى
 *   ورقم الطلب وفي نهايته الحالة — لـ«متأخر» و«بانتظار الدفع» و«ملغى»
 *   وحدها — عبر عمود النهاية الحر الجديد في OrderRow.
 * - **ج5 — القارئ واللوحة:** أسهم الشبكة والتركيز والمقبض من المكتبة،
 *   وتغيير اليوم يُعلن مرة واحدة (aria-live على العنوان)، والسهمان
 *   يسمّيان «الأسبوع السابق/التالي» في وضع الأسبوع (weekArrows).
 * - **ح38/مانج P-78 — حذف من المتتبّع:** السحب «إخفاء من المتتبّع»
 *   ثم التأكيد بنص المرجع (d.hide_tracker) وزر «حذف من المتتبّع»
 *   وToast بتراجع.
 * - **م8:** الرجوع من شاشة أخرى أو من ورقة طلب يعيد المكان واليوم
 *   نفسيهما (ت9 للموضع، وselectedDate في المخزن، والمحرك يعيد رسم
 *   الطيّ عند إعادة التركيب في الالتزام نفسه).
 * - **تبديل العرض فوري بلا طبقات تلاشي:** رسم الطيّ حتمي على جذر
 *   الشبكة (قص وإزاحة يكتبهما المحرك) — إعادة تركيب التقويم في طبقة
 *   خروج تالية للتلاشي كانت سترسم الشهر مفتوحاً على تمرير واقف عند طرف
 *   الطيّ (قفزة مرئية)، فالتبديل وجهة تبدأ من الأعلى كما هو.
 */
import {
  AgendaList,
  Button,
  ConfirmSheet,
  OrdersCalendar,
  formatDuration,
  Toast,
  usePresence,
  WeekStrip,
} from '@micro/ds';
import type { OrderRowProps } from '@micro/ds';
import type { AgendaDay, Tone } from '@micro/ds';
import { useEffect, useRef, useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { projectView } from '../parts';
import { SearchNextHost } from '../search/SearchNext';
import { SimEdgeBack } from '../../motion/edgeBack';
import { useToastExit } from '../../motion/toastMotion';
import { scrollToTopOf } from '../../motion/scrollRestore';
import { focusNextInList } from '../../motion/focusNext';
import { staggerRootAttrs, useStaggerOnce } from '../../motion/stagger';
import { SIM_TODAY, orderStatusOf } from '../../data';
import { dateDisplay, time12, weekdayAr } from '../../format';
import { arabicCount } from '../../lib/arabicCount';
import { ORDERS_NOUN } from '../../texts';
import type { Order, OrderStatus } from '../../data/types';
import { orderSearchText } from '../barSearch';
import { nextDayIso } from '../../delivery/parts';
import { FIRST, StageEmptyCard, firstFacts } from './firstProject';

/** أ1 — الحد الأقصى للشبكة (كسق المالية؛ بيانات المحاكاة حتى 12/2027). */
const MAX_DMY = '31/12/2027';

/** أ6/د3 — الحالات الثلاث التي تحمل شارة في نهاية السطر الثاني وحدها. */
const STATUS: Record<OrderStatus, { tone: Tone; label: string } | null> = {
  scheduled: null,
  overdue: { tone: 'problem', label: 'متأخر' },
  deliveredUnpaid: { tone: 'waiting', label: 'بانتظار الدفع' },
  completed: null,
  cancelled: { tone: 'neutral', label: 'ملغى' },
};

/** ISO 'YYYY-MM-DD' → 'D/M/YYYY' (MonthGrid/PeriodSwitcher's date words). */
function isoToDmy(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`; // DD/MM/YYYY بأرقام غربية متساوية العرض (ف-ح4)
}

/** القرار 83 (PRODUCT-FIRST-NAMING): عنوان الطلب المعروض — ما
 *  يبيعه المشروع. ما كتبه المالك نصاً (content — عنوان الطلب بعقد
 *  OrderPage ج1-8)، وإلا بنوده بالاشتقاق نفسه الذي يكتبه النموذج
 *  عند الحفظ (linesTitle في SaleOrderForm — بند 183): بند وحيد
 *  بنصه («2 كغ منسف»)، ومع أكثر من بند «الأول وN غيره» — حتى لا
 *  يظهر صف فارغ (تفسير المنسق المرجعي في PRODUCT-FIRST-NAMING).
 *  الاسم ليس عنواناً أبداً (هو سطر ثانٍ). */
function orderTitle(o: Pick<Order, 'content' | 'lines'>): string {
  const note = o.content.trim();
  if (note) return note;
  const lines = (o.lines ?? []).filter((l) => l.product.trim());
  if (!lines.length) return 'طلب';
  const first = lines[0]!;
  const base = `${first.qty} ${first.unit} ${first.product}`.trim();
  return lines.length === 1 ? base : `${base} و${lines.length - 1} غيره`;
}

/** البندان 215 و216: فصل الكمية من نهاية عنوان الطلب —
 *  «شمعة معطرة — قارورة كونكريت × 150» يعرض الاسم (يُقص
 *  بـ«…» وحده) و«× 150» في labelEnd (تبقى ظاهرة أبدًا).
 *  لا كمية في النهاية → لا فصل (الصف كما كان). */
function orderTitleEnd(o: Pick<Order, 'content' | 'lines'>): string | undefined {
  const title = orderTitle(o);
  const m = title.match(/\s×\s(\d+)$/u);
  if (!m) return undefined;
  return `× ${m[1]}`;
}

/** عنوان الطلب بلا الكمية المفصولة (إن انفصلت). */
function orderTitleBase(o: Pick<Order, 'content' | 'lines'>): string {
  const title = orderTitle(o);
  const end = orderTitleEnd(o);
  return end ? title.slice(0, title.length - end.length).trimEnd() : title;
}

/** ISO ± أيام (أسبوع ج3 بخطوة ±7) — UTC فلا تعتمد ساعة الجهاز (م9). */
function isoPlusDays(iso: string, days: number): string {
  const [y, m, d] = iso.split('-').map(Number);
  const t = Date.UTC(y, m - 1, d) + days * 86400000;
  const dt = new Date(t);
  return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, '0')}-${String(dt.getUTCDate()).padStart(2, '0')}`;
}

/** MICRO-R8 (R01): أيام الأسبوع (من الأحد) الذي فيه اليوم المختار —
 *  بلا عدّات: قبل أول طلب لا نقاط على الأيام. */
function weekStripDays(iso: string): { date: string }[] {
  const dow = new Date(`${iso}T00:00:00Z`).getUTCDay();
  const start = isoPlusDays(iso, -dow);
  return Array.from({ length: 7 }, (_, i) => ({ date: isoPlusDays(start, i) }));
}

/** الشريط الثابت فوق التقويم في شاشة المحاكاة. */
const barOf = (root: HTMLElement) =>
  root.closest('.sim-screen')?.querySelector<HTMLElement>('.mds-context-bar') ?? null;

export function OrdersScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  // M8 — ح13: تتابع أقسام الشاشة أول زيارة في الجلسة.
  const stagger = useStaggerOnce('orders');
  // ح38: تأكيد «حذف من المتتبّع» من سحب الصف الحقيقي.
  const [detrackId, setDetrackId] = useState<string | null>(null);
  // ح27 «تراجع»: Toast الحذف (5000 كما في 23.12).
  const [detrackToast, setDetrackToast] = useState<string | null>(null);
  const toastExit = useToastExit(detrackToast !== null ? 5000 : Infinity);

  /* ── ج1: المصدر الواحد ─────────────────────────────────────────
   * selectedDate في المخزن (البداية: اليوم). الشهر المعروض مشتق منه،
   * والمطوي مشتق من التمرير. حُذفت حالة الشهر المستقلة (monthStartIso)
   * وحالة الطيّ (monthCollapsed) ومفتاح micro-sim:orders-collapse معاً. */
  const selected = state.ui.selectedDate ?? SIM_TODAY;
  const view = state.ui.ordersView;
  const orders = projectView(state).orders;
  /* MICRO-R8: متى يظهر التقويم — من البيانات (البند 3: R01 وN03). */
  const facts = firstFacts(state);

  /* ج3 — حفظ طلب جديد من «+»: selectedDate يتبع تاريخ الطلب المحفوظ
   * (النموذج يفتح بتاريخ المختار، وقد يغيّره المستخدم فيه). الطلب
   * الجديد يُكشف بمقارنة المعرفات — لا مصدر آخر يضيف طلبات والشاشة
   * مركّبة. التمرير يبقى على وضعه. */
  const orderIdsRef = useRef<Set<string>>(new Set(orders.map((o) => o.id)));
  useEffect(() => {
    const prev = orderIdsRef.current;
    const added = orders.find((o) => !prev.has(o.id));
    orderIdsRef.current = new Set(orders.map((o) => o.id));
    if (added?.dueDate && added.dueDate !== selected) {
      dispatch({ type: 'ui/selectDate', date: added.dueDate });
    }
  }, [orders, selected, dispatch]);

  /* ── ج2: الظهور — أي طلب في أي يوم ─────────────────────────────
   * المحاكاة تستعمل التاريخ المخطط لكل الحالات (المرجع ج2: «في
   * التطبيق تُطبَّق القاعدة أعلاه» — المسلَّم على تاريخه الفعلي عند
   * النقل). المتتبَّع وحده (order/detrack يخرج الطلب من القائمة
   * نفسها)، وبلا تاريخ لا يظهر في التقويم. النقطة من الاستعلام نفسه
   * الذي يبني القائمة (نقطة الانتباه = متأخر). */
  const monthItems: Record<string, { count: number; attention: boolean }> = {};
  for (const o of orders) {
    if (!o.dueDate) continue;
    const key = isoToDmy(o.dueDate);
    const cur = monthItems[key] ?? { count: 0, attention: false };
    cur.count += 1;
    cur.attention = cur.attention || orderStatusOf(o) === 'overdue';
    monthItems[key] = cur;
  }
  /** ج2 — ترتيب القائمة: الوقت تصاعدياً، ثم ما لا وقت له، ثم رقم الطلب. */
  const selectedOrders = orders
    .filter((o) => o.dueDate === selected)
    .sort((a, b) => {
      if (a.time && b.time) return a.time.localeCompare(b.time);
      if (a.time) return -1;
      if (b.time) return 1;
      return a.id.localeCompare(b.id, undefined, { numeric: true });
    });
  const selectedCountText = arabicCount(selectedOrders.length, ORDERS_NOUN);
  /** ج2 — «N متأخرة» عدد كل الطلبات المتأخرة، لا متأخرة اليوم المختار. */
  const lateCount = orders.filter((o) => orderStatusOf(o) === 'overdue').length;

  // M8 — ح14/ح15: حضور صفوف اليوم (الخارج يلفح ثم يسقط، والتراجع
  // يعيد التركيز إلى مكانه).
  const [focusNextId, setFocusNextId] = useState<{ id: string; index: number } | null>(null);
  const { held: heldSelected, presenceOf: selectedPresence, onPresenceEnd: selectedPresenceEnd } = usePresence(selectedOrders, {
    onLeaveEnd: (id, index) => setFocusNextId({ id, index }),
  });
  const selectedRowsRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!focusNextId) return undefined;
    const t = window.setTimeout(() => {
      focusNextInList(selectedRowsRef.current, focusNextId.id, 'data-flip-key', focusNextId.index);
      setFocusNextId(null);
    }, 0);
    return () => window.clearTimeout(t);
  }, [focusNextId]);

  // §4.3/S3 — القائمة: أجندة من اليوم فصاعداً والمتأخرة مثبّتة، والبحث
  // المعتمد يفلترهما. اعتماد البحث في عرض التقويم ينقل إلى القائمة.
  const searchQuery = state.ui.search.trim();
  useEffect(() => {
    if (searchQuery && state.ui.ordersView === 'calendar') {
      dispatch({ type: 'ui/ordersView', view: 'list' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);
  // §4.3 — التطبيق يحفظ آخر عرض اختاره المستخدم (قرار 4.3).
  useEffect(() => {
    try {
      window.localStorage.setItem('micro-sim:orders-view', view);
    } catch {
      // بيئة بلا تخزين: لا حفظ.
    }
  }, [view]);

  /* §4.3 + نموذج 6-orders (O02 — عناوين مجموعات القائمة): «متأخرة"
   * أولها، ثم «اليوم» بلونه ونقطته وعدده الكلامي، فـ«غداً»، فأيام
   * باسمها وتاريخها بلا سنة («الأحد 29/11»). لا تاريخ مع «اليوم»
   * ولا «غداً» — والعدد كلمات عربية (arabicCount) لا رقماً خاماً.
   * مفتاح التمرير الأولي (date) الـISO نفسه — فالاستعادة تجد المجموعة
   * ولو كانت تسميتها «اليوم».
   */
  const dayDmy = (iso: string) => dateDisplay(iso)?.split('/').slice(0, 2).join('/') ?? '';
  /* صف الطلب الواحد (أمر المالك، جولة المكوّنات البند 2): OrderRow في
   * التقويم والقائمة بالخصائص نفسها. الاسم أهم من المدة: عنوان بسطرين
   * إن لزم (labelLines)، والوقت وحده في عمود النهاية والمدة كلمة تحتـه
   * (extraStatus) فلا يأخذ الوقتُ مكان الاسم. والسطر الثاني أجزاء
   * بفاصلة «،» (لا «·»). */
  const orderRow = (o: Order, endValue?: string): OrderRowProps => {
    const s = STATUS[orderStatusOf(o)];
    return {
      label: orderTitleBase(o),
      labelLines: 2,
      density: 'tight',
      caption: [orderTitleEnd(o), o.customer, `طلب ${o.id}`].filter((p): p is string => Boolean(p)),
      value: endValue ?? (o.time ? (time12(o.time) ?? 'بلا وقت') : 'بلا وقت'),
      ...(o.durationMinutes && !endValue ? { extraStatus: { label: formatDuration(o.durationMinutes), tone: 'neutral' as const } } : {}),
      ...(s ? { status: { label: s.label, tone: s.tone } } : {}),
      swipeAction: { label: 'إخفاء من المتتبّع', onPress: () => setDetrackId(o.id) },
      onPress: () => dispatch({ type: 'ui/openSheet', id: `object:${o.id}` }),
    };
  };
  const agendaDays: readonly AgendaDay[] = (() => {
    const byDay = new Map<string, Order[]>();
    for (const o of orders) {
      if (!o.dueDate || o.dueDate < SIM_TODAY) continue;
      if (searchQuery && !orderSearchText(o).includes(searchQuery)) continue;
      const list = byDay.get(o.dueDate) ?? [];
      list.push(o);
      byDay.set(o.dueDate, list);
    }
    return [...byDay.entries()]
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([date, dayOrders]) => ({
        ...(date === SIM_TODAY ? { today: true } : {}),
        label:
          date === SIM_TODAY
            ? 'اليوم'
            : date === nextDayIso(SIM_TODAY)
              ? 'غداً'
              : `${weekdayAr(date)} ${dayDmy(date)}`,
        count: arabicCount(dayOrders.length, ORDERS_NOUN),
        date,
        rows: dayOrders
          .sort((a, b) => (a.time ?? 'zz:zz').localeCompare(b.time ?? 'zz:zz'))
          .map((o) => {
            /* القرار 83 (المنتج أولاً): السطر الأول عنوان الطلب، والثاني
               الكمية ثم اسم العميل ثم رقم الطلب — OrderRow كما في
               التقويم (الصف الواحد). `time` مفتاح React وحده هنا. */
            return {
              label: orderTitleBase(o),
              time: o.time ?? '',
              detail: orderRow(o),
            };
          }),
      }));
  })();
  const overdueRows = orders
    .filter((o) => orderStatusOf(o) === 'overdue')
    .filter((o) => !searchQuery || orderSearchText(o).includes(searchQuery))
    .sort((a, b) => (a.dueDate ?? '').localeCompare(b.dueDate ?? ''));
  /* O02 — مجموعة «متأخرة» أول المجموعات لا قسماً فوقها: عنوانها
   * كعناوين الأيام وعددها الكلامي، وصفها كصفوف الأيام لكن نهايتها
   * تاريخ المتأخر («20/11») وتحته شارة «متأخر» — لا التاريخ في السطر
   * الثاني كما كان. */
  const overdueDay: AgendaDay | null = overdueRows.length
    ? {
        label: 'متأخرة',
        count: arabicCount(overdueRows.length, ORDERS_NOUN),
        date: 'متأخرة',
        rows: overdueRows.map((o) => ({
          label: orderTitleBase(o),
          time: dayDmy(o.dueDate ?? ''),
          /* نهاية الصف تاريخ المتأخر («20/11») وتحته «متأخر» — كما كان. */
          detail: {
            ...orderRow(o, dayDmy(o.dueDate ?? '')),
            status: { label: 'متأخر', tone: 'problem' as const },
          },
        })),
      }
    : null;

  /* MICRO-R8 (R01–R03 وN03): قبل أول طلب لا تقويم — شريط الأسبوع وبطاقة
     «كل طلب يظهر في يومه» وزرها يفتح نموذج الطلب (تقويم الطلبات بعد
     أول طلب كما هو)؛ والمالك بلا مشروع يرى بطاقة «هنا طلبات مشروعك»
     وزرها يفتح شاشة اسم المشروع. */
  if (facts.stage === 'none' || facts.stage === 'empty') {
    const none = facts.stage === 'none';
    return (
      <SimEdgeBack>
        <SearchNextHost screen="orders" data-ordcal-view={view}>
          <div className="sim-screen__body mds-ordcal">
            {none ? null : (
              <WeekStrip
                items={weekStripDays(selected)}
                value={selected}
                today={SIM_TODAY}
                weekStart={0}
                onChange={(date) => dispatch({ type: 'ui/selectDate', date })}
              />
            )}
            <StageEmptyCard
              art="orders"
              heading={none ? FIRST.noProject.orders.heading : FIRST.empty.orders.heading}
              label={none ? FIRST.noProject.orders.label : FIRST.empty.orders.label}
              action={none ? FIRST.noProject.create : FIRST.empty.orders.action}
              onPress={() =>
                dispatch(
                  none
                    ? { type: 'ui/navigate', screen: 'quickProject', kind: 'forward' }
                    : { type: 'ui/openSheet', id: `newOrder:${selected}` },
                )
              }
            />
          </div>
        </SearchNextHost>
      </SimEdgeBack>
    );
  }

  return (
    <SimEdgeBack>
    {/* الجزء 2 (البحث الجديد — أمر المالك 27/12): المضيف يرسم الشكل
        القائم نفسه خلف SEARCH_NEXT_READY=false، وPageSearch عند فتحه —
        الشريط الرئيسي انتقل إلى المضيف (سطر الربط هذا وحده). */}
    <SearchNextHost screen="orders" data-ordcal-view={view}>
      {/* نسخة واحدة في المكتبة (أمر المالك 02/01/2027): الشكل والطيّ
          والقياس في OrdersCalendar، وهنا البيانات والوجهات وحدها. */}
      <OrdersCalendar
        className="sim-screen__body"
        data-sim-orders-view={view}
        {...staggerRootAttrs(stagger)}
        view={view}
        value={selected}
        today={SIM_TODAY}
        max={MAX_DMY}
        items={monthItems}
        countText={selectedCountText}
        lateCount={lateCount}
        rows={heldSelected.map((o) => ({ id: o.id, row: orderRow(o) }))}
        rowsRef={selectedRowsRef}
        rowProps={(id) => ({
          ...{ 'data-sim-presence': selectedPresence(id), 'data-flip-key': id },
          onAnimationEnd: (e) => {
            if (selectedPresence(id) === 'leaving' && e.target === e.currentTarget) selectedPresenceEnd(id);
          },
        })}
        contextBar={barOf}
        onChange={(date) => dispatch({ type: 'ui/selectDate', date })}
        onAdd={() => dispatch({ type: 'ui/openSheet', id: `newOrder:${selected}` })}
        onProducts={() => dispatch({ type: 'ui/navigate', screen: 'products', kind: 'forward' })}
        onViewChange={(next) => {
          /* أ4 — التبديل وجهة جديدة تبدأ من الأعلى (عيب جولة 4). */
          scrollToTopOf('orders');
          dispatch({ type: 'ui/ordersView', view: next });
        }}
        onLatePress={() => {
          /* أ5 — «N متأخرة» يفتح القائمة على المتأخرة أولها. */
          scrollToTopOf('orders');
          dispatch({ type: 'ui/ordersView', view: 'list' });
        }}
      >
        <AgendaList
          tight
          mark={false}
          items={overdueDay ? [overdueDay, ...agendaDays] : agendaDays}
          initialDate={SIM_TODAY}
          headerFormat="numeric"
        />
      </OrdersCalendar>
      {/* ح38/مانج P-78 — التأكيد بنص المرجع d.hide_tracker وزره
          a.hide_tracker («حذف من المتتبّع»). */}
      {detrackId ? (
        <ConfirmSheet
          label="حذف من المتتبّع؟"
          caption="سيُخفى الطلب من المتتبّع، وتبقى حركاته المالية كما هي."
          value="حذف من المتتبّع"
          onPress={() => {
            dispatch({ type: 'order/detrack', id: detrackId });
            setDetrackId(null);
            setDetrackToast(detrackId);
          }}
          onDismiss={() => setDetrackId(null)}
        />
      ) : null}
      {detrackToast !== null && toastExit.visible ? (
        <Toast
          label="حُذف من المتتبّع"
          onDismiss={toastExit.dismiss}
          trailing={
            /* 1ج (الجزء 3، بند 1): زر التراجع من المكتبة (text/sm) —
             * مقعد التوست يملك on-dark فالشكل كما هو. */
            <Button
              variant="text"
              size="sm"
              onPress={() => {
                dispatch({ type: 'order/retrack', id: detrackToast });
                setDetrackToast(null);
              }}
            >
              تراجع
            </Button>
          }
          className={toastExit.closing ? 'mds-toast--closing' : undefined}
        />
      ) : null}
    </SearchNextHost>
    </SimEdgeBack>
  );
}
