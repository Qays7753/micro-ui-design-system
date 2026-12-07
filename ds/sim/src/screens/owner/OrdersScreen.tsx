/**
 * OrdersScreen — «الطلبات» (§2.2.5) — بند 1 (ملاحظات المالك 0.3.14):
 * «القائمة» و«التقويم» **طريقتا عرض لنفس الشاشة** لا شاشتان: العنوان
 * والمبدّل وشريط التبويبات ثابتة، والمحتوى تحت المبدّل يتبدل بتلاشٍ فقط
 * (ح10 بلا انزياح — بلا انزلاق ولا إزاحة)، ولا زر رجوع في التقويم، ورجوع
 * أندرويد يعود من التقويم إلى القائمة (ت6 — جسر التاريخ في historyBridge).
 *
 * تركيب المكوّنات الحقيقية (المرحلة 3) — جولة الدمج والصفوف (06/12/2026):
 * - «يحتاجك»: صفوف OrderRow داخل سطح واحد (ر-09/ف-م5: المسافة بين
 *   الطلبين 24 ثابتة مقابل 4 داخل الطلب — قرار المالك 3د) — الشارات
 *   تبقى (حالات تنتظر المستخدم تختلف عن المتوقع و-2).
 * - «الجارية»: OrderRow الحقيقي داخل Surface focus (أ14/ق1 — سطح
 *   التركيز الواحد على قسم now العلوي) — والسحب ح38 سحب المكتبة نفسه
 *   (swipeAction) بلاطه المحاكاة المُسجّل (#27 للوكيل الثاني — لوح
 *   السحب يرسم فوق النص المغلق دائمًا بقياس معزول بلا CSS محاكاة).
 * - «السجل»: صفوف OrderRow داخل سطح واحد بلا شارات الحالة (الحالة
 *   في السجل متوقعة و-2 — و3ج: صفوف داخل سطح واحد بفواصل الإيقاع).
 * - التقويم: PeriodSwitcher وWeekStrip وDayTimeline وAgendaList الحقيقية
 *   فوق عدّاد الأسبوع الحي.
 */
import {
  AgendaList,
  Button,
  ConfirmSheet,
  DayTimeline,
  Disclosure,
  FilterChips,
  HeroSurface,
  NavOrdersIcon,
  OrderIcon,
  OrderRow,
  PeriodSwitcher,
  QuickActions,
  Surface,
  Toast,
  Section,
  SegmentedControl,
  ToneWaitingIcon,
  WeekStrip,
} from '@micro/ds';
import type { AgendaDay, ChipOption, SegmentOption, Tone } from '@micro/ds';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { ContextBarShell, projectView } from '../parts';
import { SCREEN_NAMES } from '../../texts';
import { useMotionPrefs } from '../../motion/motionPrefs';
import { MOTION } from '../../motion/tokens';
import { SimEdgeBack } from '../../motion/edgeBack';
import { useFlipRows } from '../../motion/flipRows';
import { usePresence } from '../../motion/usePresence';
import { focusNextInList } from '../../motion/focusNext';
import { staggerRootAttrs, useStaggerOnce } from '../../motion/stagger';
import { useToastExit } from '../../motion/toastMotion';
import { SIM_TODAY, WEEK_START, orderStatusOf } from '../../data';
import { dateDisplay, time12 } from '../../format';
import type { Order, OrderStatus } from '../../data/types';

/** The order-status badge words — مانج's five (§4.1) حرفيًا؛ د3: التمييز
 *  بالنغمة والأيقونة والمكان والعمر. */
const STATUS: Record<OrderStatus, { tone: Tone; label: string }> = {
  scheduled: { tone: 'info', label: 'مجدول' },
  overdue: { tone: 'problem', label: 'متأخر' },
  deliveredUnpaid: { tone: 'waiting', label: 'مُسلّم – بانتظار الدفع' },
  completed: { tone: 'done', label: 'مكتمل' },
  cancelled: { tone: 'neutral', label: 'ملغى' },
};

/** «يحتاجك» order: يحتاج مراجعة ← بانتظار التحصيل ← بيانات غير مكتملة. */
const NEEDS_ORDER = (o: Order): boolean => Boolean(o.needsReview) || orderStatusOf(o) === 'deliveredUnpaid' || (o.missing?.length ?? 0) > 0;

const LIST_FILTERS: readonly ChipOption[] = [
  { value: 'all', label: 'الكل' },
  { value: 'needsYou', label: 'يحتاجك' },
  { value: 'running', label: 'الجارية' },
  { value: 'log', label: 'السجل' },
];

const SEGMENTS: readonly SegmentOption[] = [
  { value: 'list', label: 'القائمة' },
  { value: 'calendar', label: 'التقويم' },
];

function statusOf(o: Order) {
  return STATUS[orderStatusOf(o)];
}

/** ISO 'YYYY-MM-DD' → 'D/M/YYYY' (PeriodSwitcher's date words). */
function isoToDmy(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`; // DD/MM/YYYY بأرقام غربية (ف-ح4)
}

/** 'D/M/YYYY' → ISO 'YYYY-MM-DD' (PeriodSwitcher reports DD/MM/YYYY). */
function dmyToIso(dmy: string): string {
  const [d, m, y] = dmy.split('/');
  return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
}

/** أيام الأسبوع بأسماء مانج القصيرة (أجندة 3.11: «اليوم · خميس 27/11»). */
const WEEKDAY_SHORT = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];

function weekdayOf(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  return WEEKDAY_SHORT[d.getUTCDay()]!;
}

/** سطر الموعد لبطاقة يحتاجك (OrderCard.time — الصياغة من المحاكاة). */
function appointmentLine(o: Order): string {
  const t = time12(o.time);
  if (o.dueDate === SIM_TODAY) return t ? `التسليم اليوم ${t}` : 'التسليم اليوم';
  const tomorrow = new Date(`${SIM_TODAY}T00:00:00Z`);
  tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
  if (o.dueDate === tomorrow.toISOString().slice(0, 10)) return t ? `التسليم غداً ${t}` : 'التسليم غداً';
  const d = dateDisplay(o.dueDate);
  if (d && t) return `التسليم ${d} · ${t}`;
  if (d) return `التسليم ${d}`;
  return t ? `التسليم ${t}` : '';
}

/** بند 1 — تلاشٍ بين طريقتي العرض على نفس الشاشة (ح10 بلا انزياح):
 *  الخارجة opacity 1→0 في tab.out 120 بـexit، والداخلة 0→1 في tab.in 200
 *  بـmicro، معًا وبلا translateY — والخارجة pointer-events:none (قاعدة 3.5-1).
 *  الطبقة الخارجة تثبّت نص الشاشة السابق كما في screenPresence. */
function OrdersViewFade({ activeKey, bodies }: {
  activeKey: 'list' | 'calendar';
  bodies: Record<'list' | 'calendar', ReactNode>;
}) {
  const [shown, setShown] = useState(activeKey);
  const [navCount, setNavCount] = useState(0);
  const [leavingKey, setLeavingKey] = useState<'list' | 'calendar' | null>(null);
  const labScale = useMotionPrefs().labScale;

  // تعديل حالة وقت الرسم بالنمط الموثق (screenPresence نفسه).
  if (shown !== activeKey) {
    setLeavingKey(shown);
    setShown(activeKey);
    setNavCount((c) => c + 1);
  }

  useEffect(() => {
    if (!leavingKey) return undefined;
    const ms = typeof window.AnimationEvent === 'function' ? MOTION.tab.out * labScale + 80 : 0;
    const t = window.setTimeout(() => setLeavingKey(null), ms);
    return () => window.clearTimeout(t);
  }, [leavingKey, navCount, labScale]);

  return (
    <div className="sim-view-host">
      {leavingKey ? (
        <div
          className="sim-view-layer sim-view-layer--leaving"
          data-ds-view="exit"
          data-sim-orders-view={leavingKey}
          aria-hidden="true"
        >
          {bodies[leavingKey]}
        </div>
      ) : null}
      <div
        className="sim-view-layer"
        data-ds-view={navCount === 0 ? 'idle' : 'enter'}
        data-sim-orders-view={activeKey}
      >
        {bodies[activeKey]}
      </div>
    </div>
  );
}

/** «الجارية» بمانج: كل ما لم يُسلّم ولم يُلغ (مجدول ومتأخر)، والسجل
 *  مكتمل وملغى (§4.1). */
const RUNNING: readonly OrderStatus[] = ['scheduled'];
const LOG: readonly OrderStatus[] = ['completed', 'cancelled'];

export function OrdersScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const [filter, setFilter] = useState('all');
  // M8 — ح13: تتابع الأقسام أول زيارة للشاشة في الجلسة فقط.
  const stagger = useStaggerOnce('orders');
  // M8 — ح38: تأكيد «حذف من المتتبّع» (السحب نفسه سحب OrderRow الحقيقي
  //  الآن — والمفتوح الواحد في الصفحة تنسيق المكتبة المُسجَّل للوكيل الأول).
  const [detrackId, setDetrackId] = useState<string | null>(null);
  // M8 — ح27 «تراجع»: Toast الحذف بتراجع (5000 كما في 23.12).
  const [detrackToast, setDetrackToast] = useState<string | null>(null);
  const toastExit = useToastExit(detrackToast !== null ? 5000 : Infinity);
  // M8 — ح16: موضع التمرير للحجز (ما يصل والمستخدم بعيد عن الأعلى).
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const scrollTopRef = useRef(0);

  // التقويم الحقيقي: الأسبوع الظاهر يبدأ أسبوع البيانات المثبت ويُطوَى
  //  بPeriodSwitcher (التنسيق الشبكي على المكتبة نفسها).
  const [weekStartIso, setWeekStartIso] = useState(WEEK_START);
  // «السجل» Disclosure الحقيقي: مفتوح افتراضيًا ليظهر السجل كقسم عامل.
  const [logOpen, setLogOpen] = useState(true);

  const orders = projectView(state).orders;

  // MAIN-SCREENS 2.3 (P-20): عددا البطل — طلبات اليوم، والمتأخرة منها.
  const todayCount = orders.filter((o) => o.dueDate === SIM_TODAY).length;
  const lateCount = orders.filter((o) => orderStatusOf(o) === 'overdue').length;

  const needsList = orders
    .filter(NEEDS_ORDER)
    .sort((a, b) => (a.dueDate ?? '9999').localeCompare(b.dueDate ?? '9999'))
    .slice(0, 3);
  const running = orders
    .filter((o) => RUNNING.includes(o.status))
    .sort((a, b) => (a.dueDate ?? '9999').localeCompare(b.dueDate ?? '9999'));
  const log = orders.filter((o) => LOG.includes(o.status));

  // M8 — ح14/ح15: القائمة الجارية تعيش داخل usePresence فالخارج يُلفح
  //  120 exit ثم يسقط، والداخل entering — والتراجع يعيد المكان نفسه.
  // ت20 — المراجِع: الخارج حُسم؛ بعد سقوطه من الرسم التركيز على الصف
  // التالي في القائمة نفسها (على المحركين — الحدث أو احتياط المؤقت) —
  // قائمة انتظار حالةً والتأثير يصل (وصول المرجع داخل تأثير فقط).
  const [focusNextId, setFocusNextId] = useState<{ id: string; index: number } | null>(null);
  const { held: heldRunning, presenceOf: runningPresence, onPresenceEnd: runningPresenceEnd } = usePresence(running, {
    onLeaveEnd: (id, index) => setFocusNextId({ id, index }),
  });
  const runningRowsRef = useRef<HTMLDivElement | null>(null);
  useFlipRows(runningRowsRef);
  useEffect(() => {
    if (!focusNextId) return undefined;
    const t = window.setTimeout(() => {
      focusNextInList(runningRowsRef.current, focusNextId.id, 'data-flip-key', focusNextId.index);
      setFocusNextId(null);
    }, 0);
    return () => window.clearTimeout(t);
  }, [focusNextId]);
  // M8 — ح16: الواصل الجديد والمستخدم بعيد عن الأعلى يُحجز ويُدرج عند
  // الضغط على الشريط (أو العودة للأعلى بنفسه) بـح14 (ت12) — الممنوع:
  // إدراج العنصر في القائمة والمستخدم بعيد عن أعلاها.
  const prevRunning = useRef<Set<string> | null>(null);
  useEffect(() => {
    const ids = new Set(running.map((o) => o.id));
    if (prevRunning.current === null) {
      prevRunning.current = ids;
      return;
    }
    const added = running.filter((o) => !prevRunning.current!.has(o.id));
    prevRunning.current = ids;
    if (!added.length) return;
    if (scrollTopRef.current > 8) {
      dispatch({ type: 'ui/holdNew', ids: added.map((o) => o.id) });
    }
  }, [running, dispatch]);

  const show = (group: 'needsYou' | 'running' | 'log') => filter === 'all' || filter === group;

  // M8 — ح16: صف الجديد الاصق — نصوصه «طلب جديد» لواحد و«2 طلبات جديدة»
  //  لاثنين فأكثر (نمط الملحق)، والضغط يمرّر للأعلى ثم يُدرج بـح14.
  const heldNew = state.ui.heldNew;
  const releaseNew = () => {
    const body = scrollRef.current;
    const reduced = document.documentElement.getAttribute('data-ds-motion-reduced') === 'true';
    body?.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    dispatch({ type: 'ui/releaseNew' });
  };

  // التقويم الحقيقي — أيام الأسبوع الظاهر وعدّادها الحي (§5.2.5):
  //  الخميس 1، الجمعة 2، السبت 2 في أسبوع البيانات المثبت.
  const weekCounts = (() => {
    const days: Array<{ date: string; orders: Order[] }> = [];
    const start = new Date(`${weekStartIso}T00:00:00`);
    for (let i = 0; i < 7; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      const iso = d.toISOString().slice(0, 10);
      days.push({ date: iso, orders: orders.filter((o) => o.dueDate === iso) });
    }
    return days;
  })();
  const selected = state.ui.selectedDate ?? SIM_TODAY;
  const selectedDay = weekCounts.find((d) => d.date === selected);
  const selectedDayOrders = selectedDay?.orders ?? orders.filter((o) => o.dueDate === selected);

  // DayTimeline الحقيقي: مواعيد اليوم المحدد ذات المدة — الساعة من الوقت
  //  الفعلي، والآن خط الساعة الحي. بلا مواعيد مدة: لا خط زمن اليوم.
  const nowMinutes = new Date().getHours() * 60 + new Date().getMinutes();
  const timelineItems = selectedDayOrders
    .filter((o) => o.time && o.durationMinutes)
    .map((o) => {
      const [h, m] = (o.time ?? '').split(':').map((x) => Number.parseInt(x, 10));
      return {
        hour: Number.isFinite(h) ? h : 8,
        startMinutes: Number.isFinite(m) ? m : 0,
        minutes: o.durationMinutes ?? undefined,
        label: o.customer,
        time: time12(o.time) ?? undefined,
        tone: statusOf(o).tone === 'info' ? 'info' : statusOf(o).tone,
        onPress: () => dispatch({ type: 'ui/openSheet', id: `object:${o.id}` }),
      };
    });

  // AgendaList الحقيقية: أيام الأسبوع الظاهر غير الفارغة فقط (ق1)،
  //  بعناوين مانج القديمة «اليوم · خميس 27/11» وصفوفها بوقتها وشارتها.
  const agendaDays: readonly AgendaDay[] = weekCounts
    .filter((d) => d.orders.length)
    .map((d) => ({
      label: `${d.date === SIM_TODAY ? 'اليوم · ' : ''}${weekdayOf(d.date)} ${dateDisplay(d.date)?.split('/').slice(0, 2).join('/')}`,
      rows: d.orders
        .sort((a, b) => (a.time ?? '').localeCompare(b.time ?? ''))
        .map((o) => ({
          label: o.customer,
          caption: `${o.content} · طلب ${o.id}`,
          time: time12(o.time) ?? o.dueDate?.split('-').reverse().slice(0, 2).join('/') ?? '—',
          tone: statusOf(o).tone,
          onPress: () => dispatch({ type: 'ui/openSheet', id: `object:${o.id}` }),
        })),
    }));

  return (
    <SimEdgeBack>
    <div className="sim-screen" data-sim-screen-body="orders">
      {/* MAIN-SCREENS 1.2/2.1 (ج-محاكاة 1): الشريط الرئيسي ولا PageHeader —
          المبدّل جزء من التنقل داخل التبويب فيأتي فوق البطل (2.1 بند 2). */}
      <ContextBarShell variant="main" />
      <SegmentedControl
        leading={SEGMENTS}
        value={state.ui.ordersView}
        onChange={(v) =>
          // بند 1 — نفس الشاشة: التبديل يغيّر طريقة العرض فقط (تلاشٍ بلا
          // انزلاق ولا انتقال شاشة)، ورجوع أندرويد يوازنه جسر التاريخ.
          dispatch({ type: 'ui/ordersView', view: v as 'list' | 'calendar' })
        }
        label="طريقة عرض الطلبات"
      />
      <div
        className="sim-screen__body"
        ref={scrollRef}
        onScroll={(e) => {
          scrollTopRef.current = e.currentTarget.scrollTop;
          // وصل المستخدم للأعلى بنفسه: إدراج المحجوز وإخفاء الشريط (ح16).
          if (scrollTopRef.current <= 8 && state.ui.heldNew.length) dispatch({ type: 'ui/releaseNew' });
        }}
        {...(state.ui.ordersView === 'list' ? staggerRootAttrs(stagger) : {})}
      >
      <h1 className="sim-screen__h1">{SCREEN_NAMES.orders}</h1>
      {/* MAIN-SCREENS 2.3 (P-20): بطل «طلبات اليوم» — عددها والسطر الثالث
          بToneWaiting ثم رابط «N متأخرة» (يفتح القائمة على الجارية حيث
          المتأخرة — P-12 ليس شاشة مستقلة في المحاكاة). بلا خط صغير
          (العدادات بلا خط، 2.2 بند 4). */}
      <HeroSurface
        data-section-kind="now"
        data-primary=""
        label="طلبات اليوم"
        value={String(todayCount)}
        direction={
          lateCount ? (
            /* 2.3 (P-20) حرفيًا: ToneWaiting 14 ثم «N متأخرة» رابطًا — الأيقونة
               نغمة الحقيقة الثانية بلا كلمة (الرابط بعدها هو النص). */
            <ToneWaitingIcon size={14} />
          ) : (
            <span className="sim-hero-delta">
              <ToneWaitingIcon size={14} />
              <span>لا متأخرة</span>
            </span>
          )
        }
        debt={lateCount ? `${lateCount} متأخرة` : undefined}
        onDismiss={() => {
          // P-12 في المحاكاة: القائمة على «الجارية» حيث المتأخرة معلّمة —
          // والانتقال من التقويم إلى القائمة أولًا (نفس الشاشة، بند 1).
          if (state.ui.ordersView !== 'list') dispatch({ type: 'ui/ordersView', view: 'list' });
          setFilter('running');
          scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
      {/* MAIN-SCREENS 3.4/3.5: زوج «طلب جديد» (أساسي بحد وحبر بتروليين) و
          «المنتجات» (ثانوي نصي) — الأساسي يفتح ورقة الطلب، والثانوي
          يفتح ورقة علامة «يُركّب لاحقًا» (صفحة المنتجات P-21 ليست في
          المحاكاة — علامة داخلية صادقة لا وجهة مبتدعة). */}
      <QuickActions
        layout="pair"
        label="الإجراءات"
        items={[
          {
            value: 'newOrder',
            label: 'طلب جديد',
            fullLabel: 'طلب جديد',
            icon: <NavOrdersIcon weight="fill" />,
          },
          {
            value: 'products',
            label: 'المنتجات',
            fullLabel: 'المنتجات',
            icon: <OrderIcon size={20} />,
          },
        ]}
        onPress={(v) => dispatch({ type: 'ui/openSheet', id: v === 'newOrder' ? 'newOrder' : 'products' })}
      />
      <OrdersViewFade
        activeKey={state.ui.ordersView}
        bodies={{
          calendar: (
            <>
          <PeriodSwitcher
            value={{ size: 'week', start: isoToDmy(weekStartIso) }}
            items={['week']}
            weekStart={0}
            max="31/12/2027"
            onChange={(v) => setWeekStartIso(dmyToIso(v.start))}
          />
          <WeekStrip
            items={weekCounts.map((d) => ({ date: d.date, items: d.orders.length }))}
            value={selected}
            today={SIM_TODAY}
            weekStart={0}
            onChange={(date) => dispatch({ type: 'ui/selectDate', date })}
          />
          {timelineItems.length ? (
            <DayTimeline items={timelineItems} min={8} max={20} now={nowMinutes} />
          ) : null}
          {agendaDays.length ? (
            <AgendaList items={agendaDays} initialDate={selected} headerFormat="legacy" />
          ) : null}
            </>
          ),
          list: (
            <>
          {heldNew.length ? (
            <div className="sim-new-bar" data-sim-presence="entering" data-sim-new-bar={heldNew.length}>
              <Button
                size="sm"
                variant="secondary"
                onPress={releaseNew}
              >
                {heldNew.length === 1 ? 'طلب جديد' : `${heldNew.length} طلبات جديدة`}
              </Button>
            </div>
          ) : null}
          <FilterChips
            leading={LIST_FILTERS}
            value={[filter]}
            onChange={(v) => {
              // FilterChips toggles ADDITIVELY over the CONTROLLED value
              // [filter] — the emitted array is always [previous, tapped]
              // (or [] when the active chip is deselected). The first fix
              // (جولة المستخدم 50d9cc3) stripped 'all' from v, which made
              // tapping «الكل» a NO-OP: v became ['needsYou'] and the old
              // filter won forever — real touch, جولة الإصلاح 0.3.14.
              // Single-select with «الكل» as the reset: the LAST emitted
              // value wins, whatever it is; an empty toggle returns to
              // «الكل».
              setFilter(v.length ? v[v.length - 1] : 'all');
            }}
            label="حالات الطلبات"
          />
          {show('running') && running.length ? (
            <Section label="الجارية" caption={running.length} data-section-kind="now" data-primary="">
              {/* أ14/ق1: سطح التركيز الواحد للشاشة على قسم now العلوي —
                  الصفوف داخله والإيقاع يفصل (ر-09: صفوف داخل سطح واحد).
                  بادج الحالة حُذف من الصفوف (و-2: الحالة هنا متوقعة —
                  «الجارية» مجدولة بطبيعتها فلا شارة لكل صف، ف-ل5). */}
              <Surface focus>
                <div className="sim-rows" ref={runningRowsRef}>
                  {heldRunning
                    .filter((o) => !heldNew.includes(o.id))
                    .map((o) => (
                      <RunningOrderRow
                        key={o.id}
                        order={o}
                        presence={runningPresence(o.id)}
                        onAction={() => setDetrackId(o.id)}
                        onOpen={() => dispatch({ type: 'ui/openSheet', id: `object:${o.id}` })}
                        onPresenceEnd={() => runningPresenceEnd(o.id)}
                      />
                    ))}
                </div>
              </Surface>
            </Section>
          ) : null}
          {show('needsYou') && needsList.length ? (
            <Section label="يحتاجك" caption={needsList.length} data-section-kind="needs-you">
              {/* 3د/ر-09: طلبات يحتاجك صفوف داخل سطح واحد — بين الطلبين
                  24 (حشوتا الصف) مقابل 4 داخل الطلب (ف-م5 ✓)؛ الشارة
                  تبقى لأنها الحالة التي تنتظر المستخدم (تختلف عن المتوقع).
                  السعر والموعد في ورقة الكائن عند الضغط — الصف يحمل
                  التسمية والمحتوى والرقم فقط. */}
              <Surface>
                {needsList.map((o) => {
                  const badge = o.needsReview
                    ? { label: 'يحتاج مراجعة', tone: 'waiting' as Tone }
                    : o.missing?.length
                      ? { label: 'بيانات غير مكتملة', tone: 'waiting' as Tone }
                      : { label: statusOf(o).label, tone: statusOf(o).tone };
                  return (
                    <OrderRow
                      key={o.id}
                      mode="compact"
                      label={o.customer}
                      caption={[o.content, `طلب ${o.id}`, appointmentLine(o) || '']}
                      status={badge}
                      onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${o.id}` })}
                    />
                  );
                })}
              </Surface>
            </Section>
          ) : null}
          {show('log') && log.length ? (
            <Disclosure
              label="السجل"
              caption={String(log.length)}
              selected={logOpen}
              onChange={setLogOpen}
            >
              {/* 3ج/ر-09: السجل صفوف داخل سطح واحد بفواصل الإيقاع — لا
                  بطاقة لكل صف. بلا شارات: «مكتمل/ملغى» حالتان متوقعتان
                  في السجل (و-2) — الحالة يقرأها من يفتح الورقة. */}
              <Surface>
                <div className="sim-rows">
                  {log.map((o) => (
                    <OrderRow
                      key={o.id}
                      mode="detailed"
                      label={`${o.customer} · ${o.content}`}
                      caption={[`طلب ${o.id}`, o.dueDate ? dateDisplay(o.dueDate) ?? '' : '', o.time ? time12(o.time) ?? '' : ''].filter(Boolean)}
                      onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${o.id}` })}
                    />
                  ))}
                </div>
              </Surface>
            </Disclosure>
          ) : null}
            </>
          ),
        }}
        />
      </div>
      {detrackId ? (
        <ConfirmSheet
          label="حذف من المتتبّع؟"
          caption={`طلب ${detrackId} سيُحذف من متتبّع الطلبات — لا يُحذف من الحسابات.`}
          value="احذف من المتتبّع"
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
            <button
              type="button"
              className="sim-toast-undo"
              onClick={() => {
                dispatch({ type: 'order/retrack', id: detrackToast });
                setDetrackToast(null);
              }}
            >
              تراجع
            </button>
          }
          className={toastExit.closing ? 'sim-toast--closing' : undefined}
        />
      ) : null}
    </div>
    </SimEdgeBack>
  );
}

/** صف الجارية المحفوف بح38: سحب OrderRow الحقيقي (swipeAction) يكشف
 *  «إخفاء من المتتبّع» في نهاية الصف، والفعل يفتح تأكيد المحاكاة —
 *  وpresence ح14/ح15 (entering/leaving) يُمرَّر للصف من usePresence.
 *  «صف مفتوح واحد في الصفحة» منسّق في سحب المكتبة (a1236ddd) — وبطاقة
 *  السحب المرئية فوق الصف المغلق عيب OrderRow مسجّل (#27 للوكيل الثاني
 *  بالقياس المعزول بلا CSS محاكاة) ولا يُتحايل عليه هنا. الشارة حُذفت
 *  من الصف: «الجارية» مجدولة بطبيعتها — الحالة متوقعة فلا شارة (و-2/ف-ل5). */
function RunningOrderRow({
  order,
  presence,
  onAction,
  onOpen,
  onPresenceEnd,
}: {
  order: Order;
  presence: 'entering' | 'present' | 'leaving' | undefined;
  onAction: () => void;
  onOpen: () => void;
  /** نهاية حركة الخروج (ح15) — ت20 يبني عليها للتركيز على التالي. */
  onPresenceEnd?: () => void;
}) {
  return (
    <div
      className="sim-orow"
      data-sim-presence={presence}
      data-flip-key={order.id}
      onAnimationEnd={(e) => {
        if (presence === 'leaving' && e.target === e.currentTarget) onPresenceEnd?.();
      }}
    >
      <OrderRow
        mode="detailed"
        label={order.customer}
        caption={[
          order.content,
          `طلب ${order.id}`,
          order.time ? time12(order.time) ?? '' : '',
          order.dueDate ? dateDisplay(order.dueDate) ?? '' : '',
        ].filter(Boolean)}
        swipeAction={{ label: 'إخفاء من المتتبّع', onPress: onAction }}
        onPress={onOpen}
      />
    </div>
  );
}
