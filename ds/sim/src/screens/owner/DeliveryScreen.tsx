/**
 * DeliveryScreen — «التوصيل» للمالك (المجموعة 4، مواصفة 3.3):
 *
 * - **O-01 دليل السائقين:** شاشة تصفح (لا HeroSurface ولا إجراءات —
 *   MAIN-SCREENS 1.2)، والمبدّل «السائقون / حجوزاتي» بعرض المحتوى وشارة
 *   عدد بنغمة waiting لما ينتظر قرارك، وصف الفلاتر (من/إلى/اليوم/
 *   السيارة/المفضلون) و«امسح الكل» عند فلترين، وسطر النتيجة، وشبكة
 *   DriverCard بعمودين (واحد بخط 200%)، وعناوين الخطوط حسب الفلاتر،
 *   وبطاقة «هل تعمل سائقاً؟» آخر القائمة، وحالات الفراغ الأربع بنصوصها.
 * - **O-09 حجوزاتي:** بطل «بانتظار قرارك» (عدد، بلا خط صغير) والسطر
 *   الثالث «N حجوزات قادمة»، وزوج «احجز توصيلاً» (يفتح الدليل)، وقسم
 *   «بانتظار قرارك» بصفوف القرار وأزرارها المباشرة (وافق/كل شيء سليم/
 *   استلمت) وصف التقييم بنجومه، و«القادمة» أجندة بتاريخ التوصيل وكل صف
 *   BookingRow بنقطة الانتباه، و«مضى يومها» فوق اليوم، و«المنتهية»
 *   إفصاحًا.
 *
 * الأفعال كلها عبر المخفّض (انتقالات 4.5) — لا منطق محلي للحالة.
 */
import {
  AgendaList,
  Button,
  Disclosure,
  DriverCard,
  EntityMark,
  FilterChips,
  HeroSurface,
  InlineBanner,
  ObjectRow,
  PlusIcon,
  RatingStars,
  Section,
  SegmentedControl,
  Surface,
} from '@micro/ds';
import type { SegmentOption } from '@micro/ds';
import { useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { ContextBarShell } from '../parts';
import { SCREEN_NAMES } from '../../texts';
import { bookingNumber, directoryDrivers, driverNumber, resolveTimes } from '../../data/bookings';
import { time12 } from '../../format';
import type { BookingDriver } from '../../data/bookings';
import {
  driverPhoto,
  liveDriver,
  needsDecisionRows,
  finishedBookings,
  pastOpenBookings,
  upcomingDays,
  agendaDayLabel,
  BookingRowView,
  needsDecisionKind,
  driversMatchesWord,
} from '../../delivery/parts';
import { useDecisionToast } from '../../delivery/decisionToast';
import { draftFromBooking, draftFromOrder } from '../../delivery/drafts';
import type { DeliveryFilters, DeliveryUiState } from '../../delivery/types';

/** فلاتر نشطة (المحددة) — مفاتيح الرقائق. */
function activeFilters(f: DeliveryFilters): string[] {
  const out: string[] = [];
  if (f.from) out.push('from');
  if (f.to) out.push('to');
  if (f.day.length) out.push('day');
  if (f.vehicle) out.push('vehicle');
  if (f.favoritesOnly) out.push('favorites');
  return out;
}

/** هل يطابق السائق فلتر المحافظة (القواعد — 3.1): محافظته أو خطوطه —
 *  يشاركه O-02 في عدّ النتيجة الحية داخل الورقة. */
export function driverMatchesFilters(d: BookingDriver, f: DeliveryFilters): boolean {
  if (f.from && d.home.governorate !== f.from && !d.routes.some((r) => r.fromGovernorate === f.from)) return false;
  if (f.to && d.home.governorate !== f.to && !d.routes.some((r) => r.toGovernorates.includes(f.to))) return false;
  if (f.day.length && !f.day.some((day) => d.routes.some((r) => r.days.includes(day)))) return false;
  if (f.vehicle && d.vehicle.kind !== f.vehicle) return false;
  if (f.favoritesOnly && !d.favorite) return false;
  return true;
}

/** كلمة «اليوم» في العناوين: يوم واحد باسمه، وأكثر من يوم بصيغة
 *  الجمع (O-02 صار اختياراً متعدداً — خطة 1.2). */
function dayWord(f: DeliveryFilters): string {
  return f.day.length === 1 ? f.day[0]! : `${f.day.length} أيام`;
}

/** مستوى الخط للسائق مع فلتر طريق/يوم (عناوين الأقسام — O-01 البند 6). */
function routeLevel(d: BookingDriver, f: DeliveryFilters): 1 | 2 | 3 {
  const routeMatches =
    (f.from || f.to
      ? d.routes.some(
          (r) =>
            (!f.from || r.fromGovernorate === f.from) &&
            (!f.to || r.toGovernorates.includes(f.to)),
        )
      : false) || (!f.to && d.home.governorate === f.from);
  if (!routeMatches) return 3;
  if (f.day.length)
    return f.day.some((day) => d.routes.some((r) => r.days.includes(day))) ? 1 : 2;
  if (f.from || f.to) return 1;
  return 3;
}

export function DeliveryScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const { delivery } = state;

  const needs = needsDecisionRows(
    state.bookings.filter((b) => b.project === state.project),
    state.bookingDrivers,
  );
  const upcomingCount = state.bookings.filter(
    (b) => b.project === state.project && ['awaitingDriver', 'awaitingPriceApproval', 'confirmed', 'withDriver', 'failed', 'delivered', 'withAdmin'].includes(b.state) && b.deliveryDate.split('T')[0]! >= '2026-11-27',
  ).length;

  const segments: readonly SegmentOption[] = [
    { value: 'drivers', label: 'السائقون' },
    { value: 'bookings', label: 'حجوزاتي' },
  ];

  return (
    <div className="sim-screen" data-sim-screen-body="delivery">
      <ContextBarShell variant="main" />
      <div className="sim-screen__body">
        <h1 className="sim-screen__h1">{SCREEN_NAMES.delivery}</h1>
        {/* O-01 البند 3: المبدّل بعرض المحتوى، وشارة العدد داخل جزء
            «حجوزاتي» (SegmentedControl بلا شارات بعد — العدد في عنوان
            القسم نفسه، والفتح على «السائقون»). */}
        {/* ل1 (خطة 1.1 O-01): صف أدوات واحد — المبدّل والرقائق كتلة
            واحدة بفجوة أدوات (8) لا فاصل قسمين (32)، والرقائق تلتصق
            تحته عند التمرير (ب8). المبدّل وحده في صفه في «حجوزاتي». */}
        {delivery.segment === 'drivers' ? (
          <div className="sim-delivery-tools">
            <SegmentedControl
              leading={segments}
              value={delivery.segment}
              onChange={(v) => dispatch({ type: 'delivery/segment', segment: v as 'drivers' | 'bookings' })}
              label="أجزاء التوصيل"
            />
            <DriversDirectory />
          </div>
        ) : (
          <>
            <SegmentedControl
              leading={segments}
              value={delivery.segment}
              onChange={(v) => dispatch({ type: 'delivery/segment', segment: v as 'drivers' | 'bookings' })}
              label="أجزاء التوصيل"
            />
            <MyBookings needs={needs} upcomingCount={upcomingCount} />
          </>
        )}
      </div>
    </div>
  );
}

/* ── O-01: دليل السائقين ─────────────────────────────────────────────── */

function DriversDirectory() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const filters = state.delivery.filters;
  const selection = state.delivery.selection;
  // ر-أ7: مفتاح المحاكاة أو إيقاف الإدارة الحقيقي من A-15.
  const suspended = state.toggles.deliverySuspended || state.admin.suspendedProjects.includes(state.project);

  const directory = directoryDrivers([...state.bookingDrivers]);
  const matched = directory.filter((d) => driverMatchesFilters(d, filters));
  const hasRouteOrDay = Boolean(filters.from || filters.to || filters.day.length);
  const active = activeFilters(filters);

  const chips: Array<{ value: string; label: string }> = [
    { value: 'from', label: filters.from ? `من: ${filters.from}` : 'من: أي محافظة' },
    { value: 'to', label: filters.to ? `إلى: ${filters.to}` : 'إلى: أي محافظة' },
    {
      value: 'day',
      label: filters.day.length
        ? `اليوم: ${filters.day.length === 1 ? filters.day[0] : `${filters.day.length} أيام`}`
        : 'اليوم: أي يوم',
    },
    { value: 'vehicle', label: filters.vehicle ? `السيارة: ${filters.vehicle}` : 'السيارة: أي نوع' },
    { value: 'favorites', label: 'المفضلون' },
  ];

  const onChange = (next: string[]) => {
    const added = next.find((v) => !active.includes(v));
    if (added === 'favorites') {
      dispatch({ type: 'delivery/filters', patch: { favoritesOnly: !filters.favoritesOnly } });
      return;
    }
    if (added) {
      // الفلتر يفتح ورقته (O-02) — قيمة واحدة لفلتر واحد.
      dispatch({ type: 'delivery/filterSheet', which: added as 'from' | 'to' | 'day' | 'vehicle' });
      return;
    }
    // إزالة رقاقة محددة = إزالة فلترها.
    const removed = active.find((v) => !next.includes(v));
    if (removed === 'favorites') dispatch({ type: 'delivery/filters', patch: { favoritesOnly: false } });
    else if (removed)
      dispatch({
        type: 'delivery/filters',
        patch: { [removed]: removed === 'day' ? [] : '' } as Partial<DeliveryFilters>,
      });
  };

  // التجميع بعناوين الخطوط مع فلتر طريق أو يوم (البند 6).
  const groups: Array<{ title: string | null; drivers: BookingDriver[] }> = (() => {
    if (!hasRouteOrDay) return [{ title: null, drivers: matched }];
    if (filters.day.length && !filters.from && !filters.to) {
      return [
        { title: `لهم خطاً في ${dayWord(filters)}`, drivers: matched.filter((d) => routeLevel(d, filters) === 1) },
        { title: 'سائقون آخرون', drivers: matched.filter((d) => routeLevel(d, filters) !== 1) },
      ].filter((g) => g.drivers.length);
    }
    return [
      filters.day.length
        ? { title: `لهم خطاً في ${dayWord(filters)} على هذا الطريق`, drivers: matched.filter((d) => routeLevel(d, filters) === 1) }
        : { title: 'لهم خط على هذا الطريق', drivers: matched.filter((d) => routeLevel(d, filters) === 1) },
      filters.day.length
        ? { title: `لهم خطاً على هذا الطريق في يوم من ${dayWord(filters)}`, drivers: matched.filter((d) => routeLevel(d, filters) === 2) }
        : null,
      { title: 'يوصّلون على هذا الطريق', drivers: matched.filter((d) => routeLevel(d, filters) === 3) },
    ]
      .filter((g): g is { title: string; drivers: BookingDriver[] } => g !== null && g.drivers.length > 0);
  })();

  const noDriversAtAll = directory.length === 0;

  return (
    <>
      {/* وضع الاختيار: لافتة سياق تسمي من أجله، وإلغاؤه بنقرة. */}
      {selection ? <SelectionBanner selection={selection} /> : null}
      {suspended ? (
        <InlineBanner tone="waiting" label="أُوقف حجز التوصيل لمشروعك: مراجعة بيانات المشروع." />
      ) : null}
      <div className="sim-delivery-filters">
        <div className="sim-delivery-filters__row">
          {/* FilterChips الحقيقية — المحدد نصه القيمة وإزالته ✕. */}
          <FilterChips leading={chips} value={active} onChange={onChange} label="فلاتر الدليل" />
          {active.length >= 2 ? (
            <Button variant="text" size="sm" onPress={() => dispatch({ type: 'delivery/filtersClear' })}>
              امسح الكل
            </Button>
          ) : null}
        </div>
        {/* سطر النتيجة (البند 5) — عيب جولة التصليح 7: صيغة العدد
            الموحدة للدليلين (سائق واحد/سائقان/N سائقين) لا «2 سائقين
            يطابقان»، ودليل الزائر يستعمل الصيغة نفسها. */}
        <p className="sim-delivery-count">
          {noDriversAtAll
            ? 'لا سائقون'
            : `${driversMatchesWord(matched.length)}${hasRouteOrDay && matched.length ? '، أولاً من لهم خط على هذا الطريق.' : '.'}`}
        </p>
      </div>

      {matched.length === 0 ? (
        <EmptyFilters />
      ) : (
        groups.map((g) =>
          // بلا فلاتر: بلا عناوين (البند 6) — الشبكة مباشرة.
          g.title ? (
            <Section key={g.title} label={g.title}>
              <div className="sim-delivery-grid">
                {g.drivers.map((d) => (
                  <DriverCardOf key={d.id} d={d} dayFilter={filters.day} selection={selection} />
                ))}
              </div>
            </Section>
          ) : (
            <div key="all" className="sim-delivery-grid">
              {g.drivers.map((d) => (
                <DriverCardOf key={d.id} d={d} dayFilter={filters.day} selection={selection} />
              ))}
            </div>
          ),
        )

      )}

      {/* آخر القائمة (البند 7): هل تعمل سائقاً؟ */}
      <Surface className="sim-delivery-cta">
        <p>هل تعمل سائقاً؟</p>
        <Button
          variant="text"
          size="sm"
          onPress={() => dispatch({ type: 'ui/openSheet', id: 'driverApply' })}
        >
          قدّم كسائق
        </Button>
      </Surface>
    </>
  );
}



/* ── وضع الاختيار (O-01) — لمن جاء الدليل «أرسل لسائق آخر» (ر-ص5) أو
   O-14 «كل السائقين»: لافتة سياق أعلى الدليل تسمي من أجله الاختيار،
   وبطاقة السائق تختار لا تفتح ملفاً. ── */
function SelectionBanner({ selection }: { selection: NonNullable<DeliveryUiState['selection']> }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  if (selection.kind === 'order') {
    const order = state.orders.find((o) => o.id === selection.id);
    if (!order?.location) return null;
    return (
      <div className="sim-delivery-selection">
        <InlineBanner tone="info" label={`تختار سائقاً لتوصيل الطلب ${order.id} إلى ${order.customer}، ${order.location.area}.`} />
        <Button variant="text" size="sm" onPress={() => dispatch({ type: 'delivery/selection', selection: null })}>
          إلغاء الاختيار
        </Button>
      </div>
    );
  }
  const b = state.bookings.find((x) => x.id === selection.id);
  const driver = b ? liveDriver(state.bookingDrivers, b.driverId) : null;
  const name = b ? (driver?.name ?? driverNumber(b.driverId)) : '';
  return (
    <div className="sim-delivery-selection">
      <InlineBanner tone="info" label={`تختار سائقاً بدلاً عن ${name} للحجز ${bookingNumber(b!.id)}.`} />
      <Button variant="text" size="sm" onPress={() => dispatch({ type: 'delivery/selection', selection: null })}>
        إلغاء الاختيار
      </Button>
    </div>
  );
}

/** الدليل في وضع الاختيار: الضغط على البطاقة يختار السائق (يفتح O-05
 *  معبّأ) ولا يفتح الملف. */
function DriverCardOf({ d, dayFilter, selection }: { d: BookingDriver; dayFilter: readonly string[]; selection: DeliveryUiState['selection'] }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  return (
    <DriverCard
      name={d.name}
      photo={driverPhoto(d)}
      initial={d.name.charAt(0)}
      rating={
        'isNew' in d.rating
          ? { isNew: true }
          : { value: String(d.rating.value.toFixed(1)), count: d.rating.count }
      }
      meta={`${d.vehicle.kind} · ${d.home.area} · ${'isNew' in d.rating ? 'سائق جديد' : `${d.rating.deliveries} توصيلة`}`}
      routeHint={
        dayFilter.length
          ? (() => {
              const day = dayFilter.find((x) => d.routes.some((r) => r.days.includes(x)));
              return day
                ? { day, time: d.routes.find((r) => r.days.includes(day))?.pickupTime ?? '' }
                : undefined;
            })()
          : undefined
      }
      favorite={Boolean(d.favorite)}
      onFavorite={() => dispatch({ type: 'driver/favorite', driverId: d.id })}
      onPress={() => {
        if (!selection) {
          dispatch({ type: 'delivery/openDriver', id: d.id });
          dispatch({ type: 'ui/navigate', screen: 'driverFile', kind: 'forward' });
          return;
        }
        if (selection.kind === 'order') {
          // O-14: الاسم والعنوان من الطلب فقط — لا مبلغ (§0.6).
          const order = state.orders.find((o) => o.id === selection.id);
          if (!order?.location) return;
          dispatch({ type: 'delivery/editOf', bookingId: null });
          dispatch({ type: 'delivery/selection', selection: null });
          dispatch({
              type: 'delivery/draft',
              draft: draftFromOrder(d.id, order, state.delivery.projectLocations[state.project] ?? null),
            });
          dispatch({ type: 'ui/navigate', screen: 'bookingForm', kind: 'forward' });
          return;
        }
        // «أرسل لسائق آخر» (ر-ص5): التواريخ نفسها وكل شيء، والقديم يُلغى
        // عند إرسال الجديد (editOf).
        const b = state.bookings.find((x) => x.id === selection.id);
        if (!b) return;
        dispatch({ type: 'delivery/editOf', bookingId: b.id });
        dispatch({ type: 'delivery/selection', selection: null });
        dispatch({ type: 'delivery/draft', draft: draftFromBooking(d.id, b) });
        dispatch({ type: 'ui/navigate', screen: 'bookingForm', kind: 'forward' });
      }}
    />
  );
}

/** حالات الفراغ الأربع (O-01 الحالات). */
function EmptyFilters() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const f = state.delivery.filters;
  const directoryEmpty = directoryDrivers([...state.bookingDrivers]).length === 0;
  if (directoryEmpty) {
    return (
      <div className="sim-delivery-empty">
        <p>لا يوجد سائقون معتمدون بعد.</p>
        <Button variant="secondary" onPress={() => dispatch({ type: 'ui/openSheet', id: 'deliveryRoadRequest' })}>
          أريد سائقاً لهذا الطريق
        </Button>
      </div>
    );
  }
  if (f.favoritesOnly && !f.from && !f.to && !f.day && !f.vehicle) {
    return (
      <div className="sim-delivery-empty">
        <p>لا يوجد سائقون في المفضلين. اضغط القلب على أي سائق لحفظه.</p>
        <Button variant="secondary" onPress={() => dispatch({ type: 'delivery/filters', patch: { favoritesOnly: false } })}>
          اعرض كل السائقين
        </Button>
      </div>
    );
  }
  return (
    <div className="sim-delivery-empty">
      <p>لا يوجد سائقون بهذه الفلاتر.</p>
      <div className="sim-delivery-empty__actions">
        <Button
          variant="secondary"
          onPress={() => {
            // أضيق فلتر: اليوم ثم السيارة ثم المفضلون ثم «إلى» ثم «من».
            if (f.day.length) dispatch({ type: 'delivery/filters', patch: { day: [] } });
            else if (f.vehicle) dispatch({ type: 'delivery/filters', patch: { vehicle: '' } });
            else if (f.favoritesOnly) dispatch({ type: 'delivery/filters', patch: { favoritesOnly: false } });
            else if (f.to) dispatch({ type: 'delivery/filters', patch: { to: '' } });
            else if (f.from) dispatch({ type: 'delivery/filters', patch: { from: '' } });
          }}
        >
          أزل فلتر {f.day ? 'اليوم' : f.vehicle ? 'السيارة' : f.favoritesOnly ? 'المفضلون' : f.to ? 'إلى' : 'من'}
        </Button>
        {f.from || f.to ? (
          <Button variant="secondary" onPress={() => dispatch({ type: 'ui/openSheet', id: 'deliveryRoadRequest' })}>
            أريد سائقاً لهذا الطريق
          </Button>
        ) : null}
      </div>
    </div>
  );
}

/* ── O-09: حجوزاتي ───────────────────────────────────────────────────── */

function MyBookings({ needs, upcomingCount }: { needs: ReturnType<typeof needsDecisionRows>; upcomingCount: number }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const suspended = state.toggles.deliverySuspended || state.admin.suspendedProjects.includes(state.project);
  const mine = state.bookings.filter((b) => b.project === state.project);
  const [finishedOpen, setFinishedOpen] = useState(false);
  // قرار 34: «كل شيء سليم» و«استلمت» فوريتان، وبعدهما Toast «تراجع».
  const decision = useDecisionToast();

  const past = pastOpenBookings(mine);
  const days = upcomingDays(mine);
  const finished = finishedBookings(mine);
  const needsIds = new Set(needs.map((n) => n.bookingId));
  const hasCodBalance = mine.some((b) => {
    const kind = needsDecisionKind(b);
    return kind === 'received' || (b.cod?.collectedByDriver && b.cod.driverHandedToOwner && !b.cod.ownerConfirmedHandover);
  });

  const upcomingWord =
    upcomingCount === 0
      ? 'لا حجوزات قادمة'
      : upcomingCount === 1
        ? 'حجز قادم واحد'
        : upcomingCount === 2
          ? 'حجزان قادمان'
          : `${upcomingCount} حجوزات قادمة`;

  if (mine.length === 0) {
    return (
      <div className="sim-delivery-empty">
        <p>لا توجد حجوزات. اختر سائقاً واحجز أول توصيلة.</p>
        <Button
          variant="secondary"
          onPress={() => dispatch({ type: 'delivery/segment', segment: 'drivers' })}
        >
          اعرض السائقين
        </Button>
      </div>
    );
  }

  return (
    <>
      {/* O-16 (3.3 §7.3): إيقاف حجز التوصيل للمشروع — شريط في أول
          المحتوى، وزر الحجز معطل معه (نغمة problem تنتظر المكتبة —
          DIAGNOSIS #54 — فwaiting أقربها اليوم). */}
      {suspended ? (
        <InlineBanner tone="waiting" label="أُوقف حجز التوصيل لمشروعك: مراجعة بيانات المشروع." />
      ) : null}
      <HeroSurface
        data-section-kind="now"
        data-primary=""
        label="بانتظار قرارك"
        value={String(needs.length)}
        direction={<span className="sim-hero-delta"><span>{upcomingWord}</span></span>}
      />
      {/* P6.1 (خطة 1.2 O-09): صف الأفعال تحت البطل — الأول secondary
          tone="anchor" لأن في الشاشة بطلاً (القرار 37)، بأيقونة plus،
          والثاني «مبالغ لدى السائقين» وجهة ثانوية في نهاية الصف حين
          يوجد رصيد. على الأرضية مباشرة ويلتف عند خط 200%. بلا
          QuickActions pair (مهجور — N4). */}
      <div className="sim-actions-row" role="group" aria-label="إجراءات التوصيل">
        <Button
          variant="secondary"
          tone="anchor"
          size="sm"
          mode="canvas"
          leading={<PlusIcon size={20} />}
          disabled={suspended}
          onPress={() => dispatch({ type: 'delivery/segment', segment: 'drivers' })}
        >
          احجز توصيلاً
        </Button>
        {suspended ? (
          <p className="sim-delivery-empty__line">الحجز موقوف الآن.</p>
        ) : null}
        {hasCodBalance ? (
          <Button
            variant="secondary"
            size="sm"
            mode="canvas"
            className="sim-actions-row__end"
            onPress={() => dispatch({ type: 'ui/navigate', screen: 'balances', kind: 'forward' })}
          >
            مبالغ لدى السائقين
          </Button>
        ) : null}
      </div>

      {needs.length ? (
        <Section
          label="بانتظار قرارك"
          caption={String(needs.length)}
          data-section-kind="needs-you"
        >
          <Surface>
            <div className="sim-rows">
              {needs.map((n) => {
                const d = liveDriver(state.bookingDrivers, state.bookings.find((b) => b.id === n.bookingId)!.driverId);
                return (
                  <NeedsRow key={`${n.bookingId}-${n.card}`} row={n} driver={d} decision={decision} />
                );
              })}
            </div>
          </Surface>
        </Section>
      ) : null}

      {past.length ? (
        <Section label="مضى يومها">
          <div className="sim-rows">
            {past.map((b) => (
              <BookingRowView
                key={b.id}
                b={b}
                viewer="owner"
                drivers={state.bookingDrivers}
                attention={needsIds.has(b.id)}
                onPress={() => {
                  dispatch({ type: 'delivery/openBooking', id: b.id });
                  dispatch({ type: 'ui/navigate', screen: 'bookingDetail', kind: 'forward' });
                }}
              />
            ))}
          </div>
        </Section>
      ) : null}

      <Section label="القادمة" data-section-kind="upcoming">
        {days.length === 0 ? (
          <p className="sim-delivery-empty__line">لا توجد حجوزات قادمة.</p>
        ) : (
          <AgendaList
            items={days.map((d) => ({
              label: agendaDayLabel(d.day),
              rows: d.rows.map((b) => ({
                label: liveDriver(state.bookingDrivers, b.driverId)?.name ?? driverNumber(b.driverId),
                caption: bookingNumber(b.id),
                // عيب جولة التصليح 7ج: وقت الأجندة 12 ساعة بـ ص/م — لا 07:30 خام.
                time: time12(
                  (b.pickup ? resolveTimes(b).pickup! : resolveTimes(b).arrivalStart).split('T')[1]!,
                )!,
                onPress: () => {
                  dispatch({ type: 'delivery/openBooking', id: b.id });
                  dispatch({ type: 'ui/navigate', screen: 'bookingDetail', kind: 'forward' });
                },
                ...(needsIds.has(b.id) ? { tone: 'waiting' as const } : {}),
              })),
            }))}
            initialDate="2026-11-27"
          />
        )}
      </Section>

      {finished.length ? (
        <Disclosure label="المنتهية" caption={String(finished.length)} selected={finishedOpen} onChange={setFinishedOpen}>
          {finishedOpen ? (
            <div className="sim-rows">
              {finished.map((b) => (
                <BookingRowView
                  key={b.id}
                  b={b}
                  viewer="owner"
                  drivers={state.bookingDrivers}
                  onPress={() => {
                    dispatch({ type: 'delivery/openBooking', id: b.id });
                    dispatch({ type: 'ui/navigate', screen: 'bookingDetail', kind: 'forward' });
                  }}
                />
              ))}
            </div>
          ) : null}
        </Disclosure>
      ) : null}
      {decision.node}
    </>
  );
}

/** صف قرار واحد (O-09 القسم 4): صورة السائق + الجملة + الزر. قرار 34:
 *  «وافق» يفتح ورقة تأكيد تسمي المبلغ (يُلزم طرفاً آخر — U3)، و«كل
 *  شيء سليم» و«استلمت» فوريان بـToast «تراجع» (يؤكدان ما حدث فعلاً). */
function NeedsRow({ row, driver, decision }: { row: ReturnType<typeof needsDecisionRows>[number]; driver: BookingDriver | null; decision: ReturnType<typeof useDecisionToast> }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const b = state.bookings.find((x) => x.id === row.bookingId)!;
  const name = driver?.name ?? driverNumber(b.driverId);

  const direct = (() => {
    switch (row.action) {
      case 'approve':
        // U3 «يُلزم طرفاً آخر»: ورقة تأكيد تسمي المبلغ (قرار 34) — لا
        // تنفيذ مباشر ولا Toast تراجع مع تأكيد.
        return { label: 'وافق', run: () => dispatch({ type: 'ui/openSheet', id: `approvePrice:${b.id}` }) };
      case 'allFine':
        return { label: 'كل شيء سليم', run: () => decision.fireAllFine(b) };
      case 'received':
        return { label: 'استلمت', run: () => decision.fireReceived(b.id) };
      default:
        return null;
    }
  })();

  // صف التقييم (ص13): النجوم داخل صف قابل للضغط — زر داخل زر ممنوع في
  // HTML، فالصف ObjectRow نفسه يفتح ورقة التقييم (لا حاجة لزر مستقل).
  // عيب جولة التصليح 8: النجوم 14 في نهاية الصف (trailing كما في تقييمات
  // السائق) والسطر يحمل رقم الحجز و«قبل {الوقت}» — لا نجوم مكان السطر
  // فتتطابق الصفوف المتكررة للسائق نفسه.
  const isRatingRow = row.action === null && row.card === 'ص13';
  return (
    <div className="sim-needs-row">
      <ObjectRow
        leading={<EntityMark src={driver ? driverPhoto(driver) : undefined} value={name} />}
        label={row.sentence}
        caption={row.under ?? undefined}
        trailing={isRatingRow ? <RatingStars mode="display" value={0} /> : undefined}
        onPress={() => {
          if (isRatingRow) {
            dispatch({ type: 'ui/openSheet', id: `rate:${b.id}` });
            return;
          }
          dispatch({ type: 'delivery/openBooking', id: b.id });
          dispatch({ type: 'ui/navigate', screen: 'bookingDetail', kind: 'forward' });
        }}
      />
      {direct ? (
        <Button variant="secondary" size="sm" onPress={direct.run}>
          {direct.label}
        </Button>
      ) : row.action === 'show' ? (
        <Button
          variant="secondary"
          size="sm"
          onPress={() => {
            dispatch({ type: 'delivery/openBooking', id: b.id });
            dispatch({ type: 'ui/navigate', screen: 'bookingDetail', kind: 'forward' });
          }}
        >
          اعرض
        </Button>
      ) : null}
    </div>
  );
}
