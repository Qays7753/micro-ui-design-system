/**
 * S-سوق — شاشات التصفح: M-02 كل الأقسام، وM-03 القسم، وM-04 النتائج،
 * وM-11 المحفوظة (مواصفة السوق §6). صف الفلاتر خانات مثل التوصيل
 * (قرار المالك: «القسم» في M-04 وحده، وأهم فلترين «الموقع» و«يوصّل
 * إلى»، و«كل الفلاتر») — الخلايا الثلاث بلا قائمة منسدلة فتفتح
 * أوراقها من onCellOpen (البند 112: الموقع ← M-08، ويوصّل إلى ← M-05،
 * والقسم ← ورقة الأقسام)، و«كل الفلاتر» تفتح M-06. سطر الفلاتر
 * المطبقة تحت الصف مع «امسح الكل» (2.2.3)، وسطر النتائج بعدد قواعد
 * العدد (10.6) وزر الترتيب (M-07)، والشبكة عمودين. المفتاحان
 * «موثّق» و«صنع في الأردن» داخل «كل الفلاتر» (قرار المالك).
 */
import { Button, EmptyState, FilterChips, ListingCard, Surface, ObjectRow } from '@micro/ds';
import type { FilterChipsProps } from '@micro/ds';

/** نوع الخلية من دعائم الصف (المكتبة لا تصدره بمفرده). */
type FilterCell = NonNullable<FilterChipsProps['cells']>[number];
import { useMemo } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { ContextBarShell } from '../parts';
import {
  MK,
  applyMarketFilters,
  categoryIcon,
  countedListings,
  marketCardProps,
  marketListingSearchText,
  normalizeMarketText,
} from './marketParts';
import { MARKET_CATEGORIES, HOME_CATEGORY_ORDER, marketCategoryById } from '../../data/marketCategories';
import type { MarketListing } from '../../data/marketTypes';
import { ForwardIcon } from '@micro/ds';

/* ── صف الفلاتر المشترك (M-03/M-04) — البند 112 ── */
export function MarketFilterRow({ withCategory }: { withCategory?: boolean }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const { filters, myArea } = state.market;
  const appliedCount = countApplied(filters);
  // سياق M-03: القسم محدد من الشاشة — فروعه خلية «الفرع» بقائمتها
  // (قرار المالك: كل خانة تفتح قائمتها وحدها؛ الفروع ≤ 8 ≤ 15).
  const cat = filters.category ? marketCategoryById(filters.category) : undefined;
  const withSub = !withCategory && cat != null && cat.subs.length > 0;

  const cells: FilterCell[] = useMemo(() => {
    const list: FilterCell[] = [];
    if (withSub) {
      list.push({
        value: 'sub',
        label: MK.filter.sub,
        selectedLabel: filters.sub ?? undefined,
        menu: {
          options: cat.subs.map((sub) => ({ value: sub, label: sub })),
          clearLabel: MK.sub.all,
        },
      });
    }
    if (withCategory) {
      const cat = filters.category ? marketCategoryById(filters.category) : undefined;
      list.push({
        value: 'category',
        label: MK.filter.category,
        // 20 قسماً فوق حد القائمة (15) — فالخلية بلا قائمة وتفتح الورقة.
        selectedLabel: cat?.name,
      });
    }
    list.push({
      value: 'location',
      label: MK.filter.location,
      // 708 مناطق فوق 15 — بلا قائمة: onCellOpen يفتح M-08.
      selectedLabel: locationSelectedLabel(filters.locations),
    });
    list.push({
      value: 'delivers',
      label: MK.filter.delivers,
      // متعدد بأعداد — ورقة M-05 (البند 112: متعدد/أعداد ← ورقة).
      selectedLabel: deliversSelectedLabel(filters.delivers, myArea.city),
    });
    return list;
  }, [withSub, withCategory, filters, myArea.city, cat]);

  return (
    <div className="sim-market-filters" data-market-filters="">
      <FilterChips
        layout="cells"
        leading={[]}
        cells={cells}
        value={[]}
        label="فلاتر السوق"
        allLabel="الكل"
        allFiltersLabel={MK.filtersAll}
        appliedCount={appliedCount}
        onAllFilters={() => dispatch({ type: 'ui/openSheet', id: 'market-all-filters' })}
        onChange={(values) => {
          // خلية «الفرع» (وقائمتها): الاختيار الواحد يصل آخر قيمة.
          const v = values[values.length - 1];
          if (v && v.startsWith('sub:')) dispatch({ type: 'market/setSub', sub: v.slice(4) || null });
          else if (v === undefined) dispatch({ type: 'market/setSub', sub: null });
        }}
        onCellOpen={(cell) => {
          // البند 112: الخلية التي لا قائمة لها تفتح ورقتها هنا.
          if (cell.value === 'location') dispatch({ type: 'ui/openSheet', id: 'market-location:filter' });
          else if (cell.value === 'delivers') dispatch({ type: 'ui/openSheet', id: 'market-filter:delivers' });
          else if (cell.value === 'category') dispatch({ type: 'ui/openSheet', id: 'market-category-picker' });
        }}
      />
      {/* سطر الفلاتر المطبقة — يظهر مع فلتر مطبق، ومعه «امسح الكل». */}
      {appliedCount > 0 ? <AppliedFiltersLine /> : null}
    </div>
  );
}

/** عدد القيم المطبقة (لشارة «كل الفلاتر · N»). */
function countApplied(filters: { locations: string[]; delivers: string[]; payments: string[]; pricing: string[]; condition: string[]; availability: string[]; postedWithin: string | null; verifiedOnly: boolean; madeInJordan: boolean; category: string | null }): number {
  return (
    filters.locations.length +
    filters.delivers.length +
    filters.payments.length +
    filters.pricing.length +
    filters.condition.length +
    filters.availability.length +
    (filters.postedWithin ? 1 : 0) +
    (filters.verifiedOnly ? 1 : 0) +
    (filters.madeInJordan ? 1 : 0) +
    (filters.category ? 1 : 0)
  );
}

function locationSelectedLabel(locations: string[]): string | undefined {
  if (locations.length === 0) return undefined;
  if (locations.length === 1) {
    const [city, area] = locations[0]!.split(':');
    return area ? `${area}، ${city}` : city!;
  }
  return `${MK.filter.location} · ${locations.length}`;
}

function deliversSelectedLabel(delivers: string[], myCity: string | null): string | undefined {
  if (delivers.length === 0) return undefined;
  if (delivers.length === 1 && delivers[0] === 'myArea') return myCity ? `يوصّل إلى ${myCity}` : MK.location.myAreaPlain;
  return `${MK.filter.delivers} · ${delivers.length}`;
}

/** سطر الفلاتر المطبقة (2.2.3): قيمة بكل اختيار مطبق و«امسح الكل». */
function AppliedFiltersLine() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const f = state.market.filters;
  const chips: { key: string; label: string; clear: () => void }[] = [];
  f.locations.forEach((loc) =>
    chips.push({
      key: `loc:${loc}`,
      label: loc.includes(':') ? loc.replace(':', '، ') : loc,
      clear: () => dispatch({ type: 'market/setFilters', patch: { locations: f.locations.filter((x) => x !== loc) } }),
    }),
  );
  if (f.delivers.length) chips.push({ key: 'del', label: MK.filter.delivers, clear: () => dispatch({ type: 'market/setFilters', patch: { delivers: [] } }) });
  if (f.category) {
    const cat = marketCategoryById(f.category);
    if (cat) chips.push({ key: 'cat', label: cat.name, clear: () => dispatch({ type: 'market/setFilters', patch: { category: null } }) });
  }
  f.payments.forEach((p) =>
    chips.push({ key: `pay:${p}`, label: MK.payments[p], clear: () => dispatch({ type: 'market/setFilters', patch: { payments: f.payments.filter((x) => x !== p) } }) }),
  );
  f.pricing.forEach((p) => chips.push({ key: `prc:${p}`, label: MK.pricing[p], clear: () => dispatch({ type: 'market/setFilters', patch: { pricing: f.pricing.filter((x) => x !== p) } }) }));
  if (f.condition.length) chips.push({ key: 'cond', label: f.condition.map((c) => MK.condition[c]).join(' · '), clear: () => dispatch({ type: 'market/setFilters', patch: { condition: [] } }) });
  if (f.availability.length) chips.push({ key: 'av', label: f.availability.map((a) => MK.availability[a]).join(' · '), clear: () => dispatch({ type: 'market/setFilters', patch: { availability: [] } }) });
  if (f.postedWithin) chips.push({ key: 'posted', label: MK.postedWithin[f.postedWithin], clear: () => dispatch({ type: 'market/setFilters', patch: { postedWithin: null } }) });
  if (f.verifiedOnly) chips.push({ key: 'v', label: MK.filter.verified, clear: () => dispatch({ type: 'market/setFilters', patch: { verifiedOnly: false } }) });
  if (f.madeInJordan) chips.push({ key: 'j', label: MK.filter.jordan, clear: () => dispatch({ type: 'market/setFilters', patch: { madeInJordan: false } }) });
  return (
    <div className="sim-market-applied" role="group" aria-label="الفلاتر المطبقة">
      {chips.map((c) => (
        <button key={c.key} type="button" className="sim-market-applied__chip" onClick={c.clear}>
          {c.label} ✕
        </button>
      ))}
      <Button variant="text" size="sm" onPress={() => dispatch({ type: 'market/clearFilters' })}>
        امسح الكل
      </Button>
    </div>
  );
}

/** سطر النتائج (2.2.2): العدد وزر الترتيب. */
function ResultsLine({ count, onSort }: { count: number; onSort: () => void }) {
  const state = useSim();
  return (
    <div className="sim-result-line" role="status" aria-live="polite">
      <p className="sim-result-line__count">{countedListings(count)}</p>
      <Button variant="text" size="sm" onPress={onSort}>
        {MK.sort[state.market.filters.sort]}
      </Button>
    </div>
  );
}

/** الشبكة بعمودين. */
export function MarketGrid({ items, onOpen }: { items: readonly MarketListing[]; onOpen: (id: string) => void }) {
  const state = useSim();
  const isGuest = state.role === 'guest' && !state.buyer;
  return (
    <div className="sim-market-grid2" role="list">
      {items.map((l) => (
        <ListingCard
          key={l.id}
          {...marketCardProps(l, {
            saved: state.market.savedIds.includes(l.id),
            onSave: () =>
              isGuest
                ? (undefined as never, state.ui)
                : undefined,
            onOpen: () => onOpen(l.id),
            mine: l.supplierId === 'aseel' && state.role === 'supplier',
          })}
        />
      ))}
    </div>
  );
}

/* ── M-02: كل الأقسام ── */
export function MarketAllCategoriesScreen() {
  const dispatch = useSimDispatch();
  const order = [...HOME_CATEGORY_ORDER, ...MARKET_CATEGORIES.filter((c) => !HOME_CATEGORY_ORDER.includes(c.id)).map((c) => c.id)];
  return (
    <div className="sim-screen sim-screen--sub" data-sim-screen-body="marketAllCats">
      <ContextBarShell backTo="السوق" title={MK.allCategories} />
      <div className="sim-screen__body">
        <Surface>
          <div className="sim-rows">
            {order.map((id) => {
              const c = marketCategoryById(id);
              if (!c) return null;
              return (
                <ObjectRow
                  key={id}
                  label={c.name}
                  leading={categoryIcon(id, 24)}
                  trailing={<ForwardIcon size={20} />}
                  onPress={() => dispatch({ type: 'market/openCategory', categoryId: id })}
                />
              );
            })}
          </div>
        </Surface>
      </div>
    </div>
  );
}

/* ── M-03: القسم ── */
export function MarketCategoryScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const { filters, listings, myArea } = state.market;
  const cat = filters.category ? marketCategoryById(filters.category) : undefined;
  const visible = useMemo(() => applyMarketFilters(listings, filters, myArea), [listings, filters, myArea]);
  const unfiltered = useMemo(
    () => listings.filter((l) => l.status === 'published' && l.category === filters.category),
    [listings, filters.category],
  );
  const isGuest = state.role === 'guest' && !state.buyer;

  const openListing = (id: string) => dispatch({ type: 'market/openListing', id });

  return (
    <div className="sim-screen sim-screen--sub" data-sim-screen-body="marketCategory">
      <ContextBarShell backTo="السوق" title={cat?.name ?? MK.market} />
      <div className="sim-screen__body">
        {/* الفرع خلية في صف الفلاتر نفسه (قرار المالك: خانات مثل التوصيل). */}
        {unfiltered.length === 0 ? (
          <div className="sim-market-empty">
            <EmptyState label={MK.results.emptyCat(cat?.name ?? MK.market)} />
            <div className="sim-market-empty__actions">
              <Button variant="secondary" onPress={() => dispatch({ type: 'market/editorStart', mode: 'new' })}>
                {MK.actions.add}
              </Button>
              <Button variant="text" onPress={() => dispatch({ type: 'ui/navigate', screen: 'marketAllCats', kind: 'forward' })}>
                تصفح أقساماً أخرى
              </Button>
            </div>
          </div>
        ) : (
          <>
            <MarketFilterRow />
            <ResultsLine count={visible.length} onSort={() => dispatch({ type: 'ui/openSheet', id: 'market-sort' })} />
            {visible.length === 0 ? (
              <div className="sim-market-empty">
                <EmptyState label={MK.results.noneWithFilters} />
                <Button variant="text" onPress={() => dispatch({ type: 'market/clearFilters' })}>
                  {MK.results.clearAll}
                </Button>
              </div>
            ) : (
              <div className="sim-market-grid2" role="list">
                {visible.map((l) => (
                  <ListingCard
                    key={l.id}
                    {...marketCardProps(l, {
                      saved: state.market.savedIds.includes(l.id),
                      onSave: () =>
                        isGuest
                          ? dispatch({ type: 'ui/openSheet', id: 'market-login:save' })
                          : dispatch({ type: 'market/toggleSave', id: l.id }),
                      onOpen: () => openListing(l.id),
                      mine: l.supplierId === 'aseel' && state.role === 'supplier',
                    })}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

/* ── M-04: النتائج ── */
export function MarketResultsScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const { filters, listings, myArea, resultsScope, resultsQuery, resultsSupplierId, resultsTitle } = state.market;
  const visible = useMemo(() => applyMarketFilters(listings, filters, myArea), [listings, filters, myArea]);
  const title =
    resultsTitle ??
    (resultsScope === 'latest' ? MK.latestSection : resultsScope === 'all' ? MK.results.all : MK.results.title);

  // المورد في نتائجه ليس فلتراً يُزال (5).
  const scoped = useMemo(() => {
    if (resultsScope === 'supplier' && resultsSupplierId) return visible.filter((l) => l.supplierId === resultsSupplierId);
    if (resultsQuery) {
      const q = normalizeMarketText(resultsQuery);
      return visible.filter((l) => marketListingSearchText(l).includes(q));
    }
    return visible;
  }, [visible, resultsScope, resultsSupplierId, resultsQuery]);

  return (
    <div className="sim-screen sim-screen--sub" data-sim-screen-body="marketResults">
      <ContextBarShell backTo="السوق" title={title} />
      <div className="sim-screen__body">
        {/* سطر البحث المعتمد (K1.3) في نتائج البحث وحدها. */}
        {resultsQuery ? (
          <div className="sim-market-search-line">
            <p>{MK.results.searchLine(resultsQuery)}</p>
            <span>{countedListings(scoped.length)}</span>
            <Button variant="text" size="sm" onPress={() => dispatch({ type: 'market/setFilters', patch: {} })}>
              امسح البحث
            </Button>
          </div>
        ) : null}
        <MarketFilterRow withCategory />
        <ResultsLine count={scoped.length} onSort={() => dispatch({ type: 'ui/openSheet', id: 'market-sort' })} />
        {scoped.length === 0 ? (
          <div className="sim-market-empty">
            <EmptyState label={resultsQuery ? MK.results.noSearch(resultsQuery) : MK.results.noneWithFilters} />
            <Button variant="text" onPress={() => dispatch({ type: 'ui/navigate', screen: 'marketAllCats', kind: 'forward' })}>
              {resultsQuery ? MK.results.browseCats : MK.results.clearAll}
            </Button>
          </div>
        ) : (
          <div className="sim-market-grid2" role="list">
            {scoped.map((l) => (
              <ListingCard
                key={l.id}
                {...marketCardProps(l, {
                  saved: state.market.savedIds.includes(l.id),
                  onSave: () =>
                    state.role === 'guest' && !state.buyer
                      ? dispatch({ type: 'ui/openSheet', id: 'market-login:save' })
                      : dispatch({ type: 'market/toggleSave', id: l.id }),
                  onOpen: () => dispatch({ type: 'market/openListing', id: l.id }),
                  mine: l.supplierId === 'aseel' && state.role === 'supplier',
                })}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ── M-11: المحفوظة ── */
export function MarketSavedScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const saved = state.market.savedIds
    .map((id) => state.market.listings.find((l) => l.id === id))
    .filter((l): l is MarketListing => l != null)
    // «لم يعد متاحاً» في مكانه، والأحدث حفظاً أولاً.
    .sort((a, b) => (a.availability === 'temporarilyUnavailable' || a.availability === 'busy' ? 1 : 0) - (b.availability === 'temporarilyUnavailable' || b.availability === 'busy' ? 1 : 0));

  return (
    <div className="sim-screen sim-screen--sub" data-sim-screen-body="savedListings">
      <ContextBarShell backTo="السوق" title={MK.saved.title} />
      <div className="sim-screen__body">
        <p className="sim-market-count-line">{MK.saved.count(saved.filter((l) => l.status === 'published').length)}</p>
        {saved.length === 0 ? (
          <div className="sim-market-empty">
            <EmptyState label={MK.saved.empty.title} />
            <Button variant="secondary" onPress={() => dispatch({ type: 'market/openHome' })}>
              {MK.saved.empty.action}
            </Button>
          </div>
        ) : (
          <div className="sim-market-grid2" role="list">
            {saved.map((l) => {
              const unavailable = l.availability === 'temporarilyUnavailable' || l.availability === 'busy' || l.status !== 'published';
              const savedPrice = state.market.savedPrices[l.id];
              const current = l.pricing === 'fixed' ? l.price : l.pricing === 'startsAt' ? l.price : undefined;
              const priceChanged = savedPrice != null && current != null && savedPrice !== current;
              return (
                <ListingCard
                  key={l.id}
                  {...marketCardProps(l, {
                    saved: !unavailable && state.market.savedIds.includes(l.id),
                    onSave: unavailable
                      ? undefined
                      : () =>
                          state.role === 'guest' && !state.buyer
                            ? dispatch({ type: 'ui/openSheet', id: 'market-login:save' })
                            : dispatch({ type: 'market/toggleSave', id: l.id }),
                    onOpen: () => dispatch({ type: 'market/openListing', id: l.id }),
                    priceChanged,
                    unavailableRemove: unavailable ? () => dispatch({ type: 'market/unsave', id: l.id }) : undefined,
                  })}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
