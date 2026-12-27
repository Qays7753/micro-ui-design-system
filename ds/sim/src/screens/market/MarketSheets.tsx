/**
 * S-سوق — أوراق السوق كلها (مواصفة السوق الأجزاء 6 و7): M-05 فلتر واحد
 * (مربعات وعدد وزر «عرض N إعلاناً» — لا تطبيق إلا بالزر)، وM-06 كل
 * الفلاتر (فحص الترتيب ثم مجموعة لكل فلتر، والمفتاحان داخلها بقرار
 * المالك)، وM-07 الترتيب (اختيار واحد يطبق ويغلق)، وM-08 المدينة
 * والمنطقة بثلاثة أوضاع وصفحات داخل الورقة (المدن ثم مناطقها) والبحث
 * أول مدخل، وM-12 طلب الدخول (GoogleSignInSlot)، وM-13 نصيحة الأمان،
 * وM-14 البلاغ (ReportSheet بsuccessMode زر)، وM-15 هل وصلت للمورد،
 * وS-02 التحديث السريع، وS-03 بيانات المورد، وS-04 التوثيق، وS-08
 * الحد أو التكرار، وS-09 تأكيد الإيقاف أو الحذف (ConfirmSheet)،
 * وS-10 أضف لشاشتك، وقائمة ⋮ في التفاصيل، وورقتا اختيار القسم والوحدة.
 */
import {
  ActionBar,
  Button,
  Checkbox,
  Disclosure,
  FilterChips,
  ObjectRow,
  GoogleSignInSlot,
  InlineBanner,
  Radio,
  ReportIcon,
  SearchField,
  ShareIcon,
  Sheet,
  StatusBadge,
  ReportSheet,
  ConfirmSheet,
  TextField,
  AmountField,
  PhotoUploader,
  Toggle,
} from '@micro/ds';
import { useEffect, useMemo, useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { MK, LISTING_STATUS_META, applyMarketFilters, categoryIcon, locationSearchText, normalizeMarketText, unitOfForm } from './marketParts';
import { formatMoney, getMoneyTexts } from '@micro/ds';
import { MARKET_CATEGORIES, marketCategoryById } from '../../data/marketCategories';
import { MARKET_CITIES, MARKET_CITY_NAMES } from '../../data/marketLocations';
import { MARKET_UNITS } from '../../data/marketData';
import type { MarketAvailability, MarketListing } from '../../data/marketTypes';
import type { MarketFilters, MarketState } from '../../state/types';
import { SelectedIcon, ForwardIcon, InfoIcon, InstallIcon, SafetyIcon } from '@micro/ds';

const closeSheet = { type: 'ui/openSheet', id: null } as const;

/* ── صفوف قيم الفلتر (M-05): المربع/الراديو في البداية والقيمة body
 * ثم العدد caption في النهاية، والقيم الصفرية معطلة آخر القائمة —
 * العدد نتائج القيمة وحدها مع فلاتر الشاشة (قرار 8: يتحدث مع كل
 * اختيار). مكون واحد تشترك فيه أوراق M-05 والمجمعات داخل M-06. */
function FilterValueRows({
  rows,
  draft,
  onToggle,
  isRadio,
}: {
  rows: { value: string; label: string; n: number }[];
  draft: readonly string[];
  onToggle: (value: string, next: boolean) => void;
  isRadio?: boolean;
}) {
  if (isRadio) {
    // اختيار واحد (وقت النشر): Radio مكتبية بالعدادات في caption كل
    // خيار (دعائم الخيار لا تحمل خانة نهاية — التعداد يظهر تحت القيمة).
    return (
      <Radio
        label=""
        items={rows.map((r) => ({ value: r.value, label: r.label, caption: `(${r.n})` }))}
        value={draft[0]}
        onChange={(v) => onToggle(v, true)}
      />
    );
  }
  return (
    <>
      {rows.map((r) => (
        // M-05: العدّاد خيار المكتبة في نهاية Checkbox (count) — بلا
        // قواعد يدوية في market.css، والصف بلا حشوة داخلية للورقة.
        <Checkbox
          key={r.value}
          className="sim-filter-check"
          label={r.label}
          count={`(${r.n})`}
          selected={draft.includes(r.value)}
          disabled={r.n === 0}
          onChange={(on) => onToggle(r.value, on)}
        />
      ))}
    </>
  );
}

/** قيم فلتر بعداداتها: القيم الفعالة بترتيبها ثم الصفرية معطلة آخراً. */
function countedFilterValues(
  state: { market: { listings: readonly MarketListing[]; filters: MarketFilters; myArea: MarketState['myArea'] } },
  key: string,
  values: readonly { value: string; label: string }[],
  isRadio: boolean,
): { value: string; label: string; n: number }[] {
  const counted = values.map((v) => ({
    ...v,
    n: applyMarketFilters(
      state.market.listings,
      { ...state.market.filters, [key]: isRadio ? v.value : [v.value] } as typeof state.market.filters,
      state.market.myArea,
    ).length,
  }));
  return [...counted.filter((r) => r.n > 0), ...counted.filter((r) => r.n === 0)];
}

/* ── M-05: ورقة فلتر واحد ── */
function MarketFilterSheet({ id, onDismiss }: { id: string; onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const key = id.split(':')[1] ?? '';
  const labels: Record<string, string> = {
    delivers: MK.filter.delivers,
    payments: MK.filter.payments,
    pricing: MK.filter.pricing,
    condition: MK.filter.condition,
    availability: MK.filter.availability,
    posted: MK.filter.posted,
  };
  const values: Record<string, { value: string; label: string }[]> = {
    delivers: [
      ...(state.market.myArea.city ? [{ value: 'myArea', label: MK.location.myArea(state.market.myArea.city) }] : []),
      ...MARKET_CITY_NAMES.map((c: string) => ({ value: c, label: c })),
    ],
    payments: (['cash', 'cliq', 'credit', 'cheque'] as const).map((p) => ({ value: p, label: MK.payments[p] })),
    pricing: (['fixed', 'tiered', 'startsAt', 'byRequest'] as const).map((p) => ({ value: p, label: MK.pricing[p] })),
    condition: [
      { value: 'new', label: MK.condition.new },
      { value: 'used', label: MK.condition.used },
    ],
    availability: (['available', 'onDemand', 'temporarilyUnavailable', 'busy'] as const).map((a) => ({ value: a, label: MK.availability[a] })),
    posted: [
      { value: 'day', label: MK.postedWithin.day },
      { value: 'week', label: MK.postedWithin.week },
      { value: 'month', label: MK.postedWithin.month },
    ],
  };
  const current = (state.market.filters as unknown as Record<string, unknown>)[key];
  const selected: string[] = Array.isArray(current) ? (current as string[]) : current ? [String(current)] : [];
  const [draft, setDraft] = useState<string[]>(selected);
  const isRadio = key === 'posted';
  // العدادات (قرار 8): نتائج كل قيمة وحدها — والصفرية معطلة آخراً.
  const rows = useMemo(
    () => countedFilterValues(state, key, values[key] ?? [], isRadio),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state.market.listings, state.market.filters, state.market.myArea, key, isRadio],
  );
  const count = useMemo(
    () =>
      applyMarketFilters(
        state.market.listings,
        { ...state.market.filters, [key]: isRadio ? (draft[0] ?? null) : draft } as typeof state.market.filters,
        state.market.myArea,
      ).length,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state.market.listings, state.market.filters, state.market.myArea, key, draft, isRadio],
  );

  return (
    <Sheet label={labels[key] ?? ''} onDismiss={onDismiss} variant="full">
      <div className="sim-sheet-rows">
        <FilterValueRows
          rows={rows}
          draft={draft}
          isRadio={isRadio}
          onToggle={(value, on) => {
            if (isRadio) setDraft([value]);
            else setDraft(on ? [...draft, value] : draft.filter((x) => x !== value));
          }}
        />
      </div>
      <ActionBar
        label={count === 0 ? MK.results.noResultsBtn : MK.results.viewN(count)}
        disabled={count === 0}
        caption={draft.length ? MK.filterSheet.clear : undefined}
        onRetry={draft.length ? () => setDraft([]) : undefined}
        onPress={() => {
          // «عرض N إعلاناً» يطبق ويغلق؛ الإغلاق بغيره لا يطبق (M-05).
          dispatch({
            type: 'market/setFilters',
            patch: { [key]: isRadio ? (draft[0] ?? null) : draft } as never,
          });
          onDismiss();
        }}
      />
    </Sheet>
  );
}

/* ── M-06: كل الفلاتر ── */
/* تصدير للاختبار وحده: مدخل M-06 الوحيد (خلية «كل الفلاتر») لا يظهر
 * في الواجهة الآن (صف فلاتر البند 112 ثلاث خلايا والخلية تطلب أكثر
 * من أربعة) — فتُركّب الورقة مباشرة في market.test ليبقى صفها
 * مفحوصاً حتى يعود مدخلها. */
export function AllFiltersSheet({ onDismiss }: { onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const f = state.market.filters;
  // «الإغلاق بلا ضغط الزر لا يطبّق شيئاً» (M-06): كل شيء مسودة محلية
  // حتى «عرض {N} إعلاناً» — عدا الموقع (ورقة M-08 فوقها تملك تطبيقها).
  const [sort, setSort] = useState(f.sort);
  const [verifiedOnly, setVerifiedOnly] = useState(f.verifiedOnly);
  const [madeInJordan, setMadeInJordan] = useState(f.madeInJordan);
  const [draft, setDraft] = useState({
    delivers: f.delivers,
    payments: f.payments,
    pricing: f.pricing,
    condition: f.condition,
    availability: f.availability,
    postedWithin: f.postedWithin,
  });

  // «صنع في الأردن» في أقسام المنتجات وحدها (3.9 بند 12): في M-03
  // لقسم خدمة تختفي، وفي M-04 (بلا قسم محدد) يظهر — الفلاتر الخاصة
  // بنوع واحد تختفي حين لا تنطبق.
  const cat = f.category ? marketCategoryById(f.category) : undefined;
  const showJordan = cat == null || cat.kind === 'product';

  const merged = useMemo(
    () => ({ ...f, ...draft, sort, verifiedOnly, madeInJordan }),
    [f, draft, sort, verifiedOnly, madeInJordan],
  );
  const count = useMemo(
    () => applyMarketFilters(state.market.listings, merged, state.market.myArea).length,
    [state.market.listings, state.market.myArea, merged],
  );

  const valueLabels: Record<keyof typeof draft, (v: string) => string> = {
    delivers: (v) => (v === 'myArea' && state.market.myArea.city ? MK.location.myArea(state.market.myArea.city) : v),
    payments: (v) => MK.payments[v as keyof typeof MK.payments] ?? v,
    pricing: (v) => MK.pricing[v as keyof typeof MK.pricing] ?? v,
    condition: (v) => MK.condition[v as keyof typeof MK.condition] ?? v,
    availability: (v) => MK.availability[v as keyof typeof MK.availability] ?? v,
    postedWithin: (v) => MK.postedWithin[v as keyof typeof MK.postedWithin] ?? v,
  };
  const groupValues: Record<keyof typeof draft, { value: string; label: string }[]> = {
    delivers: [
      ...(state.market.myArea.city ? [{ value: 'myArea', label: MK.location.myArea(state.market.myArea.city) }] : []),
      ...MARKET_CITY_NAMES.map((c: string) => ({ value: c, label: c })),
    ],
    payments: (['cash', 'cliq', 'credit', 'cheque'] as const).map((p) => ({ value: p, label: MK.payments[p] })),
    pricing: (['fixed', 'tiered', 'startsAt', 'byRequest'] as const).map((p) => ({ value: p, label: MK.pricing[p] })),
    condition: [
      { value: 'new', label: MK.condition.new },
      { value: 'used', label: MK.condition.used },
    ],
    availability: (['available', 'onDemand', 'temporarilyUnavailable', 'busy'] as const).map((a) => ({ value: a, label: MK.availability[a] })),
    postedWithin: [
      { value: 'day', label: MK.postedWithin.day },
      { value: 'week', label: MK.postedWithin.week },
      { value: 'month', label: MK.postedWithin.month },
    ],
  };

  /** مجمع Disclosure (M-06/3): عنوان الفلتر وتحته ملخص المختار، وداخله
   * صفوف M-05 نفسها (مربعات بعدادات والصفرية معطلة آخراً). */
  const group = (key: keyof typeof draft, label: string, isRadio = false) => {
    const current = isRadio ? (draft.postedWithin ? [draft.postedWithin] : []) : (draft[key] as string[]);
    const summary = current.length ? current.map(valueLabels[key]).join('، ') : MK.sub.all;
    return (
      <Disclosure label={label} caption={summary}>
        <div className="sim-sheet-rows">
          <FilterValueRows
            rows={countedFilterValues(state, key, groupValues[key], isRadio)}
            draft={current}
            isRadio={isRadio}
            onToggle={(value, on) =>
              setDraft((d) => {
                if (isRadio) return { ...d, postedWithin: (value as typeof d.postedWithin) ?? null };
                const list = d[key] as string[];
                return { ...d, [key]: on ? [...list, value] : list.filter((x) => x !== value) };
              })
            }
          />
        </div>
      </Disclosure>
    );
  };

  return (
    <Sheet label={MK.filtersAll} onDismiss={onDismiss} variant="full">
      <div className="sim-allfilters">
        <p className="sim-allfilters__group-label">{MK.filter.sort}</p>
        <Radio
          label={MK.filter.sort}
          items={[
            { value: 'newest', label: MK.sort.newest },
            { value: 'nearest', label: MK.sort.nearest },
            { value: 'mostContacted', label: MK.sort.mostContacted },
          ]}
          value={sort}
          onChange={(v) => setSort(v as typeof sort)}
        />
        {/* الموقع: صف بلا Disclosure يفتح M-08 ورقة ثانية فوق هذه (M-06).
            الجرد (الوكيل الخامس): الزر الخام صفُّ ورقةٍ صار ObjectRow —
            نمط 2.2.5 نفسه المعتمد في SortSheet وCategoryPickerSheet.
            تراجع الصفوف (قبل 0.19.0): leading={false} فصف بلا علامة
            ارتفاعه row-plain 56، والملخص والسهم على سطر واحد في trailing
            (القيمة الثانوية بcaption ولون ثانوي كما كانت)، والحاوية سالبة
            الحاشية فنص الصف على حافة عنوان الورقة (القواعد 1-4). */}
        <div className="sim-sheet-object-rows">
          <ObjectRow
            leading={false}
            label={MK.filter.location}
            trailing={
              <span className="sim-sheet-row-end">
                {f.locations.length ? f.locations.map((l) => l.replace(':', '، ')).join('، ') : MK.sub.all}
                <ForwardIcon size={20} />
              </span>
            }
            onPress={() => dispatch({ type: 'ui/openSheet', id: 'market-location:filter' })}
          />
        </div>
        {/* المجمعات بترتيب الصف (3.9): يوصّل إلى ثم طرق الدفع ثم وقت
            النشر ثم البقية بترتيب الجدول. */}
        {group('delivers', MK.filter.delivers)}
        {group('payments', MK.filter.payments)}
        {group('postedWithin', MK.filter.posted, true)}
        {group('pricing', MK.filter.pricing)}
        {group('condition', MK.filter.condition)}
        {group('availability', MK.filter.availability)}
        {/* المفتاحان داخل «كل الفلاتر» (ب3/قرار المالك) — «موثّق فقط»
            بنص المواصفة، و«صنع في الأردن» في أقسام المنتجات وحدها. */}
        <Toggle label={MK.filter.verifiedOnly} selected={verifiedOnly} onChange={setVerifiedOnly} />
        {showJordan ? <Toggle label={MK.filter.jordan} selected={madeInJordan} onChange={setMadeInJordan} /> : null}
      </div>
      <ActionBar
        label={count === 0 ? MK.results.noResultsBtn : MK.results.viewN(count)}
        disabled={count === 0}
        caption={MK.filterSheet.clearAll}
        onRetry={() => {
          dispatch({ type: 'market/clearFilters' });
          setDraft({ delivers: [], payments: [], pricing: [], condition: [], availability: [], postedWithin: null });
          setSort('newest');
          setVerifiedOnly(false);
          setMadeInJordan(false);
        }}
        onPress={() => {
          dispatch({ type: 'market/setFilters', patch: { ...draft, sort, verifiedOnly, madeInJordan } });
          onDismiss();
        }}
      />
    </Sheet>
  );
}

/* ── M-07: الترتيب (ورقة اختيار واحد 2.2.5: صفوف ObjectRow والمختار
 * عليه selected، والضغط يختار ويغلق فوراً بلا زر تطبيق). */
function SortSheet({ onDismiss }: { onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  return (
    <Sheet label={MK.sort.sheetTitle} onDismiss={onDismiss}>
      <div className="sim-rows">
        {(['newest', 'nearest', 'mostContacted'] as const).map((s) => (
          <ObjectRow
            key={s}
            label={MK.sort[s]}
            caption={s === 'nearest' ? (state.market.myArea.city ? MK.sort.nearestCity(state.market.myArea.city) : MK.sort.setAreaFirst) : s === 'mostContacted' ? MK.sort.last30d : undefined}
            selected={state.market.filters.sort === s}
            trailing={state.market.filters.sort === s ? <SelectedIcon size={16} /> : undefined}
            onPress={() => {
              dispatch({ type: 'market/setSort', sort: s });
              onDismiss();
            }}
          />
        ))}
      </div>
    </Sheet>
  );
}

/* ── M-08: المدينة والمنطقة (ثلاثة أوضاع وصفحات وبحث) ── */

/** عدادات الموقع (M-08 filter): نتائج كل مدينة ومنطقة بفلاتر الشاشة
 * كلها عدا فلتر الموقع نفسه — الصفرية تُخفى في المناطق وتُعطّل في المدن. */
function locationCounts(listings: readonly MarketListing[], filters: MarketFilters, myArea: MarketState['myArea']) {
  const base = applyMarketFilters(listings, { ...filters, locations: [] }, myArea);
  const byCity = new Map<string, number>();
  const byArea = new Map<string, number>();
  for (const l of base) {
    byCity.set(l.city, (byCity.get(l.city) ?? 0) + 1);
    byArea.set(`${l.city}:${l.area}`, (byArea.get(`${l.city}:${l.area}`) ?? 0) + 1);
  }
  return { byCity, byArea };
}

/** ملخص المختار من مدينة في صف المدينة (المواصفة M-08/3): «كل المدينة»
 * أو «{N} مناطق» بقواعد العدد. */
function citySelectedSummary(c: string, selected: readonly string[]): string | undefined {
  if (selected.includes(c)) return MK.location.wholeCity(c);
  const n = selected.filter((k) => k.startsWith(`${c}:`)).length;
  if (n === 1) return MK.location.oneArea;
  if (n === 2) return MK.location.twoAreas;
  return n > 0 ? MK.location.nAreas(n) : undefined;
}

/** مناطق مدينة (M-08/4): «الأكثر إعلانات» (8) ثم «كل المناطق» أبجدياً
 * بعناوين حروف — «أخرى» آخرها — والصفرية مخفية ورابط كشفها معطلة. */
function CityAreaRows({
  city,
  counts,
  selected,
  onToggle,
}: {
  city: string;
  counts: { byArea: Map<string, number> };
  selected: readonly string[];
  onToggle: (value: string, next: boolean) => void;
}) {
  const [showZeros, setShowZeros] = useState(false);
  const areas = MARKET_CITIES.find((c) => c.name === city)?.areas ?? [];
  const withN = areas.map((a) => ({ a, n: counts.byArea.get(`${city}:${a}`) ?? 0 }));
  const active = withN.filter((x) => x.n > 0);
  const zeros = withN.filter((x) => x.n === 0);
  // «الأكثر إعلانات»: أكثر 8 مناطق (quality.location-top-areas).
  const top = [...active].sort((x, y) => y.n - x.n).slice(0, 8);
  // «كل المناطق»: أبجدياً بعناوين حروف، و«أخرى» آخرها.
  const alpha = active.filter((x) => x.a !== 'أخرى').sort((x, y) => x.a.localeCompare(y.a, 'ar'));
  const other = active.filter((x) => x.a === 'أخرى');
  const ordered = [...alpha, ...other];
  const letters: { letter: string; rows: typeof ordered }[] = [];
  for (const x of ordered) {
    const letter = x.a.charAt(0);
    const last = letters[letters.length - 1];
    if (last && last.letter === letter) last.rows.push(x);
    else letters.push({ letter, rows: [x] });
  }

  const row = (x: { a: string; n: number }, key: string) => (
    <Checkbox
      key={key}
      className="sim-filter-check"
      label={x.a}
      count={`(${x.n})`}
      selected={selected.includes(`${city}:${x.a}`)}
      onChange={(on) => onToggle(`${city}:${x.a}`, on)}
    />
  );

  return (
    <>
      {top.length > 0 ? (
        <div className="sim-location-section">
          <p className="sim-allfilters__group-label">{MK.location.topAreas}</p>
          {top.map((x) => row(x, `top:${x.a}`))}
        </div>
      ) : null}
      {letters.length > 0 ? (
        <div className="sim-location-section">
          <p className="sim-allfilters__group-label">{MK.location.allAreas}</p>
          {letters.map(({ letter, rows }) => (
            <div key={letter}>
              <p className="sim-location-letter mds-type-caption-strong" aria-hidden="true">{letter}</p>
              {rows.map((x) => row(x, x.a))}
            </div>
          ))}
          {/* الصفرية مخفية — يكشفها الرابط معطلة (M-08/4.4). */}
          {zeros.length > 0 ? (
            showZeros ? (
              zeros.map((x) => (
                <Checkbox
                  key={`zero:${x.a}`}
                  className="sim-filter-check"
                  label={x.a}
                  count="(0)"
                  selected={false}
                  disabled
                />
              ))
            ) : (
              <Button variant="text" size="sm" onPress={() => setShowZeros(true)}>
                {MK.location.showEmpty(zeros.length)}
              </Button>
            )
          ) : null}
        </div>
      ) : null}
    </>
  );
}

function LocationSheet({ id, onDismiss }: { id: string; onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const mode = (id.split(':')[1] ?? 'filter') as 'filter' | 'picker' | 'cities';
  const [city, setCity] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  // picker: المختار الحالي من مسودة المحرر نفسها (city:area) ليُرى عليه selected.
  const [selected, setSelected] = useState<string[]>(
    mode === 'filter'
      ? state.market.filters.locations
      : mode === 'cities'
        ? (state.market.editor?.deliverCities ?? [])
        : state.market.editor?.city && state.market.editor?.area
          ? [`${state.market.editor.city}:${state.market.editor.area}`]
          : [],
  );
  const counts = useMemo(
    () => (mode === 'filter' ? locationCounts(state.market.listings, state.market.filters, state.market.myArea) : null),
    [state.market.listings, state.market.filters, state.market.myArea, mode],
  );

  const results = useMemo(() => {
    const q = normalizeMarketText(query.trim());
    if (!q) return null;
    const out: { city: string; area?: string }[] = [];
    for (const c of MARKET_CITIES) {
      if (locationSearchText(c.name).includes(q)) out.push({ city: c.name });
      for (const a of c.areas) {
        if (locationSearchText(c.name, a).includes(q)) out.push({ city: c.name, area: a });
      }
    }
    return out.slice(0, 30);
  }, [query]);

  /** تعيين قيمة موقع (filter/cities) أو مسحها من المختار. */
  const pickValue = (value: string, next: boolean) => {
    setSelected(next ? [...selected, value] : selected.filter((x) => x !== value));
  };

  const toggle = (c: string, area?: string) => {
    const key = area ? `${c}:${area}` : c;
    if (mode === 'picker') {
      if (area) {
        // M-08 picker: الضغط يختار ويغلق فوراً (المنطقة إلزامية لموقع
        // الإعلان) — يكتب المدينة والمنطقة في مسودة المحرر.
        dispatch({ type: 'market/editorField', patch: { city: c, area } });
        onDismiss();
        return;
      }
      // مدينة بلا منطقة (نتيجة بحث أو صفحة المدن): ينقل إلى مناطقها.
      setSelected([key]);
      setCity(c);
      return;
    }
    if (!area && mode === 'filter') {
      // «كل {المدينة}» (M-08/4.1): تحديده يلغي مناطقها المختارة.
      if (selected.includes(c)) setSelected(selected.filter((x) => x !== c));
      else setSelected([...selected.filter((x) => !x.startsWith(`${c}:`)), c]);
      return;
    }
    pickValue(key, !selected.includes(key));
  };

  const count = useMemo(
    () => (mode === 'filter' ? applyMarketFilters(state.market.listings, { ...state.market.filters, locations: selected }, state.market.myArea).length : selected.length),
    [state.market.listings, state.market.filters, selected, state.market.myArea, mode],
  );

  const apply = () => {
    if (mode === 'filter') dispatch({ type: 'market/setFilters', patch: { locations: selected } });
    else if (mode === 'cities') dispatch({ type: 'market/editorField', patch: { deliverCities: selected } });
    onDismiss();
  };

  // الصفحة الأولى (filter): المدن بترتيبها بعداداتها، والصفرية معطلة آخراً.
  const firstPageCities = useMemo(() => {
    if (mode !== 'filter') return null;
    const list = MARKET_CITY_NAMES.map((c) => ({ city: c, n: counts?.byCity.get(c) ?? 0 }));
    return [...list.filter((x) => x.n > 0), ...list.filter((x) => x.n === 0)];
  }, [mode, counts]);

  return (
    <Sheet label={mode === 'cities' ? MK.filter.delivers : MK.filter.location} onDismiss={onDismiss} variant="full">
      <div className="sim-location">
        <SearchField
          label={city && !results ? MK.location.searchIn(city) : mode === 'cities' ? MK.location.searchCityOnly : MK.location.searchPlaceholder}
          placeholder={city && !results ? MK.location.searchIn(city) : mode === 'cities' ? MK.location.searchCityOnly : MK.location.searchPlaceholder}
          value={query}
          onChange={setQuery}
        />
        {/* سطر المختار رقائق بـ«✕» (2.2.3 — يظهر حين في الاختيار شيء).
            نُقل إلى المكتبة (بند TRANSFER-CLEANUP لرقاقة المختار أُغلق):
            خيار layout="applied" في FilterChips نفسه — الرقاقة تُزال
            بضغطها، والصف يلفّ أسطراً ولا يتمرر، والشكل كما قيس قبل
            النقل وبعده سواء. حاشية الصف من ورقة الموقع نفسها. */}
        {(mode === 'filter' || mode === 'cities') && selected.length > 0 ? (
          <div className="sim-location-selected">
            <FilterChips
              layout="applied"
              label={MK.location.selectedChips}
              leading={selected.map((k) => ({
                value: k,
                label: k.includes(':') ? k.split(':').reverse().join('، ') : k,
              }))}
              value={selected}
              onChange={(next) => setSelected(next)}
            />
          </div>
        ) : null}
        {/* الصفحة الثانية داخلية: زر رجوع الصفحة ثم اسمها (2.1.12) —
            ObjectRow كصف الرجوع (الجرد: نمط صفوف الأوراق 2.2.5) —
            والتراجع: leading={false} وحافة عنوان الورقة. */}
        {city && !results ? (
          <div className="sim-sheet-object-rows">
            <ObjectRow leading={false} label={`← ${city}`} onPress={() => setCity(null)} />
          </div>
        ) : null}
        <div className="sim-sheet-rows">
          {results ? (
            <>
              {results.length === 0 ? <p className="sim-market-count-line">{MK.location.noResults}</p> : (
                /* التراجع: المنطقة body والمدينة caption ثانوي على سطر
                   واحد في trailing كما كانت قبل الجولة (M-08/5)، والمختار
                   بعلامته بعدها، والسطر بلا علامة ارتفاعه 56. */
                <div className="sim-sheet-object-rows">
                  {results.map((r) => (
                    <ObjectRow
                      key={r.area ? `${r.city}:${r.area}` : r.city}
                      leading={false}
                      label={r.area ?? r.city}
                      selected={selected.includes(r.area ? `${r.city}:${r.area}` : r.city)}
                      trailing={
                        <span className="sim-sheet-row-end">
                          {r.area ? r.city : MK.location.cityLabel}
                          {selected.includes(r.area ? `${r.city}:${r.area}` : r.city) ? <SelectedIcon size={16} /> : null}
                        </span>
                      }
                      onPress={() => toggle(r.city, r.area)}
                    />
                  ))}
                </div>
              )}
            </>
          ) : city ? (
            <>
              {/* «كل {المدينة}»: في filter وحدها (تبادل اختيار مناطقها)؛
                  picker موقع الإعلان منطقته إلزامية فلا صف لكل المدينة
                  (المواصفة M-08/4.1). */}
              {mode !== 'picker' ? (
                mode === 'filter' ? (
                  <div className="sim-filter-row">
                    <Checkbox label={MK.location.wholeCity(city)} selected={selected.includes(city)} onChange={() => toggle(city)} />
                  </div>
                ) : (
                  /* الجرد: فرع ميت في البناء الحالي (وضع cities لا يصل إلى
                      صفحة مدينة أبداً — M-08: cities بلا مناطق)؛ حُوّل مع
                      ذلك إلى Checkbox كصورة صفحته الأولى توحيداً للنمط. */
                  <div className="sim-filter-row">
                    <Checkbox label={MK.location.wholeCity(city)} selected={selected.includes(city)} onChange={() => toggle(city)} />
                  </div>
                )
              ) : null}
              {mode === 'filter' ? (
                <CityAreaRows city={city} counts={counts ?? { byArea: new Map() }} selected={selected} onToggle={pickValue} />
              ) : (
                <div className="sim-sheet-object-rows">
                  {(MARKET_CITIES.find((c) => c.name === city)?.areas ?? []).map((a) => (
                    /* الجرد: صفوف مناطق picker صارت ObjectRow — المختار عليه
                        selected وعلامة SelectedIcon (نمط SortSheet، والمواصفة
                        M-08/4: «في picker الاسم، والمختار عليه selected») —
                        والتراجع: leading={false} وحافة عنوان الورقة. */
                    <ObjectRow
                      key={a}
                      leading={false}
                      label={a}
                      selected={selected.includes(`${city}:${a}`)}
                      trailing={mode === 'picker' && selected.includes(`${city}:${a}`) ? <SelectedIcon size={16} /> : undefined}
                      onPress={() => toggle(city, a)}
                    />
                  ))}
                </div>
              )}
            </>
          ) : mode === 'cities' ? (
            <>
              <div className="sim-filter-row">
                <Checkbox label={MK.location.allCities} selected={selected.length === 0} onChange={() => setSelected([])} />
              </div>
              {MARKET_CITY_NAMES.map((c) => (
                <div key={c} className="sim-filter-row">
                  <Checkbox label={c} selected={selected.includes(c)} onChange={(on) => pickValue(c, on)} />
                </div>
              ))}
            </>
          ) : firstPageCities ? (
            /* الجرد: صف المدينة (M-08/3 حرفياً: «الاسم، وتحته caption
                بالمختار منها، والعدد (84)، وforward») — والتراجع: العدد
                بcaption ولون ثانوي مع forward على سطر واحد في trailing
                (كانت قيمة الصف فينزل السهم تحتها)، والصفرية معطلة آخراً
                كما قبل الجولة تماماً (ما كانت تُضغط قبلها ولا بعدها). */
            <div className="sim-sheet-object-rows">
              {firstPageCities.map(({ city: c, n }) => (
                <ObjectRow
                  key={c}
                  leading={false}
                  label={c}
                  caption={citySelectedSummary(c, selected)}
                  trailing={
                    <span className="sim-sheet-row-end">
                      {`(${n})`}
                      <ForwardIcon size={20} />
                    </span>
                  }
                  disabled={n === 0}
                  onPress={() => setCity(c)}
                />
              ))}
            </div>
          ) : (
            <div className="sim-sheet-object-rows">
              {MARKET_CITY_NAMES.map((c) => (
                <ObjectRow key={c} leading={false} label={c} trailing={<ForwardIcon size={20} />} onPress={() => setCity(c)} />
              ))}
            </div>
          )}
        </div>
        {mode === 'picker' ? null : (
          <ActionBar
            label={mode === 'filter' ? (count === 0 ? MK.results.noResultsBtn : MK.results.viewN(count)) : MK.location.apply}
            disabled={mode === 'filter' && count === 0}
            caption={selected.length ? MK.filterSheet.clear : undefined}
            onRetry={selected.length ? () => setSelected([]) : undefined}
            onPress={apply}
          />
        )}
      </div>
    </Sheet>
  );
}

/* ── M-12: طلب الدخول ── */
function LoginSheet({ id, onDismiss }: { id: string; onDismiss: () => void }) {
  const action = id.split(':')[1] ?? 'save';
  const dispatch = useSimDispatch();
  const titles: Record<string, string> = {
    save: MK.login.save,
    call: MK.login.call,
    report: MK.login.report,
    add: MK.login.add,
    mine: MK.login.mine,
    saved: MK.login.saved,
  };
  return (
    <Sheet label={titles[action] ?? MK.login.save} onDismiss={onDismiss}>
      <div className="sim-login-sheet">
        <InfoIcon size={24} />
        <p className="sim-login-sheet__title">{titles[action] ?? MK.login.save}</p>
        <p className="sim-login-sheet__body">{MK.login.body}</p>
        <GoogleSignInSlot size="md" state="idle" />
        <Button variant="primary" onPress={() => { dispatch({ type: 'role/guestLogin' }); onDismiss(); }}>
          تابع
        </Button>
        {/* R4-47: مسار إنشاء الحساب في وجه الدخول نفسه — نمط بوابة دليل
            السائقين (V-03) بالحرف: يفتح «كيف تريد استعمال مايكرو؟» (G-01)
            قبل أي شيء (خطة 1.4)، والورقة تُغلق خلفه. */}
        <Button
          variant="text"
          onPress={() => {
            dispatch({ type: 'ui/navigate', screen: 'usageChoice', kind: 'forward' });
            onDismiss();
          }}
        >
          {MK.login.createAccount}
        </Button>
      </div>
    </Sheet>
  );
}

/* ── M-13: نصيحة الأمان ── */
function SafetySheet({ onDismiss }: { onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  return (
    <Sheet label={MK.safety.title} onDismiss={onDismiss}>
      <div className="sim-login-sheet">
        <SafetyIcon size={24} />
        <p className="sim-login-sheet__title">{MK.safety.title}</p>
        <p className="sim-login-sheet__body">{MK.safety.body}</p>
      </div>
      <ActionBar label={MK.safety.ok} onPress={() => { dispatch({ type: 'market/safetySeen' }); onDismiss(); }} />
    </Sheet>
  );
}

/* ── M-15: هل وصلت للمورد؟ ── */
function ReachedSheet({ onDismiss }: { onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const [no, setNo] = useState(false);
  const [reason, setReason] = useState<string | null>(null);
  // M-15: العنوان تعليقًا تحت السؤال — إعلان آخر تواصل مسجَّل.
  const target = state.market.reachedFor
    ? state.market.listings.find((l) => l.id === state.market.reachedFor)
    : undefined;
  const targetId = target?.id ?? state.ui.openListing ?? '';
  return (
    <Sheet label={MK.reached.title} onDismiss={onDismiss}>
      <div className="sim-login-sheet">
        <p className="sim-login-sheet__title">{MK.reached.title}</p>
        {target ? <p className="sim-market-count-line">{target.title}</p> : null}
        {no ? (
          <>
            <p className="sim-allfilters__group-label">{MK.reached.whatHappened}</p>
            <div className="sim-sheet-object-rows">
              {/* الجرد: صفوف الأسباب صارت ObjectRow — نمط SortSheet نفسه
                  (اختيار واحد بعلامة المختار) — والتراجع: leading={false}
                  (56 بلا علامة) وحافة عنوان الورقة. */}
              {MK.reached.reasons.map((r) => (
                <ObjectRow
                  key={r}
                  leading={false}
                  label={r}
                  selected={reason === r}
                  trailing={reason === r ? <SelectedIcon size={16} /> : undefined}
                  onPress={() => setReason(r)}
                />
              ))}
            </div>
          </>
        ) : null}
        <div className="sim-login-sheet__buttons">
          <Button variant="secondary" onPress={() => { dispatch({ type: 'market/reached', id: targetId, yes: true }); onDismiss(); }}>
            {MK.reached.yes}
          </Button>
          {!no ? (
            <Button variant="secondary" onPress={() => setNo(true)}>
              {MK.reached.no}
            </Button>
          ) : null}
        </div>
      </div>
      {no ? (
        <ActionBar
          label={MK.reached.send}
          disabled={!reason}
          onPress={() => {
            dispatch({ type: 'market/reached', id: targetId, yes: false, reason: reason ?? undefined });
            onDismiss();
          }}
        />
      ) : null}
    </Sheet>
  );
}

/* ── قائمة ⋮ في التفاصيل ── */
function MoreSheet({ id, onDismiss }: { id?: string; onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  // من صف إعلاناتي: الرقم في معرف الورقة؛ ومن تفاصيل الإعلان: الرقم المفتوح
  // (نمط QuickUpdateSheet نفسه — كان يتجاهل رقم الصف فيشارك لا شيء).
  const targetId = id && id.includes(':') ? id.slice('market-more:'.length) : state.ui.openListing;
  const reported = targetId ? state.market.reported.includes(targetId) : false;
  const listing = targetId ? state.market.listings.find((l) => l.id === targetId) : undefined;
  /* شرط «إعلانك» نفسه في كل السوق (البطاقات والتفاصيل بعد رصد
   * المنسق 27/12): supplierId==='aseel' لكل داخل بغير حساب الزائر —
   * فأفعال صاحب الإعلان (أوقف/احذف) لكل صاحب إعلان، لا للمورد وحده. */
  const mine = listing?.supplierId === 'aseel' && !(state.role === 'guest' && !state.buyer);
  const mineMeta = listing ? LISTING_STATUS_META[listing.status] : undefined;
  return (
    <Sheet label={MK.more.options} onDismiss={onDismiss}>
      <div className="sim-sheet-rows">
        {/* الجرد: صفوف ورقة ⋮ صارت ObjectRow (صفوف قائمة الإجراءات —
            23.4/23.24(7)) — والتراجع: leading={false} (56 بلا علامة)
            وحافة عنوان الورقة (الحاوية السالبة تحتضن الصفوف وحدها
            فبقاء ملاحظة «مُبلّغ» على حافة الجسم لا يتزحزح).
            الأيقونتان (رصد المنسق 27/12): المواصفة 2.3.2 تعطي لكل صف
            أيقونته — ‏share = ShareNetwork (ShareIcon) وreport = Flag
            ‏(ReportIcon)، Regular 24. */}
        <div className="sim-sheet-object-rows">
          <ObjectRow
            leading={<ShareIcon size={24} />}
            label={MK.more.share}
            onPress={() => { onDismiss(); window.alert(shareTextOf(targetId, state.market.listings)); }}
          />
          {/* البند 164 (FLASH-AUDIT-1): إعلان المورد نفسه — تُضاف خيارا
               «أوقف الإعلان» و«احذف نهائياً» فورقة التأكيد المكتوبة (S-09)
               تعيش بمدخل حقيقي — كانت كوداً ميتاً بلا فاتح. حسب أفعال حالته. */}
          {mine && mineMeta?.more.includes('pause') ? (
            <ObjectRow
              leading={false}
              label={MK.mine.moreRows.pause}
              onPress={() => { dispatch({ type: 'ui/openSheet', id: `market-confirm:pause:${targetId}` }); }}
            />
          ) : null}
          {mine && mineMeta?.more.includes('delete') ? (
            <ObjectRow
              leading={false}
              label={MK.mine.moreRows.delete}
              onPress={() => { dispatch({ type: 'ui/openSheet', id: `market-confirm:delete:${targetId}` }); }}
            />
          ) : null}
          {reported ? null : (
            <ObjectRow
              leading={<ReportIcon size={24} />}
              label={MK.report.title}
              onPress={() => { dispatch({ type: 'ui/openSheet', id: `market-report:${targetId}` }); }}
            />
          )}
        </div>
        {reported ? (
          <p className="sim-market-reported">
            <SelectedIcon size={14} /> {MK.details.more.reported}
          </p>
        ) : null}
      </div>
    </Sheet>
  );
}

function shareTextOf(id: string | null, listings: { title: string; id: string; pricing: string; price?: number; unit?: string }[]): string {
  const l = listings.find((x) => x.id === id);
  if (!l) return '';
  // R4-49: السعر بالدينار العشري يمر على نظام المال نفسه (الفاصل
  // والوحدة من formatMoney) — لا سلسلة يدوية.
  const unitName = l.unit ? (MARKET_UNITS.find((u) => u.id === l.unit)?.one ?? l.unit) : '';
  const price = l.pricing === 'byRequest' ? MK.price.byRequest : l.price != null ? `${formatMoney(l.price, { texts: getMoneyTexts() }).display}${unitName ? ` / ${unitName}` : ''}` : '';
  return `${l.title}، ${price}، على سوق مايكرو: https://micro.app/market/listing/${l.id}`;
}

/* ── M-14: البلاغ ── */
function ReportMarketSheet({ id, onDismiss }: { id?: string; onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  /* رقم الإعلان الهدف في معرف الورقة (نمط market-more: نفسه): مدخل
   * ‎?detail= يعرض إعلاناً غير المفتوح في مسار التنقل، فلو قرئ
   * ‏ui.openListing لَسُجّل البلاغ على غير الظاهر. بلا معرف: عقد
   * الشاشة القائمة كما هو (الرقم المفتوح). */
  const targetId = id && id.includes(':') ? id.slice('market-report:'.length) : state.ui.openListing;
  const l = state.market.listings.find((x) => x.id === targetId);
  return (
    <div className="sim-report-wrap">
      {l ? <p className="sim-market-count-line">{`${MK.details.listingNo(l.id)} · ${l.title}`}</p> : null}
      <ReportSheet
        items={MK.report.reasons}
        successMode="button"
        detailsRequiredFor={MK.report.otherReason}
        onDismiss={onDismiss}
        onChange={(reasonIndex) => {
          dispatch({ type: 'market/report', id: targetId ?? '', reason: MK.report.reasons[reasonIndex] ?? '' });
          onDismiss();
        }}
      />
    </div>
  );
}

/* ── S-02: التحديث السريع ── */
function QuickUpdateSheet({ id, onDismiss }: { id: string; onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  // من صف إعلاناتي: الرقم في معرف الورقة؛ ومن تفاصيل الإعلان: الرقم المفتوح.
  const targetId = id.includes(':') ? id.slice('market-quick:'.length) : state.ui.openListing;
  const l = state.market.listings.find((x) => x.id === targetId);
  const [price, setPrice] = useState(l?.price != null ? String(l.price) : '');
  const [minOrder, setMinOrder] = useState(l?.minOrderQty != null ? String(l.minOrderQty) : '');
  const [multiple, setMultiple] = useState(l?.multiple != null ? String(l.multiple) : '1');
  const [availability, setAvailability] = useState(l?.availability ?? 'available');
  if (!l) return null;
  const unit = unitOfForm(l.unit ?? '');
  // R4-40: قواعد المحرر نفسها (S-05 الخطوة 2): أقل طلب أكبر من صفر ومن
  // مضاعفات المضاعف — بالرسائل نفسها — فلا يصل للإعلان المنشور من الورقة
  // ما يرفضه المحرر.
  const mult = Number(multiple || '1') || 1;
  const minNum = Number(minOrder);
  const minOrderError =
    minOrder.trim() === ''
      ? undefined
      : !Number.isFinite(minNum) || minNum <= 0
        ? MK.editor.minOrderError
        : minNum % mult !== 0
          ? MK.editor.multipleMustDivide(mult)
          : undefined;
  return (
    <Sheet label={MK.quick.title} onDismiss={onDismiss} variant="full">
      <div className="sim-login-sheet">
        <p className="sim-market-count-line">{MK.quick.sub(l.title, l.id)}</p>
        <p className="sim-market-detail__fixed">
          <InfoIcon size={16} /> {MK.quick.note}
        </p>
        {l.pricing === 'fixed' ? <AmountField label={l.unit ? MK.editor.pricePerUnit(unit) : MK.editor.priceServiceField} value={price} onChange={setPrice} /> : null}
        {l.pricing === 'startsAt' ? <AmountField label={MK.editor.priceStartsAtField} value={price} onChange={setPrice} /> : null}
        {l.unit ? (
          <>
            <TextField
              label={MK.quick.minOrderField}
              value={minOrder}
              onChange={setMinOrder}
              inputMode="decimal"
              state={minOrderError ? 'error' : 'idle'}
              caption={minOrderError}
            />
            <TextField label={MK.quick.multipleField} value={multiple} onChange={setMultiple} inputMode="decimal" />
          </>
        ) : null}
        <Radio
          label={MK.editor.availabilityField}
          items={
            l.unit
              ? [
                  { value: 'available', label: MK.availability.available },
                  { value: 'onDemand', label: MK.availability.onDemand },
                  { value: 'temporarilyUnavailable', label: MK.availability.temporarilyUnavailable },
                ]
              : [
                  { value: 'available', label: MK.availability.availableService },
                  { value: 'busy', label: MK.availability.busy },
                ]
          }
          value={availability}
          onChange={(v) => setAvailability(v as MarketAvailability)}
        />
        <p className="sim-market-detail__note">{MK.quick.otherNote}</p>
      </div>
      <ActionBar
        label={MK.quick.save}
        disabled={minOrderError != null}
        onPress={() => {
          dispatch({
            type: 'market/quickUpdate',
            id: l.id,
            patch: {
              price: price ? Number(price) : undefined,
              minOrderQty: minOrder ? Number(minOrder) : undefined,
              multiple: multiple ? Number(multiple) : undefined,
              availability,
            },
          });
          onDismiss();
        }}
      />
    </Sheet>
  );
}

/* ── S-03: بيانات المورد ── */
function VendorSheet({ onDismiss }: { onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const v = state.market.vendor;
  const [name, setName] = useState(v.name);
  const [kind, setKind] = useState(v.kind);
  const [terms, setTerms] = useState(v.termsAccepted);
  const nameError = name.trim().length < 2 ? MK.vendor.nameError : undefined;
  return (
    <Sheet label={MK.vendor.title} onDismiss={onDismiss} variant="full">
      <div className="sim-login-sheet">
        {/* R4-39: أول مرة تحمل سياق «قبل أول إعلان» — لماذا تُطلب البيانات. */}
        <p className="sim-login-sheet__body">{v.termsAccepted ? MK.vendor.body : MK.vendor.bodyFirst}</p>
        <TextField label={MK.vendor.nameField} value={name} onChange={setName} caption={nameError ?? MK.vendor.nameHelp} state={nameError ? 'error' : 'idle'} />
        <Radio label={MK.vendor.kindField} items={MK.vendor.kinds.map((k) => ({ value: k, label: k }))} value={kind} onChange={setKind} />
        {!v.termsAccepted ? (
          <>
            <Checkbox label={MK.vendor.terms} selected={terms} onChange={setTerms} />
            {!terms ? <p className="sim-editor-error">{MK.vendor.termsError}</p> : null}
          </>
        ) : null}
        {v.verification === 'verified' && name !== v.name ? (
          <InlineBanner tone="waiting" label={MK.vendor.renameVerified} />
        ) : null}
      </div>
      <ActionBar
        label={v.termsAccepted ? MK.vendor.save : MK.vendor.next}
        onPress={() => {
          if (nameError || !kind || !terms) return;
          dispatch({ type: 'market/vendorSet', patch: { name, kind, termsAccepted: true } });
          onDismiss();
        }}
      />
    </Sheet>
  );
}

/* ── S-04: التوثيق ── */
function VerifySheet({ onDismiss }: { onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const v = state.market.vendor;
  const [docKind, setDocKind] = useState<'registry' | 'license'>('registry');
  const [photo, setPhoto] = useState(false);
  return (
    <Sheet label={MK.verifySheet.title} onDismiss={onDismiss} variant="full">
      <div className="sim-login-sheet">
        <p className="sim-login-sheet__body">{MK.verifySheet.body}</p>
        {v.verification === 'rejected' ? <InlineBanner tone="problem" label={MK.verifySheet.rejectedBanner(v.verifyReason ?? '')} /> : null}
        {v.verification === 'inReview' ? (
          <>
            <StatusBadge tone="info">{MK.verifySheet.inReview}</StatusBadge>
            <p className="sim-login-sheet__body">{MK.verifySheet.inReviewBody}</p>
          </>
        ) : null}
        {v.verification === 'verified' ? (
          <>
            <StatusBadge tone="done">{MK.verifySheet.badgeVerified}</StatusBadge>
            <p className="sim-login-sheet__body">{MK.verifySheet.verifiedBody}</p>
          </>
        ) : null}
        {v.verification === 'none' || v.verification === 'rejected' ? (
          <>
            <Radio
              label={MK.verifySheet.docKind}
              items={[
                { value: 'registry', label: MK.verifySheet.registry },
                { value: 'license', label: MK.verifySheet.license },
              ]}
              value={docKind}
              onChange={(x) => setDocKind(x as 'registry' | 'license')}
            />
            <PhotoUploader label={MK.verifySheet.photo} items={photo ? [{ value: 'doc' }] : []} max={1} onChange={(items) => setPhoto(items.length > 0)} />
            <Button variant="secondary" size="sm" onPress={() => setPhoto(!photo)}>
              {photo ? MK.verifySheet.removePhoto : MK.verifySheet.addPhoto}
            </Button>
          </>
        ) : null}
      </div>
      {v.verification === 'none' || v.verification === 'rejected' ? (
        <ActionBar
          label={v.verification === 'rejected' ? MK.verifySheet.resubmit : MK.verifySheet.submit}
          disabled={!photo}
          onPress={() => {
            dispatch({ type: 'market/vendorVerify', docKind });
            onDismiss();
          }}
        />
      ) : null}
    </Sheet>
  );
}

/* ── S-08: الحد أو التكرار ── */
function LimitSheet({ onDismiss }: { onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  return (
    <Sheet label={MK.limit.title} onDismiss={onDismiss}>
      <div className="sim-login-sheet">
        <p className="sim-login-sheet__title">{MK.limit.title}</p>
        <p className="sim-login-sheet__body">{MK.limit.body}</p>
      </div>
      <ActionBar
        label={MK.limit.openMine}
        onPress={() => {
          dispatch({ type: 'ui/navigate', screen: 'myListings', kind: 'forward' });
          onDismiss();
        }}
      />
    </Sheet>
  );
}

/* ── S-09: تأكيد الإيقاف أو الحذف ── */
function ConfirmMarketSheet({ id, onDismiss }: { id: string; onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const [, kind, listingId] = id.split(':');
  const isDelete = kind === 'delete';
  return (
    <ConfirmSheet
      label={isDelete ? MK.confirm.deleteTitle : MK.confirm.pauseTitle}
      caption={isDelete ? MK.confirm.deleteBody : MK.confirm.pauseBody}
      value={isDelete ? MK.confirm.delete : MK.confirm.pause}
      onPress={() => {
        dispatch({ type: 'market/listingAction', id: listingId ?? '', action: isDelete ? 'delete' : 'pause' });
        onDismiss();
      }}
      onDismiss={onDismiss}
    />
  );
}

/* ── S-10: أضف لشاشتك ── */
function InstallSheet({ onDismiss }: { onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  return (
    <Sheet label={MK.install.title} onDismiss={onDismiss}>
      <div className="sim-login-sheet">
        <InstallIcon size={24} />
        <p className="sim-login-sheet__title">{MK.install.title}</p>
        <p className="sim-login-sheet__body">{MK.install.body}</p>
        {MK.install.steps.map((s) => (
          <p key={s} className="sim-market-count-line">
            {s}
          </p>
        ))}
      </div>
      <ActionBar label={MK.install.notNow} onPress={() => { dispatch({ type: 'market/installShown' }); onDismiss(); }} />
    </Sheet>
  );
}

/* ── ورقة اختيار القسم (2.2.5): صفوف ObjectRow بأيقونة القسم 24
 * والاسم الكامل، والمختار عليه selected، والضغط يختار ويغلق فوراً —
 * واختيار قسم له فروع ينقل إلى صفحة فروعه ولا يغلق الورقة. */
function CategoryPickerSheet({ onDismiss }: { onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const state = useSim();
  const inEditor = state.ui.screen === 'listingEditor';
  const [parent, setParent] = useState<string | null>(null);

  function choose(categoryId: string, sub: string) {
    if (inEditor) {
      dispatch({ type: 'market/editorField', patch: { categoryId, sub: sub || null } });
    } else {
      dispatch({ type: 'market/setFilters', patch: { category: categoryId, sub: null } });
    }
    onDismiss();
  }

  const current = parent ? marketCategoryById(parent) : null;
  return (
    <Sheet label={MK.filter.category} onDismiss={onDismiss} variant="full">
      <div className="sim-location">
        {/* الصفحة الثانية داخلية: زر رجوع الصفحة ثم اسمها (2.1.12) —
            ObjectRow (الجرد: نمط صفوف الأوراق) — والتراجع: leading={false}
            وحافة عنوان الورقة (صفوف القسم الرئيسية للرابع لم تُمسّ). */}
        {current ? (
          <div className="sim-sheet-object-rows">
            <ObjectRow leading={false} label={`← ${current.name}`} onPress={() => setParent(null)} />
          </div>
        ) : null}
        <div className="sim-sheet-rows">
          {current ? (
            <>
              <ObjectRow
                label={`كل ${current.name}`}
                onPress={() => choose(current.id, '')}
              />
              {current.subs.map((sub) => (
                <ObjectRow
                  key={sub}
                  label={sub}
                  onPress={() => choose(current.id, sub)}
                />
              ))}
            </>
          ) : (
            MARKET_CATEGORIES.map((c) => (
              <ObjectRow
                key={c.id}
                label={c.name}
                leading={categoryIcon(c.id, 24)}
                trailing={<ForwardIcon size={20} />}
                onPress={() => {
                  if (c.subs.length) setParent(c.id);
                  else choose(c.id, '');
                }}
              />
            ))
          )}
        </div>
      </div>
    </Sheet>
  );
}

/* ── ورقة اختيار الوحدة ── */
function UnitPickerSheet({ onDismiss }: { onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const [other, setOther] = useState('');
  return (
    <Sheet label={MK.editor.unitField} onDismiss={onDismiss}>
      <div className="sim-sheet-object-rows">
        {/* الجرد: صفوف اختيار الوحدة صارت ObjectRow (2.2.5) — والتراجع:
            leading={false} (56 بلا علامة) وحافة عنوان الورقة. */}
        {MARKET_UNITS.map((u) => (
          <ObjectRow
            key={u.id}
            leading={false}
            label={u.one}
            onPress={() => {
              dispatch({ type: 'market/editorField', patch: { unit: u.id, unitOther: '' } });
              onDismiss();
            }}
          />
        ))}
        <ObjectRow
          leading={false}
          label={MK.editor.unitOtherRow(other)}
          onPress={() => {
            if (other.trim()) {
              dispatch({ type: 'market/editorField', patch: { unit: 'other', unitOther: other.trim() } });
              onDismiss();
            }
          }}
        />
      </div>
      <TextField label={MK.editor.unitNameField} value={other} onChange={setOther} caption={MK.editor.unitCharsLimit} />
    </Sheet>
  );
}

/* ── معاينة كاملة (زر S-06) ── */
function PreviewSheet({ onDismiss }: { onDismiss: () => void }) {
  return (
    <Sheet label={MK.editor.preview} onDismiss={onDismiss}>
      <div className="sim-login-sheet">
        <p className="sim-login-sheet__title">{MK.editor.preview}</p>
        <p className="sim-login-sheet__body">{MK.editor.previewOnly}</p>
      </div>
    </Sheet>
  );
}

/* ── M-15: مشغّل «هل وصلت للمورد؟» — عند عودة التطبيق إلى الواجهة
 * (visibilitychange) بعد ضغطة تواصل بمرور 30 ثانية على الأقل، مرة
 * لكل إعلان في اليوم، فوق أي شاشة مفتوحة (المواصفة M-15/متى). */
export const REACHED_MIN_MS = 30_000;

export function MarketReachedWatcher() {
  const state = useSim();
  const dispatch = useSimDispatch();
  useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState !== 'visible') return;
      const now = Date.now();
      const due = state.market.contactedToday.find(
        (id) =>
          !state.market.reachedAsked.includes(id) &&
          (state.market.contactedAt[id] ?? 0) > 0 &&
          now - state.market.contactedAt[id] >= REACHED_MIN_MS,
      );
      if (due) {
        dispatch({ type: 'market/reachedAsk', id: due });
        dispatch({ type: 'ui/openSheet', id: 'market-reached' });
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [state.market.contactedToday, state.market.contactedAt, state.market.reachedAsked, dispatch]);
  return null;
}

/* ── الموزّع: أي ورقة سوق مفتوحة ── */
export function MarketSheets() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const sheet = state.ui.sheet;
  const dismiss = () => dispatch(closeSheet);
  if (!sheet || !sheet.startsWith('market-')) return null;
  if (sheet.startsWith('market-login:')) return <LoginSheet id={sheet} onDismiss={dismiss} />;
  if (sheet === 'market-safety') return <SafetySheet onDismiss={dismiss} />;
  if (sheet === 'market-reached') return <ReachedSheet onDismiss={dismiss} />;
  if (sheet === 'market-more' || sheet.startsWith('market-more:')) return <MoreSheet id={sheet} onDismiss={dismiss} />;
  if (sheet === 'market-report' || sheet.startsWith('market-report:')) return <ReportMarketSheet id={sheet} onDismiss={dismiss} />;
  if (sheet === 'market-sort') return <SortSheet onDismiss={dismiss} />;
  if (sheet.startsWith('market-filter:')) return <MarketFilterSheet id={sheet} onDismiss={dismiss} />;
  if (sheet === 'market-all-filters') return <AllFiltersSheet onDismiss={dismiss} />;
  if (sheet.startsWith('market-location:')) return <LocationSheet id={sheet} onDismiss={dismiss} />;
  if (sheet === 'market-category-picker') return <CategoryPickerSheet onDismiss={dismiss} />;
  if (sheet === 'market-unit-picker') return <UnitPickerSheet onDismiss={dismiss} />;
  if (sheet === 'market-quick' || sheet.startsWith('market-quick:')) return <QuickUpdateSheet id={sheet} onDismiss={dismiss} />;
  if (sheet === 'market-vendor') return <VendorSheet onDismiss={dismiss} />;
  if (sheet === 'market-verify') return <VerifySheet onDismiss={dismiss} />;
  if (sheet === 'market-limit') return <LimitSheet onDismiss={dismiss} />;
  if (sheet.startsWith('market-confirm:')) return <ConfirmMarketSheet id={sheet} onDismiss={dismiss} />;
  if (sheet === 'market-install') return <InstallSheet onDismiss={dismiss} />;
  if (sheet === 'market-preview') return <PreviewSheet onDismiss={dismiss} />;
  return null;
}
