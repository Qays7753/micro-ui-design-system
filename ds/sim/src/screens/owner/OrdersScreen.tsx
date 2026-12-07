/**
 * OrdersScreen — «الطلبات» (§2.2.5) — المجموعة 2 (MAIN-SCREENS-1.1 §4):
 * طريقتا عرض لنفس الشاشة (بند 1: الترويسة ثابتة ولا رجوع، ورجوع أندرويد
 * يعود من التقويم إلى القائمة — ت6 جسر التاريخ):
 * - **التقويم (الافتراضي):** `PeriodSwitcher` بوضع الشهر وحده وفي نهايته
 *   بلاطة التبديل (`IconButton` secondary — `ViewListIcon` «اعرض كقائمة»)،
 *   ثم `MonthGrid` `mode="single"` `cellShape="square"` (تسمية الكود؛
 *   المواصفة 4.1 تقول kind=view ولا وجود لها في الكود — التحديد القابل
 *   للمس هو mode=single بالضبط)، ثم طلبات اليوم المحدد تحته: عنوانه
 *   «الخميس 27/11» وعدده، وصفوفه `OrderRow` بالوقت، واليوم ذو المواعيد
 *   بمدة `DayTimeline` مكان القائمة (الأعندة بلا مدة شرائح لحظات).
 * - **القائمة:** بلاطة التبديل وحدها (`CalendarIcon` «اعرض كتقويم»)
 *   ثم `AgendaList` من اليوم فصاعدًا، مجمّعة بالأيام بعناوينها، و«الطلبات
 *   المتأخرة» قسم مثبّت فوقها إن وُجدت (مانج 3.11 ن-خ27).
 * - المتأخرة: رابط «N متأخرة» في البطل يقفز إلى القائمة (§4.3) حيث
 *   القسم المثبّت؛ `WeekStrip` لا يُستعمل هنا (يبقى في المكتبة).
 * - التطبيق يحفظ آخر عرض اختاره المستخدم (localStorage — قرار 4.3).
 */
import {
  AgendaList,
  CalendarIcon,
  ConfirmSheet,
  DayTimeline,
  HeroSurface,
  IconButton,
  MonthGrid,
  NavOrdersIcon,
  OrderIcon,
  OrderRow,
  PeriodSwitcher,
  QuickActions,
  Surface,
  Toast,
  Section,
  ToneWaitingIcon,
  ViewListIcon,
} from '@micro/ds';
import type { AgendaDay, Tone } from '@micro/ds';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { ContextBarShell, projectView } from '../parts';
import { SCREEN_NAMES } from '../../texts';
import { useMotionPrefs } from '../../motion/motionPrefs';
import { MOTION } from '../../motion/tokens';
import { SimEdgeBack } from '../../motion/edgeBack';
import { usePresence } from '../../motion/usePresence';
import { focusNextInList } from '../../motion/focusNext';
import { useFlipRows } from '../../motion/flipRows';
import { staggerRootAttrs, useStaggerOnce } from '../../motion/stagger';
import { useToastExit } from '../../motion/toastMotion';
import { SIM_TODAY, orderStatusOf } from '../../data';
import { dateDisplay, time12 } from '../../format';
import type { Order, OrderStatus } from '../../data/types';

/** The order-status words — مانج's five (§4.1) حرفيًا؛ د3: التمييز
 *  بالنغمة والأيقونة والمكان والعمر. */
const STATUS: Record<OrderStatus, { tone: Tone; label: string }> = {
  scheduled: { tone: 'info', label: 'مجدول' },
  overdue: { tone: 'problem', label: 'متأخر' },
  deliveredUnpaid: { tone: 'waiting', label: 'مُسلّم – بانتظار الدفع' },
  completed: { tone: 'done', label: 'مكتمل' },
  cancelled: { tone: 'neutral', label: 'ملغى' },
};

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

/** أسماء أيام الأسبوع الكاملة لعناوين اليوم المحدد (§4.1 «الخميس 27/11»). */
const WEEKDAY_FULL = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

function weekdayFullOf(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  return WEEKDAY_FULL[d.getUTCDay()]!;
}

/** أيام الأسبوع القصيرة لأسماء المجموعات (أجندة 3.11: «اليوم · خميس 27/11»). */
const WEEKDAY_SHORT = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];

function weekdayOf(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  return WEEKDAY_SHORT[d.getUTCDay()]!;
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

/** آخر أيام الشهر للمحاذاة (max الافتراضي لا يقيّد — البيانات كلها في
 *  كانون الأول 2026 فحسب، والحد الأقصى كما في مبدّل المالية). */
const MAX_DMY = '31/12/2027';

export function OrdersScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  // M8 — ح13: تتابع أقسام الشاشة أول زيارة في الجلسة (جذر التتابع الجسم
  // نفسه — أيا كانت طريقة العرض الظاهرة).
  const stagger = useStaggerOnce('orders');
  // M8 — ح38: تأكيد «حذف من المتتبّع» (السحب نفسه سحب OrderRow الحقيقي
  //  الآن — والمفتوح الواحد في الصفحة تنسيق المكتبة المُسجَّل للوكيل الأول).
  const [detrackId, setDetrackId] = useState<string | null>(null);
  // M8 — ح27 «تراجع»: Toast الحذف بتراجع (5000 كما في 23.12).
  const [detrackToast, setDetrackToast] = useState<string | null>(null);
  const toastExit = useToastExit(detrackToast !== null ? 5000 : Infinity);

  // §4.1: الشهر المعروض — يبدأ بشهر بيانات المحاكاة المثبّتة (تشرين
  // الثاني 2026). المكوّنان يقرآن ساعة الجهاز لأنفسهما (حلقة «اليوم»
  // وزر «هذا الشهر» يسلكان التاريخ الحقيقي) — عيب ج6 الموثّق في
  // DIAGNOSIS-PHONE #36، لا يُتحايل عليه.
  const [monthStartIso, setMonthStartIso] = useState(`${SIM_TODAY.slice(0, 7)}-01`);

  const orders = projectView(state).orders;

  // MAIN-SCREENS 2.3 (P-20): عددا البطل — طلبات اليوم، والمتأخرة منها.
  const todayCount = orders.filter((o) => o.dueDate === SIM_TODAY).length;
  const lateCount = orders.filter((o) => orderStatusOf(o) === 'overdue').length;

  // §4.2: خريطة الشهر — كل يوم ذي طلبات يحمل حضوره؛ attention ليوم
  // فيه طلبات متأخرة (مضى ولم تُسلَّم) فيرسم نقطة الانتباه.
  const monthItems: Record<string, { attention: boolean }> = {};
  const monthPrefix = monthStartIso.slice(0, 7);
  for (const o of orders) {
    if (!o.dueDate || !o.dueDate.startsWith(monthPrefix)) continue;
    const key = isoToDmy(o.dueDate);
    monthItems[key] = { attention: monthItems[key]?.attention || orderStatusOf(o) === 'overdue' };
  }

  // §4.1: اليوم المحدد — الافتراضي اليوم، وطلبه تحت الشبكة.
  const selected = state.ui.selectedDate ?? SIM_TODAY;
  const selectedOrders = orders
    .filter((o) => o.dueDate === selected)
    .sort((a, b) => (a.time ?? 'zz:zz').localeCompare(b.time ?? 'zz:zz'));
  // M8 — ح14/ح15: قائمة متتبّع اليوم المحدد تعيش داخل usePresence فالخارج
  // يُلفح 120 exit ثم يسقط، والداخل entering — والتراجع يعيد المكان نفسه
  // (ت20: بعد سقوط الخارج يتركّز التالي في القائمة نفسها).
  const [focusNextId, setFocusNextId] = useState<{ id: string; index: number } | null>(null);
  const { held: heldSelected, presenceOf: selectedPresence, onPresenceEnd: selectedPresenceEnd } = usePresence(selectedOrders, {
    onLeaveEnd: (id, index) => setFocusNextId({ id, index }),
  });
  const selectedRowsRef = useRef<HTMLDivElement | null>(null);
  useFlipRows(selectedRowsRef);
  useEffect(() => {
    if (!focusNextId) return undefined;
    const t = window.setTimeout(() => {
      focusNextInList(selectedRowsRef.current, focusNextId.id, 'data-flip-key', focusNextId.index);
      setFocusNextId(null);
    }, 0);
    return () => window.clearTimeout(t);
  }, [focusNextId]);
  // «اليوم بمواعيد بمدة: DayTimeline مكان القائمة» — كل مواعيد اليوم
  // على الخط: ذات المدة كتلة، وبلا مدة شريحة لحظة (DayTimeline moment).
  const dayHasDuration = selectedOrders.some((o) => o.time && o.durationMinutes);
  const useTimeline = selected === SIM_TODAY && dayHasDuration && selectedOrders.every((o) => o.time);
  const nowMinutes = new Date().getHours() * 60 + new Date().getMinutes();
  const timelineItems = selectedOrders
    .filter((o) => o.time)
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

  // §4.3: القائمة — AgendaList من اليوم فصاعدًا، أيامها غير الفارغة فقط
  // (ق1)، بعناوين مانج القديمة «اليوم · خميس 27/11».
  const agendaDays: readonly AgendaDay[] = (() => {
    const byDay = new Map<string, Order[]>();
    for (const o of orders) {
      if (!o.dueDate || o.dueDate < SIM_TODAY) continue;
      const list = byDay.get(o.dueDate) ?? [];
      list.push(o);
      byDay.set(o.dueDate, list);
    }
    return [...byDay.entries()]
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([date, dayOrders]) => ({
        label: `${date === SIM_TODAY ? 'اليوم · ' : ''}${weekdayOf(date)} ${dateDisplay(date)?.split('/').slice(0, 2).join('/')}`,
        rows: dayOrders
          .sort((a, b) => (a.time ?? 'zz:zz').localeCompare(b.time ?? 'zz:zz'))
          .map((o) => ({
            label: o.customer,
            caption: `${o.content} · طلب ${o.id}`,
            time: time12(o.time) ?? dateDisplay(o.dueDate)?.split('/').slice(0, 2).join('/') ?? '—',
            tone: statusOf(o).tone,
            // كلمات مانج الخمس شارة الصف تحت الوقت (د3).
            badge: statusOf(o).label,
            onPress: () => dispatch({ type: 'ui/openSheet', id: `object:${o.id}` }),
          })),
      }));
  })();

  // §4.3: المتأخرة قسم مثبّت فوق الأيام في القائمة (مانج 3.11 ن-خ27).
  const overdueRows = orders
    .filter((o) => orderStatusOf(o) === 'overdue')
    .sort((a, b) => (a.dueDate ?? '').localeCompare(b.dueDate ?? ''));

  // §4.3: بلاطة التبديل في نهاية سطر المبدّل (التقويم)، وفي القائمة
  // وحدها بنهاية سطرها (المواصفة تذكر بلاطتي الحالتين معًا — 4.1).
  const view = state.ui.ordersView;
  // §4.3: التطبيق يحفظ آخر عرض اختاره المستخدم (قراءته في initialUi).
  useEffect(() => {
    try {
      window.localStorage.setItem('micro-sim:orders-view', view);
    } catch {
      // بيئة بلا تخزين: لا حفظ.
    }
  }, [view]);
  const switchToList = (
    <IconButton
      label="اعرض كقائمة"
      variant="secondary"
      onPress={() => dispatch({ type: 'ui/ordersView', view: 'list' })}
    >
      <ViewListIcon size={20} />
    </IconButton>
  );
  const switchToCalendar = (
    <IconButton
      label="اعرض كتقويم"
      variant="secondary"
      onPress={() => dispatch({ type: 'ui/ordersView', view: 'calendar' })}
    >
      <CalendarIcon size={20} />
    </IconButton>
  );

  return (
    <SimEdgeBack>
    <div className="sim-screen" data-sim-screen-body="orders">
      {/* MAIN-SCREENS 1.2/2.1 (ج-محاكاة 1): الشريط الرئيسي ولا PageHeader. */}
      <ContextBarShell variant="main" />
      <div className="sim-screen__body" {...staggerRootAttrs(stagger)}>
      <h1 className="sim-screen__h1">{SCREEN_NAMES.orders}</h1>
      {/* MAIN-SCREENS 2.3 (P-20): بطل «طلبات اليوم» — عددها والسطر الثالث
          بToneWaiting ثم رابط «N متأخرة» (يقفز إلى القائمة حيث قسمها
          المثبّت — §4.3؛ P-12 ليس شاشة مستقلة في المحاكاة). بلا خط صغير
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
          // §4.3: القسم المثبّت في القائمة — الانتقال إلى طريقة العرض
          // نفسها (نفس الشاشة، بند 1) لا شاشة أخرى.
          if (state.ui.ordersView !== 'list') dispatch({ type: 'ui/ordersView', view: 'list' });
        }}
      />
      {/* MAIN-SCREENS 3.4/3.5: زوج «طلب جديد» (أساسي بحد وحبر بتروليين) و
          «المنتجات» (ثانوي نصي) — الأساسي يفتح ورقة الطلب، والثانوي
          يفتح ورقة علامة «يُركَّب لاحقًا» (صفحة المنتجات P-21 ليست في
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
        activeKey={view}
        bodies={{
          calendar: (
            <>
          {/* §4.1: مبدّل الشهر وحده — التسمية ليست زرًا وبلا ورقة أحجام،
              وبلاطة التبديل في نهايته. */}
          <PeriodSwitcher
            value={{ size: 'month', start: isoToDmy(monthStartIso) }}
            items={['month']}
            weekStart={0}
            max={MAX_DMY}
            trailing={switchToList}
            onChange={(v) => setMonthStartIso(dmyToIso(v.start))}
          />
          <MonthGrid
            month={isoToDmy(monthStartIso).slice(3)}
            mode="single"
            cellShape="square"
            value={isoToDmy(selected)}
            items={monthItems}
            weekStart={0}
            onChange={(v) => {
              // بلا تمرير تلقائي عند ضغط يوم (§4.2) — تحديث القائمة
              // تحته ح04 (التلاشي على الطبقة نفسها).
              if (typeof v === 'string') dispatch({ type: 'ui/selectDate', date: dmyToIso(v) });
            }}
          />
          {/* §4.1: طلبات اليوم المحدد — عنوانه باسم اليوم الكامل وتاريخه
              القصير وعدده، وصفوفه بالوقت؛ واليوم ذو المواعيد بمدة خطه
              الزمني مكان الصفوف. */}
          <Section
            label={`${weekdayFullOf(selected)} ${dateDisplay(selected)?.split('/').slice(0, 2).join('/')}`}
            caption={selectedOrders.length}
          >
            {useTimeline ? (
              <DayTimeline items={timelineItems} min={8} max={20} now={nowMinutes} />
            ) : heldSelected.length ? (
              /* heldSelected لا selectedOrders: الخارج الأخير يظل مرسومًا
                 يلفح 120 (ح15) قبل أن يسقط القسم — وإلا اختفى فورًا. */
              <Surface>
                <div className="sim-rows" ref={selectedRowsRef}>
                  {heldSelected.map((o) => (
                    <div
                      key={o.id}
                      className="sim-orow"
                      data-sim-presence={selectedPresence(o.id)}
                      data-flip-key={o.id}
                      onAnimationEnd={(e) => {
                        if (selectedPresence(o.id) === 'leaving' && e.target === e.currentTarget) selectedPresenceEnd(o.id);
                      }}
                    >
                      <OrderRow
                        mode="compact"
                        label={o.customer}
                        caption={[o.content, `طلب ${o.id}`, o.time ? time12(o.time) ?? '' : ''].filter(Boolean)}
                        swipeAction={{ label: 'إخفاء من المتتبّع', onPress: () => setDetrackId(o.id) }}
                        onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${o.id}` })}
                      />
                    </div>
                  ))}
                </div>
              </Surface>
            ) : (
              /* §4.1: يوم بلا طلبات — سطر caption ثم رابط «طلب جديد لهذا
                 اليوم» بتاريخه يفتح ورقة الطلب. */
              <p className="sim-orders-empty">لا طلبات في هذا اليوم.</p>
            )}
          </Section>
          {!selectedOrders.length ? (
            <div className="sim-orders-newlink">
              <button type="button" className="sim-text-link" onClick={() => dispatch({ type: 'ui/openSheet', id: 'newOrder' })}>
                طلب جديد لهذا اليوم
              </button>
            </div>
          ) : null}
            </>
          ),
          list: (
            <>
          {/* §4.1: بلاطة التبديل وحدها في نهاية سطر القائمة (المواصفة
              تذكر بلاطتي الحالتين معًا — في التقويم داخل المبدّل). */}
          <div className="sim-view-toggle-row">{switchToCalendar}</div>
          <AgendaList
            items={agendaDays}
            initialDate={SIM_TODAY}
            headerFormat="legacy"
            pinned={
              overdueRows.length ? (
                /* مانج 3.11 ن-خ27: القسم المثبّت فوق الأيام — وجهة رابط
                   «N متأخرة» في البطل (§4.3). */
                <Section label="الطلبات المتأخرة" caption={overdueRows.length}>
                  <Surface>
                    <div className="sim-rows">
                      {overdueRows.map((o) => (
                        <OrderRow
                          key={o.id}
                          mode="compact"
                          label={o.customer}
                          caption={[o.content, `طلب ${o.id}`, dateDisplay(o.dueDate) ?? ''].filter(Boolean)}
                          status={{ label: 'متأخر', tone: 'problem' }}
                          onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${o.id}` })}
                        />
                      ))}
                    </div>
                  </Surface>
                </Section>
              ) : undefined
            }
          />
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
