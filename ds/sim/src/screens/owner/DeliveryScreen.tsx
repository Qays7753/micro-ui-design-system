/**
 * DeliveryScreen — «التوصيل» للمالك (المجموعة 4، مواصفة 3.3):
 *
 * - **O-01 دليل السائقين (ب2، الملحق ب):** شاشة فرعية بلا TabBar —
 *   شريط فرعي بلا بحث، وصف الفلاتر وحدها: أربع خلايا ثابتة (من/إلى/
 *   اليوم/السيارة) بلا تمرير أفقي، كل خلية تفتح قائمتها المنسدلة وحدها
 *   (ب1/ب5: القائمة 13 خياراً للمحافظات و8 للأيام و7 للسيارات،
 *   والاختيار يغلق القائمة ويحدّث النتيجة فوراً)، و«اليوم» اختيار مفرد
 *   (ب6)، وسطر النتيجة «{N} سائقاً · امسح الكل» (فلترين فأكثر) ورقاقة
 *   «المفضلون» تبديلاً في نهايته، وشبكة DriverCard بعمودين (واحد بخط
 *   200%)، وعناوين الخطوط حسب الفلاتر، وبطاقة «هل تعمل سائقاً؟» آخر
 *   القائمة، وحالات الفراغ الأربع بنصوصها. ووضع الاختيار («أرسل لسائق
 *   آخر») الشاشة نفسها والفلاتر تبدأ من طريق الطلب.
 * - **O-09 حجوزاتي (ب2):** الشاشة الأولى لتبويب «التوصيل» — بطل «بانتظار
 *   قرارك» (عدد، بلا خط صغير) والسطر الثالث «N حجوزات قادمة»، وأفعالها
 *   QuickActions grid من 3 («احجز توصيلاً» المميز أولًا و«دليل السائقين»
 *   بأيقونة driver† بلا شارة و«مبالغ لدى السائقين»)، وقسم
 *   «بانتظار قرارك» بصفوف القرار وأزرارها المباشرة (وافق/كل شيء سليم/
 *   استلمت) وصف التقييم بنجومه، و«القادمة» أجندة بتاريخ التوصيل وكل صف
 *   BookingRow بنقطة الانتباه، و«مضى يومها» فوق اليوم، و«المنتهية»
 *   إفصاحًا.
 *
 * الأفعال كلها عبر المخفّض (انتقالات 4.5) — لا منطق محلي للحالة.
 */
import {
  Button,
  Disclosure,
  DriverCard,
  EntityMark,
  EmptyState,
  InlineBanner,
  Money,
  NavDeliveryIcon,
  ObjectRow,
  PickerSteeringIcon,
  Section,
  Surface,
  Tile,
  useAmountVisibility, t } from '@micro/ds';
import { useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { ContextBarShell } from '../parts';
import { SearchNextHost } from '../search/SearchNext';
import { bookingSearchText } from '../barSearch';
import { bookingNumber, directoryDrivers, driverNumber, resolveTimes } from '../../data/bookings';
import { SIM_TODAY } from '../../data';
import { time12 } from '../../format';
import type { Booking, BookingDriver } from '../../data/bookings';
import {
  DeliveryFilterBar,
  DeliveryFiltersPage,
  driverPhoto,
  driversBalances,
  driversCountAfterAt,
  liveDriver,
  needsDecisionRows,
  finishedBookings,
  nextDayIso,
  pastOpenBookings,
  upcomingDays,
  agendaDayLabel,
  BookingRowView,
} from '../../delivery/parts';
import { moneyText } from '../parts';
import { useDecisionToast } from '../../delivery/decisionToast';
import { draftFromBooking, draftFromOrder } from '../../delivery/drafts';
import { FIRST, StageEmptyCard, firstFacts } from './firstProject';
import type { DeliveryFilters, DeliveryUiState } from '../../delivery/types';

/** هل يطابق السائق فلاتر الدليل (القواعد — 3.1 + MICRO-R7 10-search
 *  §4-7): محافظته أو خطوطه، وأكثر من سيارة أي واحدة منها، والتقييم
 *  واحد فقط (والسائق الجديد بلا تقييم لا يظهر معه)، و«له خط ثابت
 *  على الطريق» من خطوطه الموجودة — يشاركه O-02 في عدّ النتيجة الحية
 *  داخل الورقة. */
export function driverMatchesFilters(d: BookingDriver, f: DeliveryFilters): boolean {
  if (f.from && d.home.governorate !== f.from && !d.routes.some((r) => r.fromGovernorate === f.from)) return false;
  if (f.to && d.home.governorate !== f.to && !d.routes.some((r) => r.toGovernorates.includes(f.to))) return false;
  if (f.day && !d.routes.some((r) => r.days.includes(f.day))) return false;
  if (f.vehicle.length && !f.vehicle.includes(d.vehicle.kind)) return false;
  if (f.rating !== null && (!('value' in d.rating) || d.rating.value < f.rating)) return false;
  if (f.fixedRoute && !d.routes.length) return false;
  if (f.favoritesOnly && !d.favorite) return false;
  return true;
}

/** «اليوم» في العناوين: اسم اليوم الواحد (ب6 — اختيار مفرد). */
function dayWord(f: DeliveryFilters): string {
  return f.day;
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
  if (f.day)
    return d.routes.some((r) => r.days.includes(f.day)) ? 1 : 2;
  if (f.from || f.to) return 1;
  return 3;
}

export function DeliveryScreen() {
  const state = useSim();
  const { hidden } = useAmountVisibility();
  const needs = needsDecisionRows(
    state.bookings.filter((b) => b.project === state.project),
    state.bookingDrivers,
    hidden,
  );

  /* ب2 (الملحق ب): «حجوزاتي» الشاشة الأولى لتبويب «التوصيل» — المبدّل
     «السائقون / حجوزاتي» حُذف، والدليل شاشة فرعية تفتح من البلاطة. */
  return (
    /* الجزء 2 (البحث الجديد — أمر المالك 27/12): المضيف يرسم الشكل
       القائم نفسه خلف SEARCH_NEXT_READY=false، وPageSearch عند فتحه —
       الشريط الرئيسي انتقل إلى المضيف (سطر الربط هذا وحده). */
    <SearchNextHost screen="delivery">
      <div className="sim-screen__body">
        <MyBookings needs={needs} />
      </div>
    </SearchNextHost>
  );
}

/** ب2: الدليل شاشة فرعية — شريط فرعي بلا بحث ولا TabBar (L1). */
export function DriverDirectoryScreen() {
  return (
    <div className="sim-screen" data-sim-screen-body="driverDirectory">
      <ContextBarShell backTo="التوصيل" />
      <div className="sim-screen__body">
        <DriversDirectory />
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
  /* MICRO-R7 (10-search §5): الترتيب — الأعلى تقييماً (الافتراضي) أو
     الأكثر توصيلات؛ والسائق الجديد بلا تقييم آخر الترتيب. */
  const matched = directory
    .filter((d) => driverMatchesFilters(d, filters))
    .sort((a, b) => {
      const av = 'value' in a.rating ? a.rating.value : -1;
      const bv = 'value' in b.rating ? b.rating.value : -1;
      const ad = 'value' in a.rating ? a.rating.deliveries : -1;
      const bd = 'value' in b.rating ? b.rating.deliveries : -1;
      return filters.sort === 'rating' ? bv - av : bd - ad;
    });
  const hasRouteOrDay = Boolean(filters.from || filters.to || filters.day);
  /* عدّاد النتيجة الحية بأي فلاتر (الشريط والصفحة يستهلكانه). */
  const matchedOf = (f: DeliveryFilters): number =>
    directory.filter((d) => driverMatchesFilters(d, f)).length;
  const [pageOpen, setPageOpen] = useState(false);

  // التجميع بعناوين الخطوط مع فلتر طريق أو يوم (البند 6).
  const groups: Array<{ title: string | null; drivers: BookingDriver[] }> = (() => {
    if (!hasRouteOrDay) return [{ title: null, drivers: matched }];
    if (filters.day && !filters.from && !filters.to) {
      return [
        { title: `لهم خطاً في ${dayWord(filters)}`, drivers: matched.filter((d) => routeLevel(d, filters) === 1) },
        { title: 'سائقون آخرون', drivers: matched.filter((d) => routeLevel(d, filters) !== 1) },
      ].filter((g) => g.drivers.length);
    }
    return [
      filters.day
        ? { title: `لهم خطاً في ${dayWord(filters)} على هذا الطريق`, drivers: matched.filter((d) => routeLevel(d, filters) === 1) }
        : { title: 'لهم خط على هذا الطريق', drivers: matched.filter((d) => routeLevel(d, filters) === 1) },
      filters.day
        ? { title: `لهم خطاً على هذا الطريق في غير ${dayWord(filters)}`, drivers: matched.filter((d) => routeLevel(d, filters) === 2) }
        : null,
      { title: 'يوصّلون على هذا الطريق', drivers: matched.filter((d) => routeLevel(d, filters) === 3) },
    ]
      .filter((g): g is { title: string; drivers: BookingDriver[] } => g !== null && g.drivers.length > 0);
  })();

  return (
    <>
      {/* وضع الاختيار: لافتة سياق تسمي من أجله، وإلغاؤه بنقرة. */}
      {selection ? <SelectionBanner selection={selection} /> : null}
      {suspended ? (
        <InlineBanner tone="waiting" label="أُوقف حجز التوصيل لمشروعك: مراجعة بيانات المشروع." />
      ) : null}
      {/* MICRO-R7 (10-search §3): «حدّد بحثك» — الشريط وسطر النتيجة
          (صف الخلايا وأوراقه حُذفت من دليل المالك)، وصفحة الخيارات
          الكاملة فوق الدليل لا تغير خلفها شيئاً حتى زرها الثابت. */}
      <DeliveryFilterBar
        filters={filters}
        onPatch={(patch) => dispatch({ type: 'delivery/filters', patch })}
        count={matched.length}
        onOpenPage={() => setPageOpen(true)}
        onSort={() =>
          dispatch({ type: 'delivery/filters', patch: { sort: filters.sort === 'rating' ? 'deliveries' : 'rating' } })
        }
        matchedOf={matchedOf}
      />
      {pageOpen ? (
        <DeliveryFiltersPage
          base={filters}
          matchedOf={matchedOf}
          onApply={(next) => {
            dispatch({ type: 'delivery/filters', patch: next });
            setPageOpen(false);
          }}
          onDismiss={() => setPageOpen(false)}
        />
      ) : null}

      {matched.length === 0 ? (
        <NoResultCard filters={filters} matchedOf={matchedOf} onPatch={(patch) => dispatch({ type: 'delivery/filters', patch })} onClear={() => dispatch({ type: 'delivery/filtersClear' })} />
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

      {/* القرار 73د (R2-A11): بطاقة «هل تعمل سائقاً؟» حُذفت من دليل
          السائقين — دعوة التقدم للمالك تبقى من لوحة الحساب وحدها
          (مسارها هناك لم يتغير). */}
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
function DriverCardOf({ d, dayFilter, selection }: { d: BookingDriver; dayFilter: string; selection: DeliveryUiState['selection'] }) {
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
      /* S07: «بكب · 47 توصيلة» — الصنف والعدد فقط (الاسم الكامل
         للصنف كما MICRO-CARS-1.0). */
      meta={`${d.vehicle.kind} · ${'isNew' in d.rating ? 'سائق جديد' : `${d.rating.deliveries} توصيلة`}`}
      routeHint={
        dayFilter
          ? (() => {
              const day = d.routes.some((r) => r.days.includes(dayFilter)) ? dayFilter : undefined;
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

/** بطاقة اللا نتيجة (10-search L03 — TEXTS): «لا سائق بهذا التحديد»
 *  وجملة السبب، وزر إزالة السبب — والذي يعيد أكثر نتائج عند إزالته
 *  وحده هو السبب (§4-8)، وإن لم ينفع واحد وحده فالزر «امسح الكل». */
function NoResultCard({
  filters,
  matchedOf,
  onPatch,
  onClear,
}: {
  filters: DeliveryFilters;
  matchedOf: (x: DeliveryFilters) => number;
  onPatch: (patch: Partial<DeliveryFilters>) => void;
  onClear: () => void;
}) {
  const state = useSim();
  const dispatch = useSimDispatch();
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
  if (filters.favoritesOnly && !filters.from && !filters.to && !filters.day && !filters.vehicle.length) {
    return (
      <div className="sim-delivery-empty">
        <p>لم تحفظ أي سائق بعد. اضغط علامة الحفظ على صورته.</p>
        <Button variant="secondary" onPress={() => onPatch({ favoritesOnly: false })}>
          اعرض كل السائقين
        </Button>
      </div>
    );
  }
  /* سبب اللاء: إزالة كل اختيار وحده — الأعاد أكثر نتائج هو السبب. */
  const causes: Array<{ label: string; patch: Partial<DeliveryFilters>; next: DeliveryFilters; word: string | null }> = [];
  const base = { ...filters };
  if (filters.from) causes.push({ label: `من ${filters.from}`, patch: { from: '' }, next: { ...base, from: '' }, word: null });
  if (filters.to) causes.push({ label: `إلى ${filters.to}`, patch: { to: '' }, next: { ...base, to: '' }, word: null });
  if (filters.day) causes.push({ label: `يوم ${filters.day}`, patch: { day: '' }, next: { ...base, day: '' }, word: null });
  for (const v of filters.vehicle) {
    causes.push({ label: v, patch: { vehicle: filters.vehicle.filter((x) => x !== v) }, next: { ...base, vehicle: filters.vehicle.filter((x) => x !== v) }, word: v });
  }
  if (filters.rating !== null) causes.push({ label: filters.rating === 4.5 ? '4.5 وأعلى' : '4 وأعلى', patch: { rating: null }, next: { ...base, rating: null }, word: null });
  if (filters.fixedRoute) causes.push({ label: 'له خط ثابت على الطريق', patch: { fixedRoute: false }, next: { ...base, fixedRoute: false }, word: null });
  const best = causes.map((c) => ({ c, n: matchedOf(c.next) })).sort((a, b) => b.n - a.n)[0] ?? null;
  const sentence = best && best.c.word && filters.from
    ? `لا ${best.c.word} تعمل من ${filters.from} الآن.`
    : best
      ? `السبب: ${best.c.label}.`
      : 'لا سائق بهذا التحديد.';
  return (
    <div className="mds-result-none">
      <h2 className="mds-type-title-card">لا سائق بهذا التحديد</h2>
      <p>{sentence}</p>
      {best && best.n > 0 ? (
        <Button variant="primary" onPress={() => onPatch(best.c.patch)}>
          أزل «{best.c.label}»
        </Button>
      ) : (
        <Button variant="primary" onPress={onClear}>
          امسح الكل
        </Button>
      )}
    </div>
  );
}

/* ── O-09: حجوزاتي ───────────────────────────────────────────────────── */

function MyBookings({ needs }: { needs: ReturnType<typeof needsDecisionRows> }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const { hidden } = useAmountVisibility();
  const suspended = state.toggles.deliverySuspended || state.admin.suspendedProjects.includes(state.project);
  // S3 (K1.3، 21.1 «حجوزاتي»): البحث المعتمد من مربع الشريط يفلتر
  //  الحجوزات (رقم الحجز والسائق والوجهة — النص المشترك نفسه)؛
  //  والمربعان وأقسام الشاشة فوق الفلترة كالعادة.
  const searchQuery = state.ui.search.trim();
  const mine = state.bookings
    .filter((b) => b.project === state.project)
    .filter((b) => !searchQuery || bookingSearchText(b, state).includes(searchQuery));
  const [finishedOpen, setFinishedOpen] = useState(false);
  const [showAllUpcoming, setShowAllUpcoming] = useState(false);
  // قرار 34: «تمام» و«استلمت» فوريتان، وبعدهما Toast «تراجع».
  const decision = useDecisionToast();

  const past = pastOpenBookings(mine);
  const days = upcomingDays(mine);
  const finished = finishedBookings(mine);
  const needsIds = new Set(needs.map((n) => n.bookingId));

  /* MICRO-R7 (14-delivery §3/§5): مربعا التوصيل — «احجز توصيلاً» الغامق،
     و«مبالغ عند السائقين» بحساب القسم 5 (المجموع والعدد والمتأخر بعد
     24 ساعة). هذه الفلوس لا تدخل أي رقم في المالية. */
  const balances = driversBalances(mine);
  const withYou = balances.filter((r) => r.net > 0);
  const total = withYou.reduce((s, r) => s + r.net, 0);
  const lateTotal = withYou.reduce((s, r) => s + r.lateNet, 0);

  /* «القادمة» أول ثلاثة ثم «الكل» (14 §3): صف واحد مسطح بوقت الأهم
     تحت المبلغ — إلى أين، ثم السائق ورقم الحجز. */
  const upcomingFlat = days.flatMap((d) => d.rows);
  const shownUpcoming = showAllUpcoming ? upcomingFlat : upcomingFlat.slice(0, 3);

  if (mine.length === 0) {
    /* MICRO-R8 (T01/T02 وN04): مشروع جديد قبل أول حجز — بطاقة «سائقون من
       كل المحافظات» وزرها يفتح دليل السائقين (بلا مربعين: لا رقم قبل
       أول حركة)؛ وبلا مشروع — بطاقة «هنا توصيلات مشروعك» وزرها يفتح
       شاشة اسم المشروع. */
    const facts = firstFacts(state);
    if (facts.stage === 'none' || facts.stage === 'empty') {
      const none = facts.stage === 'none';
      return (
        <>
          {suspended ? (
            <InlineBanner tone="waiting" label="أُوقف حجز التوصيل لمشروعك: مراجعة بيانات المشروع." />
          ) : null}
          <StageEmptyCard
            art="delivery"
            heading={none ? FIRST.noProject.delivery.heading : FIRST.empty.delivery.heading}
            label={none ? FIRST.noProject.delivery.label : FIRST.empty.delivery.label}
            action={none ? FIRST.noProject.create : FIRST.empty.delivery.action}
            onPress={() =>
              dispatch(
                none
                  ? { type: 'ui/navigate', screen: 'quickProject', kind: 'forward' }
                  : { type: 'ui/navigate', screen: 'driverDirectory', kind: 'forward' },
              )
            }
          />
        </>
      );
    }
    /* V03: أول مرة — بلا مبالغ ولا قرارات: المربعان ثم الفراغ. */
    return (
      <>
        {suspended ? (
          <InlineBanner tone="waiting" label="أُوقف حجز التوصيل لمشروعك: مراجعة بيانات المشروع." />
        ) : null}
        <DeliveryTiles
          suspended={suspended}
          hasBalances={false}
          total={0}
          count={0}
          lateTotal={0}
          hidden={hidden}
        />
        <Section label="القادمة" data-section-kind="upcoming">
          <EmptyState icon={<NavDeliveryIcon />} label="لا حجوزات بعد. اختر سائقاً واحجز أول توصيلة." />
        </Section>
      </>
    );
  }

  return (
    <>
      {/* O-16 (3.3 §7.3): إيقاف حجز التوصيل للمشروع — شريط في أول
          المحتوى، ومربع الحجز معطل معه (V07: يبهت ولا يُضغط، ومربع
          المبالغ يعمل دائماً). */}
      {suspended ? (
        <InlineBanner tone="waiting" label="أُوقف حجز التوصيل لمشروعك: مراجعة بيانات المشروع." />
      ) : null}
      <DeliveryTiles
        suspended={suspended}
        hasBalances={withYou.length > 0}
        total={total}
        count={withYou.length}
        lateTotal={lateTotal}
        hidden={hidden}
      />

      {needs.length ? (
        <Section label="بانتظار قرارك" caption={needs.length} data-section-kind="needs-you">
          {/* فاصل قوائم التوصيل (الجزء 1 بند 2): الصفوف أبناء السطح
              مباشرة بلا غلاف sim-rows — فجوة الغلاف الـ12 تفصل الصفوف
              فيفقد الفاصل عقد «الخط الشعري بين كل صفين» (القرار 78ج)،
              وفاصل المكتبة العام يرسمه بين الصفوف المتلاصقة كما في
              «الحركات» بالمالية. */}
          {/* ج1-2 (فحص المنسق): density=list كباقي القوائم — حشوة
              السطح الأفقية صفر فيتسع النص، والفواصل تُرسم بين
              الصفوف (القرار 75أ). */}
          <Surface density="list">
            {needs.map((n) => {
              const d = liveDriver(state.bookingDrivers, state.bookings.find((b) => b.id === n.bookingId)!.driverId);
              return (
                <NeedsRow key={`${n.bookingId}-${n.card}`} row={n} driver={d} decision={decision} />
              );
            })}
          </Surface>
        </Section>
      ) : null}

      {past.length ? (
        <Section label="مضى يومها">
          {/* L4/P1 (الفحص 6): الصفوف داخل سطح — لا صف يتيم خارج Surface.
              وفاصل المكتبة بين الصفوف المتلاصقة (بند 2 من الجزء 1). */}
          <Surface density="list">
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
          </Surface>
        </Section>
      ) : null}

      <Section
        label="القادمة"
        caption={upcomingFlat.length}
        data-section-kind="upcoming"
        {...(upcomingFlat.length > 3 && !showAllUpcoming ? { onPress: () => setShowAllUpcoming(true) } : {})}
      >
        {upcomingFlat.length === 0 ? (
          <p className="sim-delivery-empty__line">لا توجد حجوزات قادمة.</p>
        ) : (
          <Surface density="list">
            {shownUpcoming.map((b) => (
              <UpcomingRow key={b.id} b={b} />
            ))}
          </Surface>
        )}
      </Section>

      {finished.length ? (
        <Disclosure label="المنتهية" caption={String(finished.length)} selected={finishedOpen} onChange={setFinishedOpen}>
          {finishedOpen ? (
            finished.map((b) => (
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
            ))
          ) : null}
        </Disclosure>
      ) : null}
      {decision.node}
    </>
  );
}

/** مربّعا التوصيل (14 §2/§5 — Tile بشكله الثاني): الغامق «احجز
 *  توصيلاً» (معطل عند الإيقاف — V07)، والأبيض بمبلغ المجموع الصحيح
 *  (الفلس إن لم يكن صفراً — whole) وسطر العدد وسطر المتأخر بلون
 *  الانتظار؛ وبلا مبالغ تبقى الكلمة وسطر «لا شيء الآن» (V02)، ومع
 *  الإخفاء «••••» و«فيها متأخر» (V05). */
function DeliveryTiles({
  suspended,
  hasBalances,
  total,
  count,
  lateTotal,
  hidden,
}: {
  suspended: boolean;
  hasBalances: boolean;
  total: number;
  count: number;
  lateTotal: number;
  hidden: boolean;
}) {
  const dispatch = useSimDispatch();
  return (
    <div className="mds-tile-grid sim-delivery-tiles">
      <Tile
        layout="action"
        tone="anchor"
        label="احجز توصيلاً"
        leading={<PickerSteeringIcon size={28} />}
        disabled={suspended}
        onPress={() => dispatch({ type: 'ui/navigate', screen: 'driverDirectory', kind: 'forward' })}
      />
      <Tile
        layout="action"
        label={t('tile.actionBalances')}
        value={
          hasBalances ? (
            <Money size="inherit" whole fils="small" value={moneyText(total)} direction="in" srDebt="forYou" />
          ) : undefined
        }
        trailing={hasBalances ? `عند ${driversCountAfterAt(count)}` : 'لا شيء الآن'}
        status={
          lateTotal > 0 ? (
            hidden ? (
              'فيها متأخر'
            ) : (
              <>
                متأخر <Money size="inherit" whole value={moneyText(lateTotal)} />
              </>
            )
          ) : undefined
        }
        onPress={() => dispatch({ type: 'ui/navigate', screen: 'balances', kind: 'forward' })}
      />
    </div>
  );
}

/** صف «القادمة» (14 §3 — صفوف 06): «إلى أين» عنواناً، والسائق ورقم
 *  الحجز سطراً ثانياً، والمبلغ والوقت في عمود النهاية. */
function UpcomingRow({ b }: { b: Booking }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const driver = liveDriver(state.bookingDrivers, b.driverId);
  const name = driver?.name ?? driverNumber(b.driverId);
  const t = resolveTimes(b);
  const day = b.deliveryDate.split('T')[0]!;
  const clock = time12((b.pickup ?? t.arrivalStart).split('T')[1]!)!;
  /* V01: «غداً 9:00 ص» لغد، و«29/11» للأبعد — واليوم وقته وحده. */
  const when =
    day === SIM_TODAY ? clock : day === nextDayIso(SIM_TODAY) ? `غداً ${clock}` : agendaDayLabel(day);
  return (
    <ObjectRow
      leading={<EntityMark src={driver ? driverPhoto(driver) ?? undefined : undefined} value={name} />}
      label={`إلى ${b.to?.governorate ?? '—'}`}
      caption={`${name}، حجز ${bookingNumber(b.id)}`}
      value={<Money value={moneyText(b.offeredPrice ?? b.expectedPrice ?? 0)} fils="small" direction="in" />}
      trailing={when}
      onPress={() => {
        dispatch({ type: 'delivery/openBooking', id: b.id });
        dispatch({ type: 'ui/navigate', screen: 'bookingDetail', kind: 'forward' });
      }}
    />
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
        /* TEXTS (14-delivery): زر «سلّم … الغرض إلى …» صار «تمام». */
        return { label: 'تمام', run: () => decision.fireAllFine(b) };
      case 'received':
        return { label: 'استلمت', run: () => decision.fireReceived(b.id) };
      default:
        return null;
    }
  })();

  // صف التقييم (ص13): النجوم داخل صف قابل للضغط — زر داخل زر ممنوع في
  // HTML، فالصف ObjectRow نفسه يفتح ورقة التقييم، وزر «قيّم» في طرفه
  // (TEXTS: الزر «قيّم» والسطر «حتى 28/11»).
  const isRatingRow = row.action === null && row.card === 'ص13';
  /* فاصل قوائم التوصيل (الجزء 1 بند 2): الصف هو ObjectRow نفسه بلا غلاف
   * sim-needs-row — الغلاف كان يحجب علامة data-ds-row عن تجاور الصفوف
   * فيبطل فاصل المكتبة (78ج)، وزر الفعل المباشر انتقل إلى trailing
   * العمود الأخير — عقد المكتبة نفسه لزر جانبي في صف (conf95 ب1:
   * منطقة الصف زر داخلي شفاف والزر الجانبي شقيق له، لا زر داخل زر)،
   * كما في زر «دفعت» في مواعيد الدفع. */
  const trailing = isRatingRow
    ? (
      <Button
        variant="secondary"
        size="sm"
        onPress={() => {
          dispatch({ type: 'ui/openSheet', id: `rate:${b.id}` });
        }}
      >
        قيّم
      </Button>
    )
    : direct
      ? <Button variant="secondary" size="sm" onPress={direct.run}>{direct.label}</Button>
      : row.action === 'show'
        ? (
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
        )
        : undefined;
  return (
    <ObjectRow
      /* 13.37: علامة لكل صف (صورة السائق أو حرفه) — لا صفوف بأيقونة
       * مع بلا أيقونة في السطح نفسه. */
      leading={<EntityMark src={driver ? driverPhoto(driver) ?? undefined : undefined} value={name} />}
      label={row.sentence}
      caption={row.under ?? undefined}
      trailing={trailing}
      onPress={() => {
        if (isRatingRow) {
          dispatch({ type: 'ui/openSheet', id: `rate:${b.id}` });
          return;
        }
        dispatch({ type: 'delivery/openBooking', id: b.id });
        dispatch({ type: 'ui/navigate', screen: 'bookingDetail', kind: 'forward' });
      }}
    />
  );
}
