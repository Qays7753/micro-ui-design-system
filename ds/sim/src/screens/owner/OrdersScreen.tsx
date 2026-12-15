/**
 * OrdersScreen — «الطلبات» (§2.2.5) — المجموعة 2 (MAIN-SCREENS-1.1 §4
 * + K3.3 تركيب المعيار):
 * طريقتا عرض لنفس الشاشة (بند 1: الترويسة ثابتة ولا رجوع، ورجوع أندرويد
 * يعود من التقويم إلى القائمة — ت6 جسر التاريخ).
 * فوقهما معًا (K3.3 من الأعلى):
 * 1. سطر «اليوم» (L6، والقرار 3): `Surface` بـdensity القائمة فيه
 *    `ObjectRow` واحد — نقطة «الآن» بالتراكوتا، وتسمية «طلبات اليوم»،
 *    والعدد قيمة، وشارة المتأخرين في نهايته. لا HeroSurface في هذه
 *    الشاشة (القرار 3).
 * 2. صف الأفعال (P6.1، والقراران 4 و5): زرّا Button على الأرضية —
 *    «أضف طلباً ليوم {اليوم المحدد}» أساسي بأيقونة plus، و«المنتجات»
 *    ثانوي في نهاية الصف. بلا QuickActions pair (مهجور — N4).
 * - **التقويم (الافتراضي):** `PeriodSwitcher` بوضع الشهر وحده وفي نهايته
 *   بلاطة التبديل، ثم `MonthGrid` `mode="single"` `cellShape="square"`،
 *   ثم طلبات اليوم المحدد تحته بعنوانه رقماً وعدده.
 * - **قرار المالك 2026-12-08 «التقويم بلا خط ساعات»:** لا DayTimeline في
 *   «الطلبات» أبدًا.
 * - **القائمة:** بلاطة التبديل وحدها ثم `AgendaList` من اليوم فصاعدًا،
 *   و«الطلبات المتأخرة» قسم مثبّت فوقها إن وُجدت (مانج 3.11 ن-خ27).
 * - **رابط «طلب جديد لهذا اليوم» تحت اليوم الفارغ حُذف** (L3 بند 2:
 *   الفعل نفسه في مكانين) — صف الأفعال يفتح النموذج بتاريخ اليوم
 *   المحدد (K3.3).
 * - التطبيق يحفظ آخر عرض اختاره المستخدم (localStorage — قرار 4.3).
 */
import {
  AgendaList,
  Button,
  CalendarIcon,
  ConfirmSheet,
  IconButton,
  MonthGrid,
  ObjectRow,
  OrderRow,
  PeriodSwitcher,
  PlusIcon,
  StatusBadge,
  Surface,
  Toast,
  IsolatedText,
  Section,
  ViewListIcon,
} from '@micro/ds';
import { usePresence } from '@micro/ds';
import type { AgendaDay, Tone } from '@micro/ds';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { ContextBarShell, projectView } from '../parts';
import { useMotionPrefs } from '../../motion/motionPrefs';
import { MOTION } from '../../motion/tokens';
import { SimEdgeBack } from '../../motion/edgeBack';
import { focusNextInList } from '../../motion/focusNext';
import { staggerRootAttrs, useStaggerOnce } from '../../motion/stagger';
import { useToastExit } from '../../motion/toastMotion';
import { scrollToTopOf } from '../../motion/scrollRestore';
import { SIM_TODAY, orderStatusOf } from '../../data';
import { nextDayIso } from '../../delivery/parts';
import { dateDisplay, time12 } from '../../format';
import type { Order, OrderStatus } from '../../data/types';
import { orderSearchText } from '../barSearch';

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
  useEffect(() => {
    if (!focusNextId) return undefined;
    const t = window.setTimeout(() => {
      focusNextInList(selectedRowsRef.current, focusNextId.id, 'data-flip-key', focusNextId.index);
      setFocusNextId(null);
    }, 0);
    return () => window.clearTimeout(t);
  }, [focusNextId]);
  // قرار المالك 2026-12-08 «التقويم بلا خط ساعات»: لا DayTimeline في
  // «الطلبات» أبدًا، حتى لو كانت للمواعيد مدة — قائمة صفوف OrderRow
  // بالوقت تحت اليوم المحدد دائمًا، هذا كل شيء.

  // §4.3: القائمة — AgendaList من اليوم فصاعدًا، أيامها غير الفارغة فقط
  // (ق1)، بعناوين numeric (مانج 3.11 ن-خ26 والخطة 1.1): التاريخ رقماً
  // «27/11/2026» وقبله «اليوم · » لليوم الحالي، بلا اسم يوم (قرار 36).
  // S3 (K1.3): البحث المعتمد من مربع الشريط يفلتر أيام القائمة
  //  وصفوفها (نص الطلب المشترك — orderSearchText)، واليوم الفارغ بعد
  //  الفلترة يسقط (ق1 نفسها). التقويم طريقة عرض: حين يُعتمد بحث
  //  والعرض تقويم، ينتقل العرض إلى القائمة — النتائج صفوف.
  const searchQuery = state.ui.search.trim();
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
        // numeric (ن-خ26): «اليوم · 27/11/2026» لليوم، و«غداً · » للغد،
        // والباقي التاريخ وحده رقماً كاملاً — بلا اسم يوم (قرار 36).
        label: date === SIM_TODAY
          ? `اليوم · ${dateDisplay(date) ?? date}`
          : date === nextDayIso(SIM_TODAY)
            ? `غداً · ${dateDisplay(date) ?? date}`
            : dateDisplay(date) ?? date,
        rows: dayOrders
          .sort((a, b) => (a.time ?? 'zz:zz').localeCompare(b.time ?? 'zz:zz'))
          .map((o) => ({
            label: o.customer,
            caption: `${o.content} · طلب ${o.id}`,
            // الخطة 1.1: النهاية الوقت، أو لا شيء إن لم يُحدد — لا تاريخ
            // بديل (كان التاريخ يسد مكان الوقت فيفقد اليوم دلالته).
            time: time12(o.time) ?? '',
            // ج6: الشارة الحقيقية بنغمة حالتها وأيقونتها — لا نص رمادي عادي
            // (كان badge نصًا فيرسمه العامود نصًا عاديًا).
            badge: <StatusBadge tone={statusOf(o).tone} label={statusOf(o).label} />,
            onPress: () => dispatch({ type: 'ui/openSheet', id: `object:${o.id}` }),
          })),
      }));
  })();

  // §4.3: المتأخرة قسم مثبّت فوق الأيام في القائمة (مانج 3.11 ن-خ27).
  // S3: تُفلتر بالبحث المعتمد كذلك.
  const overdueRows = orders
    .filter((o) => orderStatusOf(o) === 'overdue')
    .filter((o) => !searchQuery || orderSearchText(o).includes(searchQuery))
    .sort((a, b) => (a.dueDate ?? '').localeCompare(b.dueDate ?? ''));

  // §4.3: بلاطة التبديل في نهاية سطر المبدّل (التقويم)، وفي القائمة
  // وحدها بنهاية سطرها (المواصفة تذكر بلاطتي الحالتين معًا — 4.1).
  const view = state.ui.ordersView;
  // S3: نتائج البحث صفوف — اعتماد البحث في عرض التقويم ينقل إلى القائمة.
  useEffect(() => {
    if (searchQuery && state.ui.ordersView === 'calendar') {
      dispatch({ type: 'ui/ordersView', view: 'list' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);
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
      onPress={() => {
        // عيب جولة التصليح 4: تبديل طريقة العرض وجهة جديدة تبدأ من
        // الأعلى — كانت تفتح القائمة عند موضع التقويم (179) فتبدو وارثة.
        scrollToTopOf('orders');
        dispatch({ type: 'ui/ordersView', view: 'list' });
      }}
    >
      <ViewListIcon size={20} />
    </IconButton>
  );
  const switchToCalendar = (
    <IconButton
      label="اعرض كتقويم"
      variant="secondary"
      onPress={() => {
        // عيب جولة التصليح 4: الاتجاه الآخر كذلك — من القائمة إلى
        // التقويم يبدأ من الأعلى لا عند موضع القائمة.
        scrollToTopOf('orders');
        dispatch({ type: 'ui/ordersView', view: 'calendar' });
      }}
    >
      <CalendarIcon size={20} />
    </IconButton>
  );

  // K3.3 «تسمية «أضف طلباً» تتبع اليوم المحدد» — بقرار 36 (أسماء الأيام
  // في رؤوس أعمدة التقويم وساعات العمل الأسبوعية وحدها): اليوم/الغد
  // بكلمتيهما، وباقي الأيام تاريخاً رقماً «24/12»، وفي القائمة (لا يوم
  // محدد) «لليوم». الاسم الكامل للقارئ بالتاريخ الكامل.
  const selectedDmy = dateDisplay(selected) ?? '';
  const addOrderLabel =
    view === 'list'
      ? 'أضف طلباً لليوم'
      : selected === SIM_TODAY
        ? 'أضف طلباً لليوم'
        : selected === nextDayIso(SIM_TODAY)
          ? 'أضف طلباً للغد'
          : `أضف طلباً ليوم ${selectedDmy.split('/').slice(0, 2).join('/')}`;
  const addOrderAria = `أضف طلباً ليوم ${selectedDmy}`;

  return (
    <SimEdgeBack>
    <div className="sim-screen" data-sim-screen-body="orders">
      {/* MAIN-SCREENS 1.2/2.1 (ج-محاكاة 1): الشريط الرئيسي ولا PageHeader —
          اسم الشاشة في مربع الشريط (القرار 39) وهو h1 الوحيد. */}
      <ContextBarShell variant="main" />
      <div className="sim-screen__body" {...staggerRootAttrs(stagger)}>
      {/* L6 (والقرار 3): سطر «اليوم» بدل البطل — Surface بdensity القائمة
          فيه ObjectRow واحد: نقطة «الآن» (dot-signal بالتراكوتا)، وتسمية
          «طلبات اليوم»، والعدد قيمة amount-row، وشارة المتأخرين (waiting)
          أو «لا متأخرة» في النهاية. ارتفاعه row-plain (صف الأيقونة)،
          ورقمه لا يتكرر في ملخص آخر. */}
      <Surface density="list" data-section-kind="now">
        {/* القرار 71: العلامة الثابتة لسطر L6 — الفحص 34 يحسب السطر
            وحدة إشارة واحدة بمواضع تراكوتا الثلاثة (النقطة والكلمة والمجموع). */}
        <ObjectRow
          leading={<span className="sim-today-dot" aria-hidden="true" />}
          label="طلبات اليوم"
          highlight="اليوم"
          value={String(todayCount)}
          data-ds-signal-line="l6-today"
          trailing={
            lateCount ? (
              <StatusBadge tone="waiting" label={`${lateCount} متأخر`} />
            ) : (
              <StatusBadge tone="neutral" label="لا متأخرة" />
            )
          }
        />
      </Surface>
      {/* P6.1 (والقراران 4 و5): صف الأفعال — الأول أساسي بأيقونة plus،
          والثاني وجهة ثانوية في نهاية الصف. على الأرضية مباشرة، يتمرر
          مع المحتوى، ويلتف عند خط 200% (الأول فوق). فعل إنشاء الطلب في
          هذا الصف وحده (L3 بند 2) — رابط اليوم الفارغ حُذف. */}
      <div className="sim-actions-row" role="group" aria-label="إجراءات الطلبات">
        <Button
          variant="primary"
          size="sm"
          mode="canvas"
          leading={<PlusIcon size={20} />}
          aria-label={addOrderAria}
          onPress={() => dispatch({ type: 'ui/openSheet', id: 'newOrder' })}
        >
          {addOrderLabel}
        </Button>
        <Button
          variant="secondary"
          size="sm"
          mode="canvas"
          className="sim-actions-row__end"
          onPress={() => dispatch({ type: 'ui/openSheet', id: 'products' })}
        >
          المنتجات
        </Button>
      </div>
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
            today={SIM_TODAY}
            trailing={switchToList}
            onChange={(v) => setMonthStartIso(dmyToIso(v.start))}
          />
          {/* K3.3 سطر 4 + K3.1: الشبكة cellShape="plain" (خلايا بلا
              تعبئة — القرار في سجل المعيار «MAIN-SCREENS §4.1: خلايا بلا
              تعبئة (plain)، وطيّ الشهر إلى أسبوع») وcollapsible (K3.2:
              المقبض تحت الشبكة، والضغط يطوي إلى صف أسبوع اليوم المحدد
              بتشريح WeekStrip نفسه) وtoday مثبت على ساعة المحاكاة
              (SIM_TODAY) فتظهر حلقة اليوم في شهر المحاكاة المجمد لا بساعة
              الجهاز (عيب ج6 الموثق — وهنا المضيف يملك الحل). */}
          <MonthGrid
            className="sim-month-strip"
            month={isoToDmy(monthStartIso).slice(3)}
            mode="single"
            cellShape="plain"
            collapsible
            today={SIM_TODAY}
            value={isoToDmy(selected)}
            items={monthItems}
            weekStart={0}
            onChange={(v) => {
              // بلا تمرير تلقائي عند ضغط يوم (§4.2) — تحديث القائمة
              // تحته ح04 (التلاشي على الطبقة نفسها).
              if (typeof v === 'string') dispatch({ type: 'ui/selectDate', date: dmyToIso(v) });
            }}
          />
          {/* §4.1/K3.3 عنصر 5: طلبات اليوم المحدد — عنوانه بالتاريخ رقماً
              (قرار 36: أسماء الأيام في رؤوس أعمدة التقويم وساعات العمل
              وحدها) والعدد في caption رقماً وحده. التاريخ معزول LTR
              (الفحص 21) — برأس محلي role=heading كسابقة رؤوس الحركات
              (sim-mov-head): Section يرسم تسميته نصًا خامًا بلا عزل
              (فجوة مكتبة موثقة للوكيل الأول في DIAGNOSIS) — «عنصري
              أنا» حتى يعزل هو. */}
          {/* (رابط «طلب جديد لهذا اليوم» حُذف — L3 بند 2: صف الأفعال فوق
              الشبكة يفتح النموذج بتاريخ اليوم المحدد نفسه، فلا فعل في
              مكانين.) */}
          <div className="sim-ord-day-head" role="heading" aria-level={2}>
            <span className="sim-ord-day-head__date"><IsolatedText text={dateDisplay(selected)?.split('/').slice(0, 2).join('/') ?? ''} /></span>
            <span className="sim-ord-day-head__count mds-type-caption">{selectedOrders.length}</span>
          </div>
          <div className="sim-ord-day">
            {heldSelected.length ? (
              /* heldSelected لا selectedOrders: الخارج الأخير يظل مرسومًا
                 يلفح 120 (ح15) قبل أن يسقط القسم — وإلا اختفى فورًا.
                 S-نقل (F5.6.1): الFLIP ملك السطح — flip† عليه، وحضور
                 العناصر من usePresence المكتبية (المصدرة من @micro/ds)،
                 وأغلفة المحاكاة flipRows/usePresence حُذفت. */
              <Surface flip>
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
              /* §4.1: يوم بلا طلبات — سطره وحده؛ إنشاء الطلب في صف
                 الأفعال فوق الشبكة (بالتاريخ المحدد). */
              <p className="sim-orders-empty">لا طلبات في هذا اليوم.</p>
            )}
          </div>

            </>
          ),
          list: (
            <>
          {/* §4.1: بلاطة التبديل وحدها في نهاية سطر القائمة (المواصفة
              تذكر بلاطتي الحالتين معًا — في التقويم داخل المبدّل). */}
          <div className="sim-view-toggle-row">{switchToCalendar}</div>
          <AgendaList
          mark={false}
            items={agendaDays}
            initialDate={SIM_TODAY}
            headerFormat="numeric"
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
