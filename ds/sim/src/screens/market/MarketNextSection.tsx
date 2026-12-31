/**
 * MarketNextSection.tsx — M-03/M-04 القادمة وفلاترها (MICRO-MARKET-2.0
 * الجزء 2: S05 إلى S11) بعد MICRO-R7 (3/10-search): صف الخلايا الأربع
 * صار FilterBar — الزر الغامق «حدّد بحثك» وعليه عدد الاختيارات النشطة،
 * وتحته صف الاختيارات السريعة الذي يتحرك بالإصبع (المختار أولاً، ثم ما
 * اختير في الصفحة وليس من السريعة في أوله، ثم السريعة غير المختارة —
 * §4.6)؛ والاختيار السريع يغيّر النتائج فوراً وضغطه ثانية يزيله (§4.1).
 * «كل الفلاتر» صارت الصفحة الكاملة (Sheet size="full" من 12): لا يتغير
 * شيء خلفها حتى زرها الثابت «اعرض N إعلانات» (§4.2)، و«امسح الكل» تمسح
 * داخل الصفحة وحدها (§4.4)، وسطر «لا نتيجة» يسمّي السبب وزره يصلحه
 * (§4.8). سطر النتيجة: العدد بوزن 600 ثم زر الترتيب يفتح ورقة الترتيب
 * (SortSheet باقية كما ورقة المدينة — «FilterSheet» وحدها حُذف استعمالها
 * من الشريط). بيانات القسم 5: حدود السعر بالفلس، و«الأرخص» في الترتيب.
 * خلف MARKET_NEXT_READY.
 */
import { useMemo, useState } from 'react';
import {
  Button,
  ChevronDownIcon,
  EmptyState,
  FilterChips,
  FilterBar,
  FilterGroup,
  FilterRow,
  ListingCard,
  Sheet,
  TextField,
  Toggle,
  ActionBar, t } from '@micro/ds';
import { ListingsIcon } from '@micro/ds';
import { useSim, useSimDispatch } from '../../state/store';
import { useScrollRestore } from '../../motion/scrollRestore';
import { useScreenPinned } from '../../motion/screenPresence';
import { MK, applyMarketFilters, countedListings, marketCardProps } from './marketParts';
import { marketCategoryById } from '../../data/marketCategories';
import { MarketNextTopBar } from './MarketNextFlow';
import type { MarketNextView } from './MarketNextFlow';
import { NEXT_CATEGORY_SHORT } from './MarketNextHome';
import type { MarketFilters } from '../../state/types';

/* كلمات 3/10 (النقطة 10 وTEXTS) — الباقي من MK و1-words. */
export const NEXT_FILTER_WORDS = {
  specify: t('title.searchFilters'),
  quickLabel: 'اختيارات سريعة',
  place: 'المكان',
  city: 'المدينة',
  anyPlace: 'أي مكان',
  anyCity: 'أي محافظة',
  type: 'النوع',
  price: 'السعر بالدينار',
  from: 'من',
  to: 'إلى',
  stateGroup: 'الحالة والتوفر',
  inCity: (city: string) => `في ${city}`,
  underPrice: 'أقل من 10 د',
  deliversMyArea: 'يوصّل لمنطقتي',
  credit: 'آجل',
  noneLine: (why: string) => `لا إعلان بهذا التحديد. السبب: ${why}`,
  remove: (what: string) => `أزل «${what}»`,
  priceFrom: (fils: number) => `${fils / 1000} د فأعلى`,
  priceUpTo: (fils: number) => `حتى ${fils / 1000} د`,
  priceBetween: (min: number, max: number) => `${min / 1000}–${max / 1000} د`,
} as const;

/** الحبة السريعة «أقل من 10 د» (L07): سقف السعر وحده بلا حد أدنى. */
const QUICK_PRICE_MAX_FILS = 10_000;

/** عدد الاختيارات على الزر (§4.5): كل قسم فيه اختيار يُحسب واحداً ولو
 *  فيه اختياران («الحالة والتوفر» قسم واحد)، وكل مفتاح واحد، والبحث
 *  المكتوب لا يُحسب. */
export function nextFilterCount(f: MarketFilters): number {
  let n = 0;
  if (f.sub) n += 1;
  if (f.locations.length) n += 1;
  if (f.delivers.length) n += 1;
  if (f.priceMin != null || f.priceMax != null) n += 1;
  if (f.payments.length) n += 1;
  if (f.postedWithin) n += 1;
  if (f.pricing.length) n += 1;
  if (f.condition.length || f.availability.length) n += 1;
  if (f.verifiedOnly) n += 1;
  if (f.madeInJordan) n += 1;
  return n;
}

/** الفلتر (المطبق أو المسودة) الذي يمثله قسم السعر — لتسمية الحبة
 *  والعدّ و«أزل» — null: بلا حد. */
function priceWord(f: Pick<MarketFilters, 'priceMin' | 'priceMax'>): string | null {
  const min = f.priceMin ?? null;
  const max = f.priceMax ?? null;
  if (min == null && max == null) return null;
  if (min != null && max != null) return NEXT_FILTER_WORDS.priceBetween(min, max);
  if (min != null) return NEXT_FILTER_WORDS.priceFrom(min);
  return NEXT_FILTER_WORDS.priceUpTo(max!);
}

/* ── شريط «حدّد بحثك» (§1/§2): الزر الغامق والصف السريع ── */
function NextFilterBar({ onOpenFilters }: { onOpenFilters: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const { filters, myArea } = state.market;
  const setFilter = (patch: Partial<MarketFilters>) => dispatch({ type: 'market/setFilters', patch });
  const cat = filters.category ? marketCategoryById(filters.category) : undefined;
  /* «صنع في الأردن» في أقسام المنتجات وحدها (3.9 بند 12) كما اليوم. */
  const showJordan = cat == null || cat.kind === 'product';

  /* الاختيارات السريعة (L07): مدينتي، وأقل من 10 د، وآخر أسبوع، وموثّق،
   * وصنع في الأردن — الضغط يختار أو يزيل فوراً (§4.1). واختيار سريع
   * لا يعطي أي نتيجة وحده لا يُعرض (§4.9) — المختار يبقى ظاهراً أياً
   * كان عدده (هو المطبق فعلاً). */
  const countWith = (patch: Partial<MarketFilters>) =>
    applyMarketFilters(state.market.listings, { ...filters, ...patch }, myArea).length;
  const quick: { id: string; label: string; selected: boolean; onPress: () => void }[] = [];
  if (myArea.city) {
    const city = myArea.city;
    const selected = filters.locations.includes(city);
    if (selected || countWith({ locations: [city] }) > 0) {
      quick.push({
        id: 'city',
        label: NEXT_FILTER_WORDS.inCity(city),
        selected,
        onPress: () =>
          setFilter({
            locations: selected ? filters.locations.filter((l) => l !== city) : [city],
          }),
      });
    }
  }
  const priceSelected = filters.priceMin == null && filters.priceMax === QUICK_PRICE_MAX_FILS;
  if (priceSelected || countWith({ priceMin: null, priceMax: QUICK_PRICE_MAX_FILS }) > 0) {
    quick.push({
      id: 'price',
      label: NEXT_FILTER_WORDS.underPrice,
      selected: priceSelected,
      onPress: () =>
        setFilter(
          priceSelected
            ? { priceMin: null, priceMax: null }
            : { priceMin: null, priceMax: QUICK_PRICE_MAX_FILS },
        ),
    });
  }
  const weekSelected = filters.postedWithin === 'week';
  if (weekSelected || countWith({ postedWithin: 'week' }) > 0) {
    quick.push({
      id: 'week',
      label: MK.postedWithin.week,
      selected: weekSelected,
      onPress: () => setFilter({ postedWithin: weekSelected ? null : 'week' }),
    });
  }
  if (filters.verifiedOnly || countWith({ verifiedOnly: true }) > 0) {
    quick.push({
      id: 'verified',
      label: MK.filter.verified,
      selected: filters.verifiedOnly,
      onPress: () => setFilter({ verifiedOnly: !filters.verifiedOnly }),
    });
  }
  if (showJordan && (filters.madeInJordan || countWith({ madeInJordan: true }) > 0)) {
    quick.push({
      id: 'jordan',
      label: MK.filter.jordan,
      selected: filters.madeInJordan,
      onPress: () => setFilter({ madeInJordan: !filters.madeInJordan }),
    });
  }

  /* ما اختير في الصفحة وليس من السريعة يظهر في أول الصف أيضاً (§4.6)،
   * وسريعة المدينة غير مدينتك كذلك — الضغط يزيله (مختار كله). */
  const pageOnly: { id: string; label: string; selected: boolean; onPress: () => void }[] = [];
  if (filters.sub) pageOnly.push({ id: 'sub', label: filters.sub, selected: true, onPress: () => setFilter({ sub: null }) });
  for (const loc of filters.locations) {
    if (myArea.city && loc === myArea.city) continue;
    pageOnly.push({
      id: `loc:${loc}`,
      label: NEXT_FILTER_WORDS.inCity(loc.split(':')[0]),
      selected: true,
      onPress: () => setFilter({ locations: filters.locations.filter((l) => l !== loc) }),
    });
  }
  for (const d of filters.delivers) {
    pageOnly.push({
      id: `delivers:${d}`,
      label: d === 'myArea' ? NEXT_FILTER_WORDS.deliversMyArea : d,
      selected: true,
      onPress: () => setFilter({ delivers: filters.delivers.filter((x) => x !== d) }),
    });
  }
  const price = priceWord(filters);
  if (price && !(filters.priceMin == null && filters.priceMax === QUICK_PRICE_MAX_FILS)) {
    pageOnly.push({ id: 'price', label: price, selected: true, onPress: () => setFilter({ priceMin: null, priceMax: null }) });
  }
  for (const p of filters.payments) {
    pageOnly.push({
      id: `pay:${p}`,
      label: MK.payments[p as keyof typeof MK.payments] ?? p,
      selected: true,
      onPress: () => setFilter({ payments: filters.payments.filter((x) => x !== p) }),
    });
  }
  if (filters.postedWithin && filters.postedWithin !== 'week') {
    pageOnly.push({
      id: 'posted',
      label: MK.postedWithin[filters.postedWithin],
      selected: true,
      onPress: () => setFilter({ postedWithin: null }),
    });
  }
  for (const p of filters.pricing) {
    pageOnly.push({
      id: `pricing:${p}`,
      label: MK.pricing[p as keyof typeof MK.pricing] ?? p,
      selected: true,
      onPress: () => setFilter({ pricing: filters.pricing.filter((x) => x !== p) }),
    });
  }
  for (const c of filters.condition) {
    pageOnly.push({
      id: `cond:${c}`,
      label: MK.condition[c as keyof typeof MK.condition] ?? c,
      selected: true,
      onPress: () => setFilter({ condition: filters.condition.filter((x) => x !== c) }),
    });
  }
  for (const a of filters.availability) {
    pageOnly.push({
      id: `avail:${a}`,
      label: MK.availability[a as keyof typeof MK.availability] ?? a,
      selected: true,
      onPress: () => setFilter({ availability: filters.availability.filter((x) => x !== a) }),
    });
  }

  const selectedQuick = quick.filter((q) => q.selected);
  const unselectedQuick = quick.filter((q) => !q.selected);

  return (
    <div className="sim-market-filters" data-market-next-filters="">
      <FilterBar
        label={NEXT_FILTER_WORDS.specify}
        count={nextFilterCount(filters)}
        onOpen={onOpenFilters}
        quick={[...pageOnly, ...selectedQuick, ...unselectedQuick]}
        quickLabel={NEXT_FILTER_WORDS.quickLabel}
      />
    </div>
  );
}

/* ── سطر النتيجة (§2.4 وcomponent.css للنقطة 10): العدد بوزن 600 ثم
 *   زر الترتيب يفتح ورقة الترتيب — بلا «امسح الكل» (مسحها صار داخل
 *   الصفحة، §4.4). ── */
function NextResultLine({ count, onSort }: { count: number; onSort: () => void }) {
  const state = useSim();
  return (
    <div className="sim-result-line" role="status" aria-live="polite">
      <p className="sim-result-line__count">{countedListings(count)}</p>
      <Button variant="text" size="sm" onPress={onSort}>
        {MK.sort[state.market.filters.sort ?? 'newest']}
        <ChevronDownIcon size={16} />
      </Button>
    </div>
  );
}

/* ── شبكة الإعلانات المشتركة ── */
function NextListings() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const { listings, filters, myArea, savedIds } = state.market;
  const visible = useMemo(() => applyMarketFilters(listings, filters, myArea), [listings, filters, myArea]);
  const isGuest = state.role === 'guest' && !state.buyer;
  const openListing = (id: string) => dispatch({ type: 'market/openListing', id });
  const saveOrLogin = (id: string) => {
    if (isGuest) {
      dispatch({ type: 'ui/openSheet', id: `market-login:save:${id}` });
      return;
    }
    dispatch({ type: 'market/toggleSave', id });
  };
  if (visible.length === 0) {
    /* 13.39/K6: علامة الحالة الفارغة (المعيار 4.0 — لا EmptyState بلا
     * علامة)؛ النموذج بلا حالة فارغة فالعلامة من معيار المكتبة نفسها
     * بأيقونة إعلانات السوق. */
    return <EmptyState label={MK.results.marketEmpty} icon={<ListingsIcon size={24} />} />;
  }
  return (
    <div className="sim-market-grid2" role="list">
      {visible.map((l) => (
        <ListingCard
          key={l.id}
          {...marketCardProps(l, {
            saved: savedIds.includes(l.id),
            onSave: () => saveOrLogin(l.id),
            onOpen: () => openListing(l.id),
            mine: l.supplierId === 'aseel' && !isGuest,
          })}
        />
      ))}
    </div>
  );
}

/* ── الصفحة الكاملة (P01 إلى P06): مسودة محلية حتى الزر الثابت ── */

/** مسودة الصفحة: كل شيء محلي حتى «اعرض N إعلانات» (§4.2) — عدا الموقع
 *  ويوصّل إلى: ورقتاهما فوقها تملكان تطبيقهما كما ورقة المدينة دائماً. */
interface FiltersDraft {
  sub: string | null;
  payments: MarketFilters['payments'];
  pricing: MarketFilters['pricing'];
  condition: MarketFilters['condition'];
  availability: MarketFilters['availability'];
  postedWithin: MarketFilters['postedWithin'];
  priceMin: number | null;
  priceMax: number | null;
  verifiedOnly: boolean;
  madeInJordan: boolean;
}

function draftOf(f: MarketFilters): FiltersDraft {
  return {
    sub: f.sub,
    payments: f.payments,
    pricing: f.pricing,
    condition: f.condition,
    availability: f.availability,
    postedWithin: f.postedWithin,
    priceMin: f.priceMin ?? null,
    priceMax: f.priceMax ?? null,
    verifiedOnly: f.verifiedOnly,
    madeInJordan: f.madeInJordan,
  };
}

/** جسم الصفحة الكاملة — تركّبه الورقة (من الشريط) ومسار الجولة القديم
 *  على السواء. */
function NextAllFiltersBody({ draft, setDraft, onApply }: { draft: FiltersDraft; setDraft: (d: FiltersDraft) => void; onApply: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const f = state.market.filters;
  const cat = f.category ? marketCategoryById(f.category) : undefined;
  const showJordan = cat == null || cat.kind === 'product';
  /* النتائج بالمسودة (والموقع ويوصّل من المطبق — ورقتاهما تطبقان وحدهما). */
  const merged: MarketFilters = { ...f, ...draft };
  const count = useMemo(
    () => applyMarketFilters(state.market.listings, merged, state.market.myArea).length,
    [state.market.listings, state.market.myArea, merged],
  );

  /* §4.8 «لا نتيجة»: جرّب إزالة كل اختيار وحده — الذي يعيد أكثر نتائج
   *  هو السبب؛ وإن لم ينفع أي واحد وحده فالزر «امسح الكل». */
  const noneFix = useMemo(() => {
    if (count > 0) return null;
    type Try = { label: string; patch: Partial<FiltersDraft> };
    const tries: Try[] = [];
    if (draft.sub) tries.push({ label: draft.sub, patch: { sub: null } });
    for (const p of draft.payments) tries.push({ label: MK.payments[p as keyof typeof MK.payments] ?? p, patch: { payments: draft.payments.filter((x) => x !== p) } });
    if (draft.postedWithin) tries.push({ label: MK.postedWithin[draft.postedWithin], patch: { postedWithin: null } });
    for (const p of draft.pricing) tries.push({ label: MK.pricing[p as keyof typeof MK.pricing] ?? p, patch: { pricing: draft.pricing.filter((x) => x !== p) } });
    for (const c of draft.condition) tries.push({ label: MK.condition[c as keyof typeof MK.condition] ?? c, patch: { condition: draft.condition.filter((x) => x !== c) } });
    for (const a of draft.availability) tries.push({ label: MK.availability[a as keyof typeof MK.availability] ?? a, patch: { availability: draft.availability.filter((x) => x !== a) } });
    const price = priceWord(draft);
    if (price) tries.push({ label: price, patch: { priceMin: null, priceMax: null } });
    if (draft.verifiedOnly) tries.push({ label: MK.filter.verifiedOnly, patch: { verifiedOnly: false } });
    if (draft.madeInJordan && showJordan) tries.push({ label: MK.filter.jordan, patch: { madeInJordan: false } });
    let best: Try | null = null;
    let bestCount = 0;
    for (const t of tries) {
      const n = applyMarketFilters(state.market.listings, { ...merged, ...t.patch } as MarketFilters, state.market.myArea).length;
      if (n > bestCount) {
        best = t;
        bestCount = n;
      }
    }
    return best;
  }, [count, draft, merged, state.market.listings, state.market.myArea, showJordan]);

  const chips = (
    selected: readonly string[],
    options: readonly { value: string; label: string }[],
    onChange: (next: readonly string[]) => void,
    label: string,
  ) => <FilterChips leading={options} value={selected} onChange={(next) => onChange(next)} label={label} />;

  /* تطبيق أزرار لا نتيجة (§4.8): أحدها يزيل السبب وحده، وبلا سبب
   *  واحد يمسح المسودة كلها. */
  const noneAction =
    count === 0
      ? noneFix
        ? { label: NEXT_FILTER_WORDS.remove(noneFix.label), caption: NEXT_FILTER_WORDS.noneLine(noneFix.label), apply: () => setDraft({ ...draft, ...noneFix.patch }) }
        : { label: MK.filterSheet.clearAll, caption: NEXT_FILTER_WORDS.noneLine('الاختيارات معاً'), apply: () => setDraft(emptyOf(f)) }
      : null;

  return (
    <div className="sim-next-allfilters">
      {/* النوع: فروع القسم في القسم (P05) — وفي «النتائج» بلا قسم لا
          فروع فلا مجموعة (اختيار القسم من الرئيسية و«كل الأقسام»). */}
      {cat && cat.subs.length > 0 ? (
        <FilterGroup title={NEXT_FILTER_WORDS.type}>
          {chips(
            draft.sub ? [`sub:${draft.sub}`] : [],
            cat.subs.map((sub) => ({ value: `sub:${sub}`, label: sub })),
            (next) => setDraft({ ...draft, sub: next.length ? next[next.length - 1]!.slice(4) : null }),
            NEXT_FILTER_WORDS.type,
          )}
        </FilterGroup>
      ) : null}
      {/* المكان: صفّا المدينة ويوصّل إلى يفتحان ورقتيهما القائمتين
          (ورقة المدينة ويوصّل تطبقان وحدهما — سابقة M-08). */}
      <FilterGroup title={NEXT_FILTER_WORDS.place}>
        <FilterRow
          label={NEXT_FILTER_WORDS.city}
          value={f.locations.length ? f.locations.map((l) => l.replace(':', '، ')).join('، ') : NEXT_FILTER_WORDS.anyPlace}
          chosen={f.locations.length > 0}
          onPress={() => dispatch({ type: 'ui/openSheet', id: 'market-location:filter' })}
        />
        <FilterRow
          label={MK.filter.delivers}
          value={
            f.delivers.length
              ? f.delivers.map((d) => (d === 'myArea' ? NEXT_FILTER_WORDS.deliversMyArea : d)).join('، ')
              : NEXT_FILTER_WORDS.anyPlace
          }
          chosen={f.delivers.length > 0}
          onPress={() => dispatch({ type: 'ui/openSheet', id: 'market-filter:delivers' })}
        />
      </FilterGroup>
      {/* السعر بالدينار: زوج «من/إلى» (P05) — أسعار عامة لا فلوسك فلا
          تُخفى (3/10 §8). */}
      <FilterGroup title={NEXT_FILTER_WORDS.price}>
        <div className="mds-filter-pair">
          <TextField
            label={NEXT_FILTER_WORDS.from}
            inputMode="decimal"
            value={draft.priceMin != null ? String(draft.priceMin / 1000) : ''}
            onChange={(v) =>
              setDraft({ ...draft, priceMin: v.trim() === '' || !Number.isFinite(Number.parseFloat(v)) ? null : Math.round(Number.parseFloat(v) * 1000) })
            }
          />
          <TextField
            label={NEXT_FILTER_WORDS.to}
            inputMode="decimal"
            value={draft.priceMax != null ? String(draft.priceMax / 1000) : ''}
            onChange={(v) =>
              setDraft({ ...draft, priceMax: v.trim() === '' || !Number.isFinite(Number.parseFloat(v)) ? null : Math.round(Number.parseFloat(v) * 1000) })
            }
          />
        </div>
      </FilterGroup>
      <FilterGroup title={MK.filter.payments}>
        {chips(
          draft.payments as string[],
          (['cash', 'cliq', 'credit', 'cheque'] as const).map((p) => ({ value: p, label: MK.payments[p] })),
          (next) =>
            setDraft({
              ...draft,
              payments: next.filter((v): v is MarketFilters['payments'][number] => (['cash', 'cliq', 'credit', 'cheque'] as const).includes(v as 'cash')),
            }),
          MK.filter.payments,
        )}
      </FilterGroup>
      <FilterGroup title={MK.filter.posted}>
        {chips(
          draft.postedWithin ? [draft.postedWithin] : [],
          (['day', 'week', 'month'] as const).map((p) => ({ value: p, label: MK.postedWithin[p] })),
          (next) => setDraft({ ...draft, postedWithin: (next[next.length - 1] ?? null) as FiltersDraft['postedWithin'] }),
          MK.filter.posted,
        )}
      </FilterGroup>
      <FilterGroup title={MK.filter.pricing}>
        {chips(
          draft.pricing as string[],
          (['fixed', 'tiered', 'startsAt', 'byRequest'] as const).map((p) => ({ value: p, label: MK.pricing[p] })),
          (next) =>
            setDraft({
              ...draft,
              pricing: next.filter((v): v is MarketFilters['pricing'][number] => (['fixed', 'tiered', 'startsAt', 'byRequest'] as const).includes(v as 'fixed')),
            }),
          MK.filter.pricing,
        )}
      </FilterGroup>
      {/* الحالة والتوفر قسم واحد (P05) — و«مشغول حالياً» باق (§6: لا
          يُحذف خيار موجود). */}
      <FilterGroup title={NEXT_FILTER_WORDS.stateGroup}>
        {chips(
          draft.condition.map((c) => `cond:${c}`),
          (['new', 'used'] as const).map((c) => ({ value: `cond:${c}`, label: MK.condition[c] })),
          (next) =>
            setDraft({
              ...draft,
              condition: next
                .map((v) => v.slice(5))
                .filter((v): v is MarketFilters['condition'][number] => v === 'new' || v === 'used'),
            }),
          MK.filter.condition,
        )}
        {chips(
          draft.availability.map((a) => `avail:${a}`),
          (['available', 'onDemand', 'temporarilyUnavailable', 'busy'] as const).map((a) => ({ value: `avail:${a}`, label: MK.availability[a] })),
          (next) =>
            setDraft({
              ...draft,
              availability: next
                .map((v) => v.slice(6))
                .filter((v): v is MarketFilters['availability'][number] =>
                  (['available', 'onDemand', 'temporarilyUnavailable', 'busy'] as const).includes(v as 'available'),
                ),
            }),
          MK.filter.availability,
        )}
      </FilterGroup>
      <FilterGroup>
        <Toggle label={MK.filter.verifiedOnly} selected={draft.verifiedOnly} onChange={(on) => setDraft({ ...draft, verifiedOnly: on })} />
        {showJordan ? (
          <Toggle label={MK.filter.jordan} selected={draft.madeInJordan} onChange={(on) => setDraft({ ...draft, madeInJordan: on })} />
        ) : null}
      </FilterGroup>
      <ActionBar
        label={noneAction ? noneAction.label : MK.results.viewN(count)}
        /* 276/8: سطر السبب فوق زر الإصلاح — تركيب المكتبة نفسه (SearchFilters
           ‏.mds-filter-none في خانة leadingContent، MICRO-R7 3/10) بدل
           caption وقاعدة market.css التي كانت تعيد تنسيقه من الخارج. */
        leadingContent={noneAction ? <p className="mds-filter-none">{noneAction.caption}</p> : undefined}
        onPress={() => {
          if (noneAction) {
            noneAction.apply();
            return;
          }
          dispatch({ type: 'market/setFilters', patch: { ...draft } });
          onApply();
        }}
      />
    </div>
  );
}

/** الصفحة الكاملة (Sheet size="full" من 12): ✕ يخرج بلا تغيير، و«امسح
 *  الكل» تمسح المسودة وحدها، والزر الثابت يطبق ويغلق (§4.2-4.4). */
/** المسودة الفارغة من كل اختيار (§4.4: «امسح الكل» تمسح داخل الصفحة
 *  وحدها — القسم والموقع ويوصّل من عند المطبق لا يمسها). */
function emptyOf(f: MarketFilters): FiltersDraft {
  return {
    ...draftOf(f),
    sub: null,
    payments: [],
    pricing: [],
    condition: [],
    availability: [],
    postedWithin: null,
    priceMin: null,
    priceMax: null,
    verifiedOnly: false,
    madeInJordan: false,
  };
}

export function NextAllFilters({ onDismiss }: { onDismiss: () => void }) {
  const state = useSim();
  const [draft, setDraft] = useState<FiltersDraft>(() => draftOf(state.market.filters));
  /* «امسح الكل» تظهر حين يوجد اختيار (§4.4) وتمسح المسودة وحدها. */
  const hasAny =
    draft.sub != null ||
    draft.payments.length > 0 ||
    draft.pricing.length > 0 ||
    draft.condition.length > 0 ||
    draft.availability.length > 0 ||
    draft.postedWithin != null ||
    draft.priceMin != null ||
    draft.priceMax != null ||
    draft.verifiedOnly ||
    draft.madeInJordan;
  return (
    <Sheet
      label={NEXT_FILTER_WORDS.specify}
      onDismiss={onDismiss}
      size="full"
      headerActions={
        hasAny ? (
          <Button variant="text" size="sm" onPress={() => setDraft(emptyOf(state.market.filters))}>
            {MK.filterSheet.clearAll}
          </Button>
        ) : undefined
      }
    >
      <NextAllFiltersBody draft={draft} setDraft={setDraft} onApply={onDismiss} />
    </Sheet>
  );
}

/* ── جسم شاشات القسم/النتائج/الفلاتر — تركبها الجولة ── */
export function MarketNextSectionBody({
  view,
  onBack,
  enteredForward,
}: {
  view: Extract<MarketNextView, { name: 'section' | 'results' | 'filters' }>;
  onBack: () => void;
  /* مدخل صفحة الفلاتر صار زر الشريط (ورقة) — onNavigate بقيت في العقد
   *  للجولة ولا تستعمله الشاشة بعد اليوم. */
  onNavigate?: (v: MarketNextView) => void;
  enteredForward: boolean;
}) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const { filters, listings, myArea } = state.market;
  const cat = filters.category ? marketCategoryById(filters.category) : undefined;

  /* ت9: كل شاشة بمفتاحها — الدخول الأمامي يبدأ من الأعلى كما بقية
   * الشاشات الفرعية (resetOnEnter عند forward)، والرجوع يعيد موضع
   * الشاشة نفسها المحفوظ. نسخة الطبقة الخارجة المثبّتة لا تلمس الذاكرة
   * (enabled=false): إعادة تركيبها في نافذة الخروج كانت تصفّر موضع
   * الشاشة الحية فيضيع رجوع المستخدم إلى موضعه (عيب رصد المنسق —
   * التمرير 200 صار 0). */
  const pinned = useScreenPinned();
  const restoreKey =
    view.name === 'section'
      ? `marketNext:section:${view.categoryId}`
      : view.name === 'results'
        ? 'marketNext:results'
        : 'marketNext:filters';
  useScrollRestore(restoreKey, { resetOnEnter: enteredForward, enabled: !pinned });

  const count = useMemo(() => applyMarketFilters(listings, filters, myArea).length, [listings, filters, myArea]);

  /* العنوان (أمر المطابقة 26/12): القسم باسمه المختصر «التغليف»
   * (1-words: المختصر واحد في الرئيسية و«كل الأقسام» والقسم)،
   * و«النتائج» في M-04، و«حدّد بحثك» مسار الصفحة القديم. */
  const title =
    view.name === 'section'
      ? cat
        ? (NEXT_CATEGORY_SHORT[cat.id] ?? cat.name)
        : ''
      : view.name === 'results'
        ? 'النتائج'
        : NEXT_FILTER_WORDS.specify;

  return (
    <div className="sim-screen sim-screen--sub" data-sim-screen-body={`marketNext-${view.name}`}>
      <MarketNextTopBar title={title} onBack={onBack} />
      {/* §2.4: جسم القسم يصفّر فراغاته — الشريط فسطر العدد فالإعلانات
          متلاصقة كما في S05 (أمر المطابقة 26/12). */}
      <div className={`sim-screen__body ${view.name === 'filters' ? '' : 'sim-next-section-body'}`}>
        {view.name === 'filters' ? (
          /* مسار الجولة القديم: مدخله (خلية «كل الفلاتر») صار زر الشريط
           * يفتح الورقة الكاملة — يبقى للمكدوس المحفوظ وحده بمحتوى
           * الصفحة نفسه (زر التطبيق يطبّق ويرجع لا يغلق ورقة). */
          <AllFiltersPage onApply={onBack} />
        ) : (
          <>
            <NextFilterBar
              onOpenFilters={() => dispatch({ type: 'ui/openSheet', id: 'market-all-filters' })}
            />
            <NextResultLine
              count={count}
              onSort={() => dispatch({ type: 'ui/openSheet', id: 'market-sort' })}
            />
            <NextListings />
          </>
        )}
      </div>
    </div>
  );
}

/** محتوى الصفحة الكاملة على هيئة شاشة (مسار الجولة القديم): زر التطبيق
 *  يطبّق ويرجع — نفس جسم الورقة. */
function AllFiltersPage({ onApply }: { onApply: () => void }) {
  const state = useSim();
  const [draft, setDraft] = useState<FiltersDraft>(() => draftOf(state.market.filters));
  return <NextAllFiltersBody draft={draft} setDraft={setDraft} onApply={onApply} />;
}
