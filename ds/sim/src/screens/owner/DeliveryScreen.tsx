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
  AgendaList,
  Button,
  Disclosure,
  DriverCard,
  DriverIcon,
  EntityMark,
  FilterChips,
  InlineBanner,
  ObjectRow,
  PlusIcon,
  QuickActions,
  Section,
  StatusBadge,
  Surface,
} from '@micro/ds';
import { useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { ContextBarShell } from '../parts';
import { SearchNextHost } from '../search/SearchNext';
import { bookingSearchText } from '../barSearch';
import { bookingNumber, directoryDrivers, driverNumber, resolveTimes } from '../../data/bookings';
import { arabicCount } from '../../lib/arabicCount';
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
  driversMatchesWord,
} from '../../delivery/parts';
import { useDecisionToast } from '../../delivery/decisionToast';
import { draftFromBooking, draftFromOrder } from '../../delivery/drafts';
import type { DeliveryFilters, DeliveryUiState } from '../../delivery/types';
import { GOVERNORATES, WEEK_DAYS, VEHICLE_TYPES } from '../../delivery/types';

/** فلاتر نشطة (المطبقة) — لعدّ «امسح الكل» (فلترين فأكثر). */
function activeFilters(f: DeliveryFilters): string[] {
  const out: string[] = [];
  if (f.from) out.push('from');
  if (f.to) out.push('to');
  if (f.day) out.push('day');
  if (f.vehicle) out.push('vehicle');
  if (f.favoritesOnly) out.push('favorites');
  return out;
}

/** هل يطابق السائق فلتر المحافظة (القواعد — 3.1): محافظته أو خطوطه —
 *  يشاركه O-02 في عدّ النتيجة الحية داخل الورقة. */
export function driverMatchesFilters(d: BookingDriver, f: DeliveryFilters): boolean {
  if (f.from && d.home.governorate !== f.from && !d.routes.some((r) => r.fromGovernorate === f.from)) return false;
  if (f.to && d.home.governorate !== f.to && !d.routes.some((r) => r.toGovernorates.includes(f.to))) return false;
  if (f.day && !d.routes.some((r) => r.days.includes(f.day))) return false;
  if (f.vehicle && d.vehicle.kind !== f.vehicle) return false;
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
  const needs = needsDecisionRows(
    state.bookings.filter((b) => b.project === state.project),
    state.bookingDrivers,
  );
  const upcomingCount = state.bookings.filter(
    (b) => b.project === state.project && ['awaitingDriver', 'awaitingPriceApproval', 'confirmed', 'withDriver', 'failed', 'delivered', 'withAdmin'].includes(b.state) && b.deliveryDate.split('T')[0]! >= '2026-11-27',
  ).length;

  /* ب2 (الملحق ب): «حجوزاتي» الشاشة الأولى لتبويب «التوصيل» — المبدّل
     «السائقون / حجوزاتي» حُذف، والدليل شاشة فرعية تفتح من البلاطة. */
  return (
    /* الجزء 2 (البحث الجديد — أمر المالك 27/12): المضيف يرسم الشكل
       القائم نفسه خلف SEARCH_NEXT_READY=false، وPageSearch عند فتحه —
       الشريط الرئيسي انتقل إلى المضيف (سطر الربط هذا وحده). */
    <SearchNextHost screen="delivery">
      <div className="sim-screen__body">
        <MyBookings needs={needs} upcomingCount={upcomingCount} />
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
  const matched = directory.filter((d) => driverMatchesFilters(d, filters));
  const hasRouteOrDay = Boolean(filters.from || filters.to || filters.day);
  const active = activeFilters(filters);

  /* ب1/ب5/ب6 (الملحق ب): أربع خلايا ثابتة — قيمة كل خلية قيمةُ خيارها
     المختار (عقد FilterChips cells: الخيار يكتب قيمته في مصفوفة
     القيم، ومفتاح الخلية الثابت عند الفراغ) والمسح من أول خيار
     («أي…») في القائمة. القوائم: المحافظات 13 خياراً ومحافظة المشروع
     ثانية بشرح «محافظة مشروعك»، واليوم 8 خيارات مفردة، والسيارة 7
     بخيار يحمل «ما تحمله». */
  const projectGov = 'عمّان';
  const govMenuOptions = (prefix: string) =>
    GOVERNORATES.flatMap((g) =>
      g === projectGov
        ? [{ value: `${prefix}:عمّان`, label: g, caption: 'محافظة مشروعك' }]
        : [{ value: `${prefix}:${g}`, label: g }],
    );
  const dayMenuOptions = WEEK_DAYS.map((d, i) => ({
    value: `day:${d}`,
    label: d,
    ...(i === 0 ? { caption: 'غداً' } : {}),
    ...(i === 6 ? { caption: 'اليوم' } : {}),
  }));
  const carMenuOptions = VEHICLE_TYPES.map((v) => ({
    value: `car:${v.kind}`,
    label: v.kind,
    caption: v.carries,
  }));

  const cells = [
    {
      value: filters.from ? `from:${filters.from}` : 'from',
      label: 'من',
      selectedLabel: filters.from || undefined,
      menu: { clearLabel: 'أي محافظة', options: govMenuOptions('from') },
    },
    {
      value: filters.to ? `to:${filters.to}` : 'to',
      label: 'إلى',
      selectedLabel: filters.to || undefined,
      menu: { clearLabel: 'أي محافظة', options: govMenuOptions('to') },
    },
    {
      value: filters.day ? `day:${filters.day}` : 'day',
      label: 'اليوم',
      selectedLabel: filters.day || undefined,
      menu: { clearLabel: 'أي يوم', options: dayMenuOptions },
    },
    {
      value: filters.vehicle ? `car:${filters.vehicle}` : 'car',
      label: 'السيارة',
      selectedLabel: filters.vehicle || undefined,
      menu: { clearLabel: 'أي نوع', options: carMenuOptions },
    },
  ];

  const appliedValues = [
    filters.from ? `from:${filters.from}` : null,
    filters.to ? `to:${filters.to}` : null,
    filters.day ? `day:${filters.day}` : null,
    filters.vehicle ? `car:${filters.vehicle}` : null,
  ].filter((x): x is string => x !== null);

  const onCellsChange = (next: string[]) => {
    const patch: Partial<DeliveryFilters> = { from: '', to: '', day: '', vehicle: '' };
    for (const item of next) {
      if (item.startsWith('from:')) patch.from = item.slice('from:'.length);
      else if (item.startsWith('to:')) patch.to = item.slice('to:'.length);
      else if (item.startsWith('day:')) patch.day = item.slice('day:'.length);
      else if (item.startsWith('car:')) patch.vehicle = item.slice('car:'.length);
    }
    dispatch({ type: 'delivery/filters', patch });
  };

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

  const noDriversAtAll = directory.length === 0;

  return (
    <>
      {/* وضع الاختيار: لافتة سياق تسمي من أجله، وإلغاؤه بنقرة. */}
      {selection ? <SelectionBanner selection={selection} /> : null}
      {suspended ? (
        <InlineBanner tone="waiting" label="أُوقف حجز التوصيل لمشروعك: مراجعة بيانات المشروع." />
      ) : null}
      {/* ب1 (1أ): صف الخلايا وحده — يلتصق تحت الشريط عند التمرير كما
          اليوم (P8 البند 1). كل خلية تفتح قائمتها وحدها (الفحص 46). */}
      <div className="sim-delivery-cells">
        <FilterChips
          leading={[]}
          layout="cells"
          cells={cells}
          value={appliedValues}
          onChange={onCellsChange}
          label="فلاتر الدليل"
          allLabel="الكل"
        />
      </div>
      {/* سطر النتيجة (ب1): «{N} سائقاً · امسح الكل» (فلترين فأكثر) —
          صيغة العدد الموحدة للدليلين (سائق واحد/سائقان/N سائقين)،
          و«المفضلون» رقاقة تبديل في نهايته (التشغيل والإطفاء ليس خلية)،
          والعدد منطقة حية مهذّبة (1ج). */}
      <div className="sim-result-line" role="status" aria-live="polite">
        <p className="sim-result-line__count">
          {noDriversAtAll ? 'لا سائقون' : driversMatchesWord(matched.length)}
        </p>
        {active.length >= 2 ? (
          <Button variant="text" size="sm" onPress={() => dispatch({ type: 'delivery/filtersClear' })}>
            امسح الكل
          </Button>
        ) : null}
        {/* 1ج (الجزء 3، بند 2): رقاقة «المفضلون» من المكتبة — رقاقة
            تبديل واحدة (on/off بعلامة Check، القلب في نصها)؛ الصنف
            الخام sim-fav-toggle حُذف. */}
        <FilterChips
          label="المفضلون"
          leading={[{ value: 'favorites', label: '♡ المفضلون' }]}
          value={filters.favoritesOnly ? ['favorites'] : []}
          onChange={(values) =>
            dispatch({ type: 'delivery/filters', patch: { favoritesOnly: values.includes('favorites') } })
          }
        />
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
      meta={`${d.vehicle.kind} · ${d.home.area} · ${'isNew' in d.rating ? 'سائق جديد' : `${d.rating.deliveries} توصيلة`}`}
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
            if (f.day) dispatch({ type: 'delivery/filters', patch: { day: '' } });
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
  // S3 (K1.3، 21.1 «حجوزاتي»): البحث المعتمد من مربع الشريط يفلتر
  //  الحجوزات (رقم الحجز والسائق والوجهة — النص المشترك نفسه)؛ والبطل
  //  وأفعاله فوق الفلترة كالعادة.
  const searchQuery = state.ui.search.trim();
  const mine = state.bookings
    .filter((b) => b.project === state.project)
    .filter((b) => !searchQuery || bookingSearchText(b, state).includes(searchQuery));
  const [finishedOpen, setFinishedOpen] = useState(false);
  // قرار 34: «كل شيء سليم» و«استلمت» فوريتان، وبعدهما Toast «تراجع».
  const decision = useDecisionToast();

  const past = pastOpenBookings(mine);
  const days = upcomingDays(mine);
  const finished = finishedBookings(mine);
  const needsIds = new Set(needs.map((n) => n.bookingId));

  /* R2-A5 (قرار المنسّق): صياغة العدد بالدالة المشتركة — «حجز قادم
     واحد»، و«حجزان قادمان»، و«3 حجوزات قادمة»، و«11 حجزاً قادماً»
     (كانت 11+ تُجمع خطأً «11 حجوزات قادمة»). */
  const upcomingWord =
    upcomingCount === 0
      ? 'لا حجوزات قادمة'
      : arabicCount(
          upcomingCount,
          { one: 'حجز', two: 'حجزان', few: 'حجوزات', many: 'حجزاً' },
          { one: 'قادم', two: 'قادمان', few: 'قادمة', many: 'قادماً' },
        );

  if (mine.length === 0) {
    return (
      <div className="sim-delivery-empty">
        <p>لا توجد حجوزات. اختر سائقاً واحجز أول توصيلة.</p>
        <Button
          variant="secondary"
          onPress={() => dispatch({ type: 'ui/navigate', screen: 'driverDirectory', kind: 'forward' })}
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
      {/* ملاحظة المالك على 0.17.5 + د.1 (75هـ): سطر الملخص (L6) سطر
          واحد مرتب بدرجة الملخص المعتمدة type.label (14/20 — لا درجة
          بطل ولا body 16 الذي لفّه سطرين): النقطة، ثم العدد، ثم
          الكلمة، ثم «·» ثم القادمة. بلا Surface ولا شارة — سطر نصي
          خفيف على الأرضية، والقرارات تحته مباشرة (القرار 37 يسقط
          بزوال البطل). الاسم الكامل للقارئ عبر الروبان اللفظي p. */}
      <p
        className="sim-delivery-summary"
        data-section-kind="now"
        data-ds-signal-line="l6-delivery"
        data-primary=""
        aria-label={`ملخص التوصيل: ${arabicCount(needs.length, { one: 'حجز', two: 'حجزان', few: 'حجوزات', many: 'حجزاً' }, { one: 'بانتظار قرارك', two: 'بانتظار قرارك', few: 'بانتظار قرارك', many: 'بانتظار قرارك' })}${upcomingWord}`}
      >
        <span className="sim-today-dot" aria-hidden="true" />
        {arabicCount(needs.length, { one: 'حجز', two: 'حجزان', few: 'حجوزات', many: 'حجزاً' }, { one: 'بانتظار قرارك', two: 'بانتظار قرارك', few: 'بانتظار قرارك', many: 'بانتظار قرارك' })}
        {' · '}
        <span className="sim-delivery-summary__next">{upcomingWord}</span>
      </p>
      {/* ب2 (الملحق ب): أفعال التوصيل QuickActions grid من 3 — «احجز
          توصيلاً» أولًا (يفتح الدليل لاختيار سائق)، و«دليل السائقين»
          بأيقونة driver† بلا شارة (العدد في سطر الملخص)، و«مبالغ
          لدى السائقين» بلاطة دائمة. القرار 37 (featured/anchor) يسقط
          بزوال البطل (د.1) — البلاطات الثلاث متساوية. الحجز معطّل حين
          الإيقاف، وبلاطة المبالغ تعمل دائماً. */}
      <QuickActions
        layout="grid"
        label="إجراءات التوصيل"
        items={[
          { value: 'book', label: 'احجز توصيلاً', icon: <PlusIcon />, disabled: suspended },
          { value: 'directory', label: 'دليل السائقين', icon: <DriverIcon /> },
          { value: 'balances', label: 'مبالغ لدى السائقين' },
        ]}
        onPress={(value) => {
          if (value === 'balances') {
            dispatch({ type: 'ui/navigate', screen: 'balances', kind: 'forward' });
          } else {
            // الحجز والدليل وجهة واحدة: الدليل — اختيار السائق يفتح النموذج.
            dispatch({ type: 'ui/navigate', screen: 'driverDirectory', kind: 'forward' });
          }
        }}
      />

      {/* رأس القسم (R2-A4 = R4-10، ود.1): التسمية وحدها — العدد في سطر
          الملخص فوقه، فلا يتكرر الرقم نفسه مرتين في أول الشاشة. */}
      {needs.length ? (
        <Section
          label="بانتظار قرارك"
          data-section-kind="needs-you"
        >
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
          <Surface>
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

      <Section label="القادمة" data-section-kind="upcoming">
        {days.length === 0 ? (
          <p className="sim-delivery-empty__line">لا توجد حجوزات قادمة.</p>
        ) : (
          <AgendaList
          mark={false}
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
            highlight="اليوم"
          />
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
  /* فاصل قوائم التوصيل (الجزء 1 بند 2): الصف هو ObjectRow نفسه بلا غلاف
   * sim-needs-row — الغلاف كان يحجب علامة data-ds-row عن تجاور الصفوف
   * فيبطل فاصل المكتبة (78ج)، وزر الفعل المباشر انتقل إلى trailing
   * العمود الأخير — عقد المكتبة نفسه لزر جانبي في صف (conf95 ب1:
   * منطقة الصف زر داخلي شفاف والزر الجانبي شقيق له، لا زر داخل زر)،
   * كما في زر «دفعت» في مواعيد الدفع. */
  const trailing = isRatingRow
    ? <StatusBadge tone="info" label="قيّم التوصيل" />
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
