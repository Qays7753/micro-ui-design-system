/**
 * OrdersScreen — «الطلبات» (§2.2.5) — بند 1 (ملاحظات المالك 0.3.14):
 * «القائمة» و«التقويم» **طريقتا عرض لنفس الشاشة** لا شاشتان: العنوان
 * والمبدّل وشريط التبويبات ثابتة، والمحتوى تحت المبدّل يتبدل بتلاشٍ فقط
 * (ح10 بلا انزياح — بلا انزلاق ولا إزاحة)، ولا زر رجوع في التقويم، ورجوع
 * أندرويد يعود من التقويم إلى القائمة (ت6 — جسر التاريخ في historyBridge).
 *
 * القائمة: رقاقات الفلتر الحقيقية، أماكن «يحتاجك» (OrderCard)، صفوف
 * «الجارية» (ObjectRow حقيقي)، و«السجل» (Disclosure). التقويم: أماكن
 * PeriodSwitcher / WeekStrip / DayTimeline / AgendaList بعدّاد الأسبوع الحي.
 */
import {
  ConfirmSheet,
  FilterChips,
  Toast,
  ObjectRow,
  PageHeader,
  Section,
  SegmentedControl,
  StatusBadge,
  Button,
  EntityMark,
} from '@micro/ds';
import type { ChipOption, SegmentOption } from '@micro/ds';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { ContextBarShell, LaterMark, projectView, LaterComp } from '../parts';
import { useMotionPrefs } from '../../motion/motionPrefs';
import { MOTION } from '../../motion/tokens';
import { SimEdgeBack } from '../../motion/edgeBack';
import { useFlipRows } from '../../motion/flipRows';
import { usePresence } from '../../motion/usePresence';
import { swipeTransitionStyle, useSwipeAction } from '../../motion/useSwipeAction';
import { focusNextInList } from '../../motion/focusNext';
import { staggerRootAttrs, useStaggerOnce } from '../../motion/stagger';
import { useToastExit } from '../../motion/toastMotion';
import { SIM_TODAY, WEEK_START, WEEK_END, orderStatusOf } from '../../data';
import { dateDisplay, time12 } from '../../format';
import type { Order, OrderStatus } from '../../data/types';

/** The order-status badge words — مانج's five (§4.1) حرفيًا؛ د3: التمييز
 *  بالنغمة والأيقونة والمكان والعمر. */
const STATUS: Record<OrderStatus, { tone: 'neutral' | 'info' | 'waiting' | 'done' | 'problem'; label: string }> = {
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
  // M8 — ح38: صف واحد مفتوح في الصفحة (الممنوع: أكثر من واحد).
  const [openSwipe, setOpenSwipe] = useState<string | null>(null);
  // M8 — ح38: تأكيد «حذف من المتتبّع».
  const [detrackId, setDetrackId] = useState<string | null>(null);
  // M8 — ح27 «تراجع»: Toast الحذف بتراجع (5000 كما في 23.12).
  const [detrackToast, setDetrackToast] = useState<string | null>(null);
  const toastExit = useToastExit(detrackToast !== null ? 5000 : Infinity);
  // M8 — ح16: موضع التمرير للحجز (ما يصل والمستخدم بعيد عن الأعلى).
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const scrollTopRef = useRef(0);

  const orders = projectView(state).orders;

  const needsList = orders
    .filter(NEEDS_ORDER)
    .sort((a, b) => (a.dueDate ?? '9999').localeCompare(b.dueDate ?? '9999'))
    .slice(0, 3);
  const running = orders
    .filter((o) => RUNNING.includes(o.status))
    .sort((a, b) => (a.dueDate ?? '9999').localeCompare(b.dueDate ?? '9999'));
  const log = orders.filter((o) => LOG.includes(o.status));

  // M8 — ح14/ح15: القائمة الجارية تعيش داخل usePresence فالخارج يُلفح
  // 120 exit ثم يسقط، والداخل entering — والتراجع يعيد المكان نفسه.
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
  // لاثنين فأكثر (نمط الملحق)، والضغط يمرّر للأعلى ثم يُدرج بـح14.
  const heldNew = state.ui.heldNew;
  const releaseNew = () => {
    const body = scrollRef.current;
    const reduced = document.documentElement.getAttribute('data-ds-motion-reduced') === 'true';
    body?.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    dispatch({ type: 'ui/releaseNew' });
  };

  // The calendar's live week (§5.2.5): الخميس 1، الجمعة 2، السبت 2.
  const weekCounts = (() => {
    const days: Array<{ date: string; orders: Order[] }> = [];
    const start = new Date(`${WEEK_START}T00:00:00`);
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

  return (
    <SimEdgeBack>
    <div className="sim-screen" data-sim-screen-body="orders">
      <ContextBarShell />
      <PageHeader
        label="الطلبات"
        trailing={
          <Button size="sm" variant="primary" onPress={() => dispatch({ type: 'ui/openSheet', id: 'newOrder' })}>
            طلب جديد
          </Button>
        }
      />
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
      <OrdersViewFade
        activeKey={state.ui.ordersView}
        bodies={{
          calendar: (
            <>
          <div className="sim-later-inline" data-sim-later="PeriodSwitcher">
            <span className="sim-later__name">يُركَّب لاحقًا: <LaterComp name="PeriodSwitcher" /></span>
            <span className="sim-later__note">أسبوع {dateDisplay(WEEK_START)} – {dateDisplay(WEEK_END)}</span>
          </div>
          <div className="sim-later-inline" data-sim-later="WeekStrip">
            <span className="sim-later__name">يُركَّب لاحقًا: <LaterComp name="WeekStrip" /></span>
            <span className="sim-later__note">
              {weekCounts
                .filter((d) => d.orders.length)
                .map((d) => `${dateDisplay(d.date)}: ${d.orders.length}`)
                .join(' · ')}
            </span>
          </div>
          {selectedDay && selectedDay.orders.some((o) => o.durationMinutes) ? (
            <div className="sim-later-inline" data-sim-later="DayTimeline">
              <span className="sim-later__name">يُركَّب لاحقًا: <LaterComp name="DayTimeline" /></span>
              <span className="sim-later__note">
                {`يوم ${dateDisplay(selectedDay.date)} · فيه موعدًا بمدة: ${selectedDay.orders
                  .filter((o) => o.durationMinutes)
                  .map((o) => `طلب ${o.id} ${time12(o.time)} · ${o.durationMinutes} دقيقة`)
                  .join('، ')}`}
              </span>
            </div>
          ) : (
            <div className="sim-later-inline" data-sim-later="AgendaList">
              <span className="sim-later__name">يُركَّب لاحقًا: <LaterComp name="AgendaList" /></span>
              <span className="sim-later__note">
                {selectedDay && selectedDay.orders.length
                  ? `يوم ${dateDisplay(selectedDay.date)}: ${selectedDay.orders.map((o) => o.id).join('، ')}`
                  : 'لا عناصر في اليوم المحدد'}
              </span>
            </div>
          )}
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
          {show('needsYou') && needsList.length ? (
            <Section label="يحتاجك" caption={needsList.length}>
              <div className="sim-cards">
                {needsList.map((o) => (
                  <LaterMark key={o.id} name="OrderCard" note={`طلب ${o.id} · ${o.customer} · ${o.content} · ${statusOf(o).label}`} onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${o.id}` })} />
                ))}
              </div>
            </Section>
          ) : null}
          {show('running') && running.length ? (
            <Section label="الجارية" caption={running.length}>
              <div className="sim-rows" ref={runningRowsRef}>
                {heldRunning
                  .filter((o) => !heldNew.includes(o.id))
                  .map((o) => (
                    <SwipeOrderRow
                      key={o.id}
                      order={o}
                      presence={runningPresence(o.id)}
                      openId={openSwipe}
                      setOpenId={setOpenSwipe}
                      onAction={() => setDetrackId(o.id)}
                      onOpen={() => dispatch({ type: 'ui/openSheet', id: `object:${o.id}` })}
                      onPresenceEnd={() => runningPresenceEnd(o.id)}
                    />
                  ))}
              </div>
            </Section>
          ) : null}
          {show('log') && log.length ? (
            <div className="sim-later-inline" data-sim-later="Disclosure">
              <span className="sim-later__name">يُركَّب لاحقًا: <LaterComp name="Disclosure" /></span>
              <span className="sim-later__note">{`«السجل»: ${log.map((o) => `طلب ${o.id} ${statusOf(o).label}`).join('، ')}`}</span>
            </div>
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

/** صف الجارية المحفوف بح38: السحب نحو البداية يكشف «حذف من المتتبّع»،
 *  والإفلات بقاعدة §3.5، والضغط على الصف المفتوح يغلقه — وpresence
 *  ح14/ح15 (entering/leaving) يُمرَّر للصف من usePresence. */
function SwipeOrderRow({
  order,
  presence,
  openId,
  setOpenId,
  onAction,
  onOpen,
  onPresenceEnd,
}: {
  order: Order;
  presence: 'entering' | 'present' | 'leaving' | undefined;
  openId: string | null;
  setOpenId: (v: string | null) => void;
  onAction: () => void;
  onOpen: () => void;
  /** نهاية حركة الخروج (ح15) — ت20 يبني عليها للتركيز على التالي. */
  onPresenceEnd?: () => void;
}) {
  const sw = useSwipeAction({ id: order.id, openId, setOpenId, onAction });
  return (
    <div
      className="sim-swipe"
      data-sim-presence={presence}
      data-flip-key={order.id}
      onAnimationEnd={(e) => {
        if (presence === 'leaving' && e.target === e.currentTarget) onPresenceEnd?.();
      }}
    >
      <div
        className="sim-swipe__action"
        style={{ opacity: sw.actionOpacity, width: Math.round(sw.translateX) }}
      >
        <Button size="sm" variant="danger" onPress={sw.actionPress} disabled={sw.actionOpacity < 0.9}>
          حذف من المتتبّع
        </Button>
      </div>
      <div
        className="sim-swipe__row"
        style={{
          transform: `translateX(${Math.round(sw.translateX)}px)`,
          ...swipeTransitionStyle(sw.settle),
        }}
        onPointerDown={sw.onPointerDown}
        onPointerMove={sw.onPointerMove}
        onPointerUp={sw.onPointerUp}
        onPointerCancel={sw.onPointerCancel}
      >
        <ObjectRow
          label={`${order.customer} · ${order.content}`}
          caption={`طلب ${order.id}${order.time ? ` · ${time12(order.time)}` : ''}${order.dueDate ? ` · ${dateDisplay(order.dueDate)}` : ''}`}
          leading={<EntityMark value={order.customer} />}
          trailing={<StatusBadge tone={statusOf(order).tone} label={statusOf(order).label} />}
          onPress={() => sw.rowPress(onOpen)}
        />
      </div>
    </div>
  );
}
