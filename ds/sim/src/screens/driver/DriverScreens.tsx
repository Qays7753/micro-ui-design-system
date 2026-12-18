/**
 * DriverScreens — واجهة السائق (المجموعة 4، مواصفة 3.3 الجزء 9):
 *
 * - **D-05 الطلبات:** بطل «طلبات جديدة» بعدد ما لم يُرد عليه، وأجندة
 *   بتاريخ التوصيل الأقرب أولًا («اليوم» و«غداً» عليهما «مستعجل»)،
 *   ومجموعة لكل مشروع برأسها وزر «وافق على الكل» عند اثنين أو أكثر،
 *   وBookingRow لكل طلب (السعر في النهاية أو «حدد السعر»، و«ينتهي بعد»
 *   إن بقي أقل من 6 ساعات)، و«بانتظار موافقتهم على السعر» آخر الصفحة.
 * - **D-08 عملي:** بطل «عمل اليوم» وأول جلب، ورقاقة «تحتاج تحديثًا»،
 *   و«مضى وقتها» فوق الأيام، والحجز يظهر في يومي الجلب والتسليم، وزر
 *   الإجراء التالي في الصف («استلمت»/«وصّلت»).
 * - **D-11 سجلّي:** بطل التقييم، وأجور الشهر بمفاتيح تبديل الفترة،
 *   ومبدّل توصيلاتي/تقييماتي/مبالغ لديك (BalanceRow لكل مشروع).
 * - **D-13 ملفي:** بطل الحالة بأوقف/استأنف الاستقبال، ورأس الملف،
 *   وشارك/اعرض ملفي، وخطوطي وأسعاري وأين أعمل ويوم كامل ومعلوماتي
 *   والإشعارات.
 *
 * القاعدة (9.0): كل شاشات السائق density="large" — لمس 56 وأزرار
 * NextActionCard الكبيرة. كل فعل على حجز بعينه — لا فعل عام.
 */
import {
  AgendaList,
  Button,
  Checkbox,
  ConfirmSheet,
  EntityMark,
  FilterChips,
  HeroSurface,
  IsolatedText,
  KeyValueList,
  Metric,
  MetricSmall,
  Money,
  ObjectRow,
  Section,
  SegmentedControl,
  StatusBadge,
  Surface,
  Well,
  TextField,
} from '@micro/ds';
import type { SegmentOption } from '@micro/ds';
import { useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { moneyText } from '../parts';
import {
  bookingNumber,
  driverNumber,
  resolveTimes,
} from '../../data/bookings';
import type { Booking } from '../../data/bookings';
import { dateDisplay, time12 } from '../../format';
import {
  BookingRowView,
  needsDriverUpdate,
  codNetOf,
  driverPhoto,
  liveDriver,
  agendaDayLabel,
  RatingDisplay,
} from '../../delivery/parts';
import { SIM_DRIVER_ID } from '../../delivery/reducer';
import { PROJECTS } from '../../data';
import { driverBookingSearchText } from '../barSearch';
import { arabicCount } from '../../lib/arabicCount';

/** حجوزات السائق الحي (D-1042 عمر الزعبي). */
export function driverBookings(state: ReturnType<typeof useSim>): Booking[] {
  return state.bookings.filter((b) => b.driverId === SIM_DRIVER_ID);
}

/* ── 9.0 الشريط المثبت أول المحتوى ───────────────────────────────────── */

export function DriverPinnedBanner() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const driver = liveDriver(state.bookingDrivers, SIM_DRIVER_ID);
  if (!driver || driver.status !== 'paused') return null;
  return (
    <div className="sim-driver-pinned">
      <p>أوقفت استقبال الطلبات، فلا تظهر في الدليل.</p>
      <Button variant="secondary" size="sm" onPress={() => dispatch({ type: 'driver/toggleReceiving' })}>
        استأنف الاستقبال
      </Button>
    </div>
  );
}

/* ── D-05: الطلبات ──────────────────────────────────────────────────── */

export function DriverRequestsScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  // S3 (K1.3، 21.1 عمود السائق): البحث المعتمد من مربع الشريط يفلتر
  //  الطلبات الجديدة وبانتظار الموافقتهم (نص الحجز المشترك — رقمه
  //  أو مشروعه أو مستلمه)؛ البطل وأفعاله فوق الفلترة كالعادة.
  const searchQuery = state.ui.search.trim();
  const mine = driverBookings(state).filter(
    (b) => !searchQuery || driverBookingSearchText(b).includes(searchQuery),
  );
  const requests = mine.filter((b) => b.state === 'awaitingDriver');
  const awaitingApproval = mine.filter((b) => b.state === 'awaitingPriceApproval');
  const paused = liveDriver(state.bookingDrivers, SIM_DRIVER_ID)?.status === 'paused';
  const todayCount = requests.filter((b) => b.deliveryDate.split('T')[0] === '2026-11-27').length;

  // الأقرب أولًا، مجمعة بأيام التوصيل.
  const byDay = new Map<string, Booking[]>();
  for (const b of requests) {
    const day = b.deliveryDate.split('T')[0]!;
    const list = byDay.get(day) ?? [];
    list.push(b);
    byDay.set(day, list);
  }
  const days = [...byDay.entries()].sort(([a], [b]) => a.localeCompare(b));

  // خطة 1.3 (D-05): صف الأفعال بزر واحد «وافق على الكل» حين يوجد أكثر
  // من طلب — يفتح D-07 (ورقة لكل مشروع في يوم، 3.3) على أكبر مجموعة
  // (تعادلاً: اليوم الأقرب). tone="anchor" ينتظر ds-v0.8.0 (†).
  let acceptAllGroup: { day: string; project: string; n: number } | null = null;
  for (const [day, rows] of byDay) {
    const byProject = new Map<string, Booking[]>();
    for (const b of rows) {
      const list = byProject.get(b.project) ?? [];
      list.push(b);
      byProject.set(b.project, list);
    }
    for (const [project, list] of byProject) {
      if (list.length < 2) continue;
      const dayOrder = days.findIndex(([d]) => d === day);
      const better =
        !acceptAllGroup ||
        list.length > acceptAllGroup.n ||
        (list.length === acceptAllGroup.n && dayOrder < days.findIndex(([d]) => d === acceptAllGroup!.day));
      if (better) acceptAllGroup = { day, project, n: list.length };
    }
  }

  return (
    <>
      <DriverPinnedBanner />
      <HeroSurface
        data-section-kind="now"
        data-primary=""
        label="طلبات جديدة"
        value={String(requests.length)}
        direction={
          <span className="sim-hero-delta">
            <span>{todayCount === 0 ? 'لا طلبات لليوم' : todayCount === 1 ? 'منها طلب واحد لليوم' : `منها ${todayCount} طلبات لليوم`}</span>
          </span>
        }
      />
      {/* P6.1 (خطة 1.3 D-05): صف أفعال بزر واحد — «وافق على الكل» حين
          يوجد أكثر من طلب (بلا أزرار داخل رؤوس المجموعات — الفعل نفسه
          في مكان واحد). زر secondary عادي؛ anchor† ينتظر ds-v0.8.0. */}
      {acceptAllGroup ? (
        <div className="sim-actions-row" role="group" aria-label="إجراءات الطلبات">
          <Button
            variant="secondary"
            size="sm"
            mode="canvas"
            onPress={() =>
              dispatch({ type: 'ui/openSheet', id: `acceptAll:${acceptAllGroup!.day}:${acceptAllGroup!.project}` })
            }
          >
            وافق على الكل
          </Button>
        </div>
      ) : null}
      {requests.length === 0 ? (
        <div className="sim-delivery-empty">
          <p>{paused ? 'أوقفت استقبال الطلبات، فلا تظهر في الدليل.' : 'لا توجد طلبات جديدة.'}</p>
          {paused ? (
            <Button variant="secondary" onPress={() => dispatch({ type: 'driver/toggleReceiving' })}>
              استأنف الاستقبال
            </Button>
          ) : null}
        </div>
      ) : (
        <AgendaList
          mark={false}
          items={days.map(([day, rows]) => ({
            label: agendaDayLabel(day),
            rows: [
              // مجموعة المشروع: رأس باسمه وعدد طلباته ثم صفوف الطلبات —
              // رأس المجموعة صف ObjectRow بلا ضغط، وطلباته تحته.
              ...(() => {
                const byProject = new Map<string, Booking[]>();
                for (const b of rows) {
                  const list = byProject.get(b.project) ?? [];
                  list.push(b);
                  byProject.set(b.project, list);
                }
                return [...byProject.entries()].flatMap(([project, list]) => [
                  {
                    label: PROJECTS.find((p) => p.id === project)?.name ?? project,
                    time: arabicCount(list.length, { one: 'طلب', two: 'طلبان', few: 'طلبات', many: 'طلبًا' }),
                    // خطة 1.3: رأس المجموعة بلا ضغط — «وافق على الكل»
                    // في صف الأفعال وحده تحت البطل.
                  },
                  ...list.map((b) => ({
                    label: bookingNumber(b.id),
                    // عيب جولة التصليح 7ج: كل الأوقات 12 ساعة بـ ص/م — لا 07:30 خام.
                    time: time12(
                      (b.pickup ? resolveTimes(b).pickup! : resolveTimes(b).arrivalStart).split('T')[1]!,
                    )!,
                    onPress: () => {
                      dispatch({ type: 'delivery/openBooking', id: b.id });
                      dispatch({ type: 'ui/navigate', screen: 'driverBooking', kind: 'forward' });
                    },
                  })),
                ]);
              })(),
            ],
          }))}
          initialDate={days[0]?.[0]}
        />
      )}
      {awaitingApproval.length ? (
        <Section label="بانتظار موافقتهم على السعر" caption={String(awaitingApproval.length)}>
          <Surface>
          {/* L4/P1 (الفحص 6): الصفوف داخل سطح. */}
          <div className="sim-rows">
            {awaitingApproval.map((b) => (
              <BookingRowView
                key={b.id}
                b={b}
                viewer="driver"
                drivers={state.bookingDrivers}
                onPress={() => {
                  dispatch({ type: 'delivery/openBooking', id: b.id });
                  dispatch({ type: 'ui/navigate', screen: 'driverBooking', kind: 'forward' });
                }}
              />
            ))}
          </div>
          </Surface>
        </Section>
      ) : null}
    </>
  );
}

/* ── D-08: عملي ─────────────────────────────────────────────────────── */

const WORK_STATES = ['confirmed', 'withDriver', 'failed', 'awaitingPriceApproval', 'withAdmin'];

export function DriverWorkScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  // S3 (K1.3، 21.1 عمود السائق): البحث المعتمد يفلتر حجوزات العمل
  //  (النص المشترك نفسه) — «مضى وقتها» والأيام كلها بعده.
  const searchQuery = state.ui.search.trim();
  const mine = driverBookings(state)
    .filter((b) => WORK_STATES.includes(b.state))
    .filter((b) => !searchQuery || driverBookingSearchText(b).includes(searchQuery));
  const [needsOnly, setNeedsOnly] = useState(false);
  const needsUpdateCount = mine.filter((b) => needsDriverUpdate(b)).length;
  const today = mine.filter((b) => b.deliveryDate.split('T')[0] === '2026-11-27');

  const firstPickup = today
    .filter((b) => b.pickup)
    .map((b) => b.pickup!)
    .sort()[0];
  // VISUAL-TRACKER #3 — ر4.4: بعد «أرسل للمالك» كان زر «بدّل إلى المالك»
  // في شريط المطوّر المخفي، فلا يكمل المستخدم الرحلة. صفٌّ ظاهر في «عملي»
  // كان يحمل التبديل حين يكون المقترح مفتوحًا — **القرار 73هـ حذفه من
  // هنا** (السائق لا يخرج من دوره من داخل «عملي»): تبديل الواجهة يبقى
  // مدخله لوحة الحساب وحدها. الصف أعلاه صار عرض حالة بلا تبديل.
  const openProposal = state.deliveries.find((d) => d.status === 'failed' && !d.issueClosed);
  // VISUAL-TRACKER #3 — ر4.4: التوصيل الجاري ت3 لم يكن له مدخل في واجهة
  // السائق (الوصول الوحيد لورقة التوصيل كان من بطاقة المالك)، فلا يستطيع
  // السائق الوصول إلى «لم أستطع التسليم». صف ظاهر في «عملي» يفتح الورقة
  // بنفسها (driverView) فيكمل الرحلة.
  const activeDeliveries = state.deliveries.filter(
    (d) => d.status === 'inProgress' && d.driver === 'عمر الزعبي',
  );

  // الحجز يظهر في يومي الجلب والتسليم إن اختلفا (ر-س4).
  const entries = new Map<string, Booking[]>();
  for (const b of mine) {
    if (needsOnly && !needsDriverUpdate(b)) continue;
    const t = resolveTimes(b);
    if (b.pickup) {
      const day = b.pickup.split('T')[0]!;
      entries.set(day, [...(entries.get(day) ?? []), b]);
    }
    const arrivalDay = t.arrivalStart.split('T')[0]!;
    if (!b.pickup || arrivalDay !== b.pickup.split('T')[0]) {
      entries.set(arrivalDay, [...(entries.get(arrivalDay) ?? []), b]);
    }
  }
  const days = [...entries.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([day, rows]) => ({ day, rows: rows.sort((a, b) => (a.pickup ?? a.readyFrom).localeCompare(b.pickup ?? b.readyFrom)) }));

  return (
    <>
      <HeroSurface
        data-section-kind="now"
        data-primary=""
        label="عمل اليوم"
        value={String(today.length)}
        direction={
          <span className="sim-hero-delta">
            <span>
              {today.length === 0
                ? 'لا عمل اليوم'
                : firstPickup
                  ? /* R3/الفحص 21: وقت أول جلب معزول LTR (direction عقدة
                     React في HeroSurface). */
                    <IsolatedText text={`أول جلب ${time12(firstPickup.split('T')[1])}`} />
                  : 'لا جلب اليوم'}
            </span>
          </span>
        }
      />
      {activeDeliveries.length ? (
        <Section label="توصيل جارٍ">
          <Surface>
            {activeDeliveries.map((d) => (
              <ObjectRow
                key={d.id}
                label={`توصيل ${d.from} ← ${d.to}`}
                caption={`${dateDisplay(d.date) ?? d.date} · ${d.time}`}
                onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${d.id}` })}
              />
            ))}
          </Surface>
        </Section>
      ) : null}
      {openProposal ? (
        /* القرار 73هـ: الصف يعرض حالة المقترح بلا تبديل دور — السائق
            يبقى في سياقه، والانتقال إلى واجهة المالك من لوحة الحساب. */
        <Section label="مقترح تعذّر">
          <Surface>
            <ObjectRow
              label="مقترحك ينتظر موافقة صاحب المشروع"
              caption="يظهر الرد في إشعاراتك"
              trailing={<StatusBadge tone="waiting" label="بانتظار" />}
            />
          </Surface>
        </Section>
      ) : null}
      {needsUpdateCount ? (
        <FilterChips
          leading={[{ value: 'needs', label: `تحتاج تحديثًا (${needsUpdateCount})` }]}
          value={needsOnly ? ['needs'] : []}
          onChange={(v) => setNeedsOnly(v.includes('needs'))}
          label="فلتر العمل"
        />
      ) : null}
      {mine.length === 0 ? (
        <div className="sim-delivery-empty">
          <p>لا يوجد عمل مؤكد لديك.</p>
          <p className="sim-delivery-empty__line">تظهر الطلبات الجديدة في «الطلبات».</p>
        </div>
      ) : (
        <>
          {needsUpdateCount && !needsOnly ? (
            <Section label="مضى وقتها" caption={String(needsUpdateCount)}>
              <Surface>
              {/* L4/P1 (الفحص 6): الصفوف داخل سطح. */}
              <div className="sim-rows">
                {mine
                  .filter((b) => needsDriverUpdate(b))
                  .map((b) => (
                    <BookingRowView
                      key={b.id}
                      b={b}
                      viewer="driver"
                      drivers={state.bookingDrivers}
                      attention
                      action={driverRowAction(b, dispatch)}
                      onPress={() => {
                        dispatch({ type: 'delivery/openBooking', id: b.id });
                        dispatch({ type: 'ui/navigate', screen: 'driverBooking', kind: 'forward' });
                      }}
                    />
                  ))}
              </div>
              </Surface>
            </Section>
          ) : null}
          {days.map(({ day, rows }) => (
            <Section key={day} label={agendaDayLabel(day)}>
              <Surface>
              {/* L4/P1 (الفحص 6): الصفوف داخل سطح. */}
              <div className="sim-rows">
                {rows.map((b) => (
                  <BookingRowView
                    key={`${b.id}-${day}`}
                    b={b}
                    viewer="driver"
                    drivers={state.bookingDrivers}
                    action={driverRowAction(b, dispatch)}
                    onPress={() => {
                      dispatch({ type: 'delivery/openBooking', id: b.id });
                      dispatch({ type: 'ui/navigate', screen: 'driverBooking', kind: 'forward' });
                    }}
                  />
                ))}
              </div>
              </Surface>
            </Section>
          ))}
        </>
      )}
    </>
  );
}

/** زر الإجراء التالي في صف D-08 (س3/س5): استلمت أو وصّلت. */
function driverRowAction(b: Booking, dispatch: ReturnType<typeof useSimDispatch>) {
  if (b.state === 'confirmed') {
    return {
      label: b.kind === 'fullDay' ? 'بدأت' : 'استلمت',
      onPress: () => dispatch({ type: 'ui/openSheet', id: `pickup:${b.id}` }),
    };
  }
  if (b.state === 'withDriver') {
    return {
      label: b.kind === 'fullDay' ? 'أنهيت' : 'وصّلت',
      onPress: () => dispatch({ type: 'ui/openSheet', id: `deliver:${b.id}` }),
    };
  }
  return undefined;
}

/* ── D-11: سجلّي ────────────────────────────────────────────────────── */

export function DriverLogScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const mine = driverBookings(state);
  const driver = liveDriver(state.bookingDrivers, SIM_DRIVER_ID);
  const [part, setPart] = useState<'deliveries' | 'ratings' | 'balances'>('deliveries');
  // الملحق ب (سجلّي): رقائق الحالة تحت المبدّل صارت خلية «الحالة ▾» في
  // سطر النتيجة — صف أدوات واحد (المبدّل لأجزاء السجل صحيح كما هو).
  const [statusFilter, setStatusFilter] = useState('الكل');
  const [feePeriod, setFeePeriod] = useState<'month' | 'prevMonth' | 'all'>('month');
  // S3 (K1.3، 21.1 عمود السائق): البحث المعتمد يفلتر الأجزاء الثلاثة
  //  (النص المشترك نفسه — توصيلاتي وتقييماتي ومبالغ لديك).
  const searchQuery = state.ui.search.trim();
  const searched = mine.filter(
    (b) => !searchQuery || driverBookingSearchText(b).includes(searchQuery),
  );

  const finished = searched.filter((b) => ['done', 'notDone', 'cancelled', 'declined', 'expired'].includes(b.state));
  const filtered = finished.filter((b) => {
    if (statusFilter === 'الكل') return true;
    if (statusFilter === 'مكتمل') return b.state === 'done';
    if (statusFilter === 'لم يكتمل') return b.state === 'notDone';
    if (statusFilter === 'ملغى') return b.state === 'cancelled';
    return true;
  });

  const rated = searched.filter((b) => b.events.rating);
  const codPending = searched.filter((b) => codNetOf(b) !== null && codNetOf(b)! > 0);
  const codTotal = codPending.reduce((s, b) => s + (codNetOf(b) ?? 0), 0);

  // الأجور المسجّلة في الحجوزات المكتملة بفترتها.
  const feeOf = (b: Booking) => b.offeredPrice ?? b.expectedPrice ?? 0;
  const inPeriod = (b: Booking) => {
    const at = b.events.closedAt ?? b.events.deliveredAt ?? '';
    if (feePeriod === 'month') return at.startsWith('2026-11');
    if (feePeriod === 'prevMonth') return at.startsWith('2026-10');
    return true;
  };
  const fees = mine.filter((b) => b.state === 'done' && inPeriod(b)).reduce((s, b) => s + feeOf(b), 0);
  const feeLabel = feePeriod === 'month' ? 'أجوري هذا الشهر' : feePeriod === 'prevMonth' ? 'أجوري الشهر الماضي' : 'أجوري منذ البداية';

  const parts: readonly SegmentOption[] = [
    { value: 'deliveries', label: 'توصيلاتي' },
    { value: 'ratings', label: 'تقييماتي' },
    { value: 'balances', label: 'مبالغ لديك' },
  ];

  return (
    <>
      <HeroSurface
        data-section-kind="now"
        data-primary=""
        label="تقييمك"
        value={driver && !('isNew' in driver.rating) ? driver.rating.value.toFixed(1) : '—'}
        direction={
          <span className="sim-hero-delta">
            <span>
              {driver && !('isNew' in driver.rating)
                ? `من ${driver.rating.count} تقييماً · ${driver.rating.deliveries} توصيلة`
                : 'سائق جديد'}
            </span>
          </span>
        }
      />
      <Surface>
        {/* R4-20/R2-B7: بطاقة الأجور كانت زرًّا خفيًا يقلب الفترة بلا
            هيئة — الفترة صارت مبدّلًا صريحًا (SegmentedControl) فوق
            القيمة، فالقابلية معلنة والقيمة تتبدل أمام العين. */}
        <SegmentedControl
          leading={[
            { value: 'month', label: 'هذا الشهر' },
            { value: 'prevMonth', label: 'الشهر الماضي' },
            { value: 'all', label: 'الكل' },
          ]}
          value={feePeriod}
          onChange={(v) => setFeePeriod(v as typeof feePeriod)}
          label="فترة أجوري"
        />
        <MetricSmall size="sm" label={feeLabel} value={moneyText(fees)} trailing="د" />
        <p className="sim-delivery-empty__line">الأجور المسجّلة في الحجوزات المكتملة. الدفع يتم خارج التطبيق.</p>
      </Surface>
      <SegmentedControl leading={parts} value={part} onChange={(v) => setPart(v as typeof part)} label="أجزاء سجلّي" />
      {part === 'deliveries' ? (
        <>
          {/* سطر النتيجة: العدد وخلية «الحالة ▾» (الملحق ب) — المبدّل فوقه
              هو صف الأدوات الوحيد في الشاشة. */}
          <div className="sim-result-line" role="status" aria-live="polite">
            <p className="sim-result-line__count">
              {filtered.length === 0
                ? 'لا توصيلات'
                : filtered.length === 1
                  ? 'توصيلة واحدة'
                  : filtered.length === 2
                    ? 'توصيلتان'
                    : `${filtered.length} توصيلات`}
            </p>
            <FilterChips leading={[]}
              layout="cells"
              cells={[
                {
                  value: statusFilter !== 'الكل' ? `status:${statusFilter}` : 'status',
                  label: 'الحالة',
                  selectedLabel: statusFilter !== 'الكل' ? statusFilter : undefined,
                  menu: {
                    clearLabel: 'الكل',
                    options: [
                      { value: 'status:مكتمل', label: 'مكتمل' },
                      { value: 'status:لم يكتمل', label: 'لم يكتمل' },
                      { value: 'status:ملغى', label: 'ملغى' },
                    ],
                  },
                },
              ]}
              value={statusFilter !== 'الكل' ? [`status:${statusFilter}`] : []}
              onChange={(next) => {
                const hit = next.find((x) => x.startsWith('status:'));
                setStatusFilter(hit ? hit.slice('status:'.length) : 'الكل');
              }}
              label="فلتر حالة التوصيلات"
              allLabel="الكل"
            />
          </div>
          {filtered.length === 0 ? (
            <p className="sim-delivery-empty__line">لا توجد توصيلات بعد.</p>
          ) : (
            <Surface>
            {/* L4/P1 (الفحص 6): الصفوف داخل سطح. */}
            <div className="sim-rows">
              {filtered.map((b) => (
                <BookingRowView
                  key={b.id}
                  b={b}
                  viewer="driver"
                  drivers={state.bookingDrivers}
                  onPress={() => {
                    dispatch({ type: 'delivery/openBooking', id: b.id });
                    dispatch({ type: 'ui/navigate', screen: 'driverBooking', kind: 'forward' });
                  }}
                />
              ))}
            </div>
            </Surface>
          )}
        </>
      ) : part === 'ratings' ? (
        rated.length === 0 ? (
          <p className="sim-delivery-empty__line">لا توجد تقييمات بعد.</p>
        ) : (
          <Surface>
          {/* L4/P1 (الفحص 6): الصفوف داخل سطح. */}
          <div className="sim-rows">
            {rated.map((b) => {
              /* D-12 (خطة 1.3): زر نصي «اعترض» يفتح الورقة، وحالات
                 الاعتراض تحت التقييم (قرار 15: يبقى محسوباً حتى القرار). */
              const objection = b.events.rating?.objection;
              return (
                <div key={b.id} className="sim-apply-doc">
                  <ObjectRow
                    label={PROJECTS.find((p) => p.id === b.project)?.name ?? b.project}
                    caption={`الحجز ${bookingNumber(b.id)}${b.events.rating?.note ? ` · ${b.events.rating.note}` : ''}`}
                    trailing={<RatingDisplay value={b.events.rating!.stars} />}
                    onPress={() => {
                      dispatch({ type: 'delivery/openBooking', id: b.id });
                      dispatch({ type: 'ui/navigate', screen: 'driverBooking', kind: 'forward' });
                    }}
                  />
                  {objection === 'pending' ? (
                    <span className="sim-rating-objection">اعترضت، والإدارة ستقرر.</span>
                  ) : objection === 'removed' ? (
                    <span className="sim-rating-objection">أزالته الإدارة من معدّلك.</span>
                  ) : objection === 'kept' ? (
                    <span className="sim-rating-objection">أبقته الإدارة.</span>
                  ) : (
                    <button
                      type="button"
                      className="sim-apply-link"
                      onClick={() => dispatch({ type: 'ui/openSheet', id: `ratingObjection:${b.id}` })}
                    >
                      اعترض
                    </button>
                  )}
                </div>
              );
            })}
          </div>
          </Surface>
        )
      ) : codPending.length === 0 ? (
        <p className="sim-delivery-empty__line">لا توجد لديك مبالغ لأحد.</p>
      ) : (
        <>
          {/* R2-B8: المقياس داخل السطح مع قائمته — لا رقم عارٍ على أرضية
              الشاشة خارج إيقاع البطاقات (L4/P1). */}
          <Surface>
          <Metric label="لدى أصحاب المشاريع" value={moneyText(codTotal)} trailing="د" />
          {/* L4/P1 (الفحص 6): الصفوف داخل سطح. */}
          <div className="sim-rows">
            {codPending.map((b) => (
              <ObjectRow
                key={b.id}
                label={PROJECTS.find((p) => p.id === b.project)?.name ?? b.project}
                caption={`الحجز ${bookingNumber(b.id)}`}
                value={<Money value={moneyText(codNetOf(b)!)} mode="compact" />}
                onPress={() => {
                  dispatch({ type: 'delivery/openBooking', id: b.id });
                  dispatch({ type: 'ui/navigate', screen: 'driverBooking', kind: 'forward' });
                }}
              />
            ))}
          </div>
          </Surface>
        </>
      )}
    </>
  );
}

/* ── D-13: ملفي ─────────────────────────────────────────────────────── */

export function DriverMineScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const driver = liveDriver(state.bookingDrivers, SIM_DRIVER_ID);
  const [confirmPause, setConfirmPause] = useState(false);
  const [fullDayOn, setFullDayOn] = useState(false);
  const [fullDayPrice, setFullDayPrice] = useState('');
  if (!driver) return null;
  const pendingEdit = state.driverProfileEdit;
  const paused = driver.status === 'paused';

  return (
    <>
      <HeroSurface
        data-section-kind="now"
        data-primary=""
        variant="status"
        label="الحالة"
        value={paused ? 'أوقفت الاستقبال' : 'تستقبل الطلبات'}
        direction={
          <span className="sim-hero-delta">
            <button
              type="button"
              className="sim-hero-link"
              onClick={() => (paused ? dispatch({ type: 'driver/toggleReceiving' }) : setConfirmPause(true))}
            >
              {paused ? 'استأنف الاستقبال' : 'أوقف الاستقبال'}
            </button>
          </span>
        }
      />
      {confirmPause ? (
        <ConfirmSheet
          label="هل توقف استقبال الطلبات؟"
          caption="لن تظهر في الدليل، ولن تصلك طلبات جديدة. يمكنك الرد على الطلبات التي وصلتك، ويجب أن تكمل الحجوزات المؤكدة."
          value="أوقف الاستقبال"
          onPress={() => {
            dispatch({ type: 'driver/toggleReceiving' });
            setConfirmPause(false);
          }}
          onDismiss={() => setConfirmPause(false)}
        />
      ) : null}

      {/* رأس الملف (البند 3). */}
      <div className="sim-driverfile-head">
        <EntityMark size="lg" src={driverPhoto(driver)} value={driver.name} />
        <p className="sim-driverfile-name">
          {driver.name} <span className="sim-driverfile-number">{`السائق ${driverNumber(driver.id)}`}</span>
        </p>
        <StatusBadge tone="done" label="مقبول" />
      </div>
      <div className="sim-driverfile-tools">
        <Button variant="secondary" onPress={() => dispatch({ type: 'ui/openSheet', id: 'driverShare' })}>
          شارك ملفي
        </Button>
        <Button
          variant="secondary"
          onPress={() => {
            dispatch({ type: 'delivery/openDriver', id: driver.id });
            dispatch({ type: 'ui/navigate', screen: 'driverFile', kind: 'forward' });
          }}
        >
          اعرض ملفي
        </Button>
      </div>

      {/* خطوطي الثابتة (البند 5) — الضغط يفتح D-15 للتعديل (خطة 1.3). */}
      <Section label="خطوطي الثابتة">
        {driver.routes.length ? (
          driver.routes.map((r, i) => (
            <Surface key={i}>
              <KeyValueList
                items={[
                  { label: 'الأيام', value: r.days },
                  { label: 'المسار', value: `${r.fromGovernorate} ← ${r.toGovernorates}` },
                  { label: 'الجلب', value: r.pickupTime },
                ]}
              />
              <Button
                variant="text"
                onPress={() => dispatch({ type: 'ui/openSheet', id: `driverRoute:${i}` })}
              >
                عدّل الخط
              </Button>
            </Surface>
          ))
        ) : (
          <p className="sim-delivery-empty__line">لا خطوط ثابتة لديك.</p>
        )}
        <Button variant="secondary" onPress={() => dispatch({ type: 'ui/openSheet', id: 'driverRoute' })}>
          أضف خطًا
        </Button>
      </Section>

      {/* أسعاري (البند 6) — من كتاب الأسعار (D-14)، وأول ثلاثة هنا. */}
      <Section label="أسعاري">
        <Well>
          <KeyValueList
            items={[
              ...(state.driverPrices.inside != null
                ? [{ label: `داخل ${driver.home.governorate}`, value: <Money value={moneyText(state.driverPrices.inside)} mode="compact" /> }]
                : []),
              ...state.driverPrices.rows.slice(0, 3).map((r) => ({
                label: `${r.from} ← ${r.to}`,
                value: <Money value={moneyText(r.amount)} mode="compact" />,
              })),
            ]}
          />
        </Well>
        <Button
          variant="text"
          onPress={() => dispatch({ type: 'ui/navigate', screen: 'driverPrices', kind: 'forward' })}
        >
          اعرض كل الأسعار وعدّلها ({state.driverPrices.rows.length})
        </Button>
      </Section>

      {/* أين أعمل (البند 7). */}
      <Section label="أين أعمل">
        <Well>
          <KeyValueList
            items={[
              { label: 'محافظتي', value: `${driver.home.area}، ${driver.home.governorate}` },
              { label: 'أوصّل إلى', value: [...new Set(driver.routes.flatMap((r) => r.toGovernorates.split('،')))].join('، ') || '—' },
            ]}
          />
        </Well>
      </Section>

      {/* يوم كامل (البند 8) — يُطبَّق فورًا على الطلبات الجديدة فقط. */}
      <Section label="يوم كامل">
        <Checkbox
          label="أقبل حجز يوم كامل"
          selected={fullDayOn}
          onChange={setFullDayOn}
        />
        {fullDayOn ? (
          <TextField label="سعر اليوم" value={fullDayPrice} onChange={setFullDayPrice} caption="بالدنانير." />
        ) : null}
        <p className="sim-delivery-empty__line">يُطبَّق التعديل على الطلبات الجديدة فقط.</p>
      </Section>

      {/* معلوماتي (البند 9) — التعديل يذهب إلى الإدارة (D-16، خطة 1.3). */}
      <Section label="معلوماتي">
        <p className="sim-form-section__caption">التعديل هنا يذهب إلى الإدارة لمراجعته.</p>
        {pendingEdit ? (
          <StatusBadge label="بانتظار المراجعة" tone="info" />
        ) : null}
        <Well>
          <KeyValueList
            items={[
              { label: 'الاسم', value: pendingEdit?.name ?? driver.name },
              { label: 'الهاتف', value: pendingEdit?.phone ?? driver.phone },
              { label: 'نوع السيارة', value: pendingEdit?.vehicleKind ?? driver.vehicle.kind },
              { label: 'رقم اللوحة', value: pendingEdit?.plate ?? driver.plate },
            ]}
          />
        </Well>
        <Button
          variant="secondary"
          onPress={() => dispatch({ type: 'ui/navigate', screen: 'driverEdit', kind: 'forward' })}
        >
          عدّل معلوماتي
        </Button>
      </Section>

      {/* الإشعارات (البند 10). */}
      <Section label="الإشعارات">
        <Well>
          <KeyValueList items={[{ label: 'الحالة', value: 'تعمل' }]} />
        </Well>
        <Button variant="secondary" onPress={() => dispatch({ type: 'ui/openSheet', id: 'driverNotifyTest' })}>
          جرّب الإشعار
        </Button>
      </Section>
    </>
  );
}
