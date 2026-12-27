/**
 * MarketNextSection.tsx — M-03/M-04 القادمة وفلاترها (MICRO-MARKET-2.0
 * الجزء 2: S05 إلى S11): صف الخلايا الأربع بFilterChips وقائمتها كما
 * هما على main (الخيار يملأ الخلية، والمفتوحة حدها 2 وسهمها لفوق)، ثم
 * سطر النتيجة (§2.4: العدد بوزن 600 ثم «امسح الكل» إن وُجد فلتر ثم
 * الترتيب)، ثم شبكة الإعلانات — و«غير المتاح» في آخر النتائج (§1.5
 * يبقى في القسم). «الفلاتر» تفتح شاشة كل الفلاتر (§2.3) بمفاتيح §1.3
 * الأربعة: يوصّل لمنطقتي وموثّق ودفع آجل وصنع في الأردن (كل مفتاح
 * سطر Toggle — إعداد يعمل فوراً). «المدينة» محافظات الأردن الثلاث عشرة
 * (اختيار واحد حتى 15 — §2.3: القائمة وتُغلق فور الاختيار)، و«يوصّل
 * إلى» متعدد بأعداد فورقة M-05 القائمة على main (market-filter:delivers)،
 * و«القسم» في M-04 فوق حد 15 فورقة الأقسام (market-category-picker).
 * خلف MARKET_NEXT_READY.
 */
import { Button, EmptyState, FilterChips, ListingCard, Toggle } from '@micro/ds';
import { ListingsIcon } from '@micro/ds';
import type { FilterChipsProps } from '@micro/ds';
import { useMemo } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { useScrollRestore } from '../../motion/scrollRestore';
import { useScreenPinned } from '../../motion/screenPresence';
import { MARKET_CITY_NAMES } from '../../data/marketLocations';
import { MK, applyMarketFilters, countedListings, marketCardProps } from './marketParts';
import { marketCategoryById } from '../../data/marketCategories';
import { MarketNextTopBar } from './MarketNextFlow';
import { NEXT_CATEGORY_SHORT } from './MarketNextHome';
import type { MarketNextView } from './MarketNextFlow';

/** نوع الخلية من دعائم الصف (المكتبة لا تصدره بمفرده). */
type NextFilterCell = NonNullable<FilterChipsProps['cells']>[number];

/* كلمات الجزء 2 (§2.1/§2.4/§1.3/§2.3) و1-words. */
export const NEXT_FILTER_WORDS = {
  branch: 'الفرع',
  city: 'المدينة',
  filtersCell: 'الفلاتر',
  filtersTitle: 'كل الفلاتر',
  anyBranch: 'كل الفرع',
  anyCity: 'أي محافظة',
  deliversMyArea: 'يوصّل لمنطقتي',
  credit: 'دفع آجل',
  show: (n: number) => `اعرض ${n} إعلانات`,
} as const;

/* ── صف الخلايا المشترك (M-03/M-04 القادمة — §2.1) ── */
function NextFilterCells({ withCategory, onOpenFilters }: { withCategory: boolean; onOpenFilters: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const { filters, myArea } = state.market;

  /* M-03: القسم محدد من الشاشة ففروعه خلية «الفرع» بقائمتها؛ M-04:
   * «القسم» هو الخلية الأولى (20 قسماً فوق حد 15 فبلا قائمة). */
  const cat = filters.category ? marketCategoryById(filters.category) : undefined;

  const cells: NextFilterCell[] = useMemo(() => {
    const list: NextFilterCell[] = [];
    if (withCategory) {
      list.push({
        value: 'category',
        label: MK.filter.category,
        selectedLabel: cat ? NEXT_CATEGORY_SHORT[cat.id] : undefined,
      });
    } else if (cat && cat.subs.length > 0) {
      list.push({
        value: 'sub',
        label: NEXT_FILTER_WORDS.branch,
        selectedLabel: filters.sub ?? undefined,
        menu: {
          options: cat.subs.map((sub) => ({ value: `sub:${sub}`, label: sub })),
          clearLabel: NEXT_FILTER_WORDS.anyBranch,
        },
      });
    }
    list.push({
      value: 'location',
      label: NEXT_FILTER_WORDS.city,
      /* §2.3: اختيار واحد حتى 15 — مدن السوق الخمس عشرة (بيانات
       * السوق نفسها فتطابق الإعلانات حرفياً): القائمة تُغلق فور
       * الاختيار (عقد FilterChips نفسه على main). */
      selectedLabel: filters.locations.length ? filters.locations[0].split(':')[0] : undefined,
      menu: {
        options: MARKET_CITY_NAMES.map((g) => ({ value: `loc:${g}`, label: g })),
        clearLabel: NEXT_FILTER_WORDS.anyCity,
      },
    });
    list.push({
      value: 'delivers',
      label: MK.filter.delivers,
      /* متعدد بأعداد (S06) — بلا قائمة: onCellOpen يفتح ورقة M-05. */
      selectedLabel: deliversCellLabel(filters.delivers, myArea.city),
    });
    /* «الفلاتر» — بلا قائمة: تفتح شاشة كل الفلاتر (§2.3)؛ خلية
     * manual بـall:true فتحمل علامة العقد --all (تتخطاها أداة 46 —
     * «خلية كل الفلاتر وحدها تفتح الشاشة الكاملة») وقراء الشاشة
     * يسمعون اسمها وحده، والمظهر المعتمد كما هو. */
    list.push({ value: 'all', label: NEXT_FILTER_WORDS.filtersCell, all: true });
    return list;
  }, [withCategory, cat, filters.sub, filters.locations, filters.delivers, myArea.city]);

  /* §2.1/المطابقة: الخلية تظهر حالتها الحقيقية — مختارة بعلامتها
   * (selectedLabel) ومصبوغة (chosen) معاً أو «الكل» معاً؛ فمفتاح
   * «يوصّل لمنطقتي» في كل الفلاتر والخلايا في القسم والورقة تقرأ
   * حالة المخفّن نفسها. قيم applied هويّات الخلايا ذاتها (عقد
   * FilterChips: selectedValue يقارنها حرفياً)، والاختيار من القائمة
   * يصل بقيمة الخيار المبدوءة (sub:/loc:). */
  const applied: string[] = [];
  if (withCategory && filters.category) applied.push('category');
  if (!withCategory && filters.sub) applied.push('sub');
  if (filters.locations.length > 0) applied.push('location');
  if (filters.delivers.length > 0) applied.push('delivers');

  return (
    <div className="sim-market-filters" data-market-next-filters="">
      <FilterChips
        layout="cells"
        leading={[]}
        cells={cells}
        value={applied}
        label={MK.filtersRowLabel}
        allLabel={MK.sub.all}
        onChange={(values) => {
          /* القائمة (§2.3): الاختيار الواحد يصل آخر قيمة. */
          const v = values[values.length - 1];
          if (v !== undefined) {
            if (v.startsWith('sub:')) dispatch({ type: 'market/setSub', sub: v.slice(4) || null });
            else if (v.startsWith('loc:')) dispatch({ type: 'market/setFilters', patch: { locations: [v.slice(4)] } });
            return;
          }
          /* إلغاء القائمة (الخيار الفارغ): هويّة الخلية غادرت applied —
           * صفّر فلترها وحده (ت9: لا شيء آخر يتحرك). */
          for (const removed of applied.filter((a) => !values.includes(a))) {
            if (removed === 'sub') dispatch({ type: 'market/setSub', sub: null });
            else if (removed === 'location') dispatch({ type: 'market/setFilters', patch: { locations: [] } });
            else if (removed === 'category') dispatch({ type: 'market/setFilters', patch: { category: null } });
          }
        }}
        onCellOpen={(cell) => {
          if (cell.value === 'delivers') dispatch({ type: 'ui/openSheet', id: 'market-filter:delivers' });
          else if (cell.value === 'category') dispatch({ type: 'ui/openSheet', id: 'market-category-picker' });
          else if (cell.value === 'all') onOpenFilters();
        }}
      />
    </div>
  );
}

/** تسمية خلية «يوصّل إلى» (أول المناطق أو «يوصّل لمنطقتي»). */
function deliversCellLabel(delivers: readonly string[], myCity: string | null): string | undefined {
  void myCity;
  if (delivers.length === 0) return undefined;
  if (delivers.includes('myArea')) return NEXT_FILTER_WORDS.deliversMyArea;
  return delivers[0];
}

/* ── سطر النتيجة (§2.4) ── */
function NextResultLine({ count, onClear, onSort }: { count: number; onClear: () => void; onSort: () => void }) {
  const state = useSim();
  const f = state.market.filters;
  const hasFilters =
    f.sub != null ||
    f.locations.length > 0 ||
    f.delivers.length > 0 ||
    f.payments.length > 0 ||
    f.verifiedOnly ||
    f.madeInJordan;
  return (
    <div className="sim-result-line" role="status" aria-live="polite">
      <p className="sim-result-line__count">{countedListings(count)}</p>
      {hasFilters ? (
        <Button variant="text" size="sm" onPress={onClear}>
          {MK.filterSheet.clearAll}
        </Button>
      ) : null}
      <Button variant="text" size="sm" onPress={onSort}>
        {MK.sort[f.sort ?? 'newest']}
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
      dispatch({ type: 'ui/openSheet', id: 'market-login:save' });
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

/* ── شاشة كل الفلاتر (§2.3) — المفاتيح الأربعة من §1.3 وسطر Toggle
 *   لكل مفتاح (إعداد يعمل فوراً)، وزر «اعرض N إعلانات» (S06). ── */
function NextAllFilters({ onBack }: { onBack: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const { filters, listings, myArea } = state.market;
  const count = useMemo(() => applyMarketFilters(listings, filters, myArea).length, [listings, filters, myArea]);
  const setFilter = (patch: Partial<typeof filters>) => dispatch({ type: 'market/setFilters', patch });
  const inArr = (arr: readonly string[], v: string) => arr.includes(v);
  const toggleArr = <T,>(arr: readonly T[], v: T, on: boolean): T[] =>
    on ? [...arr, v] : arr.filter((x) => x !== v);
  return (
    <div className="sim-next-allfilters">
      <Toggle
        label={NEXT_FILTER_WORDS.deliversMyArea}
        selected={inArr(filters.delivers, 'myArea')}
        onChange={(on) => setFilter({ delivers: toggleArr(filters.delivers, 'myArea', on) })}
      />
      <Toggle
        label={MK.filter.verifiedOnly}
        selected={filters.verifiedOnly}
        onChange={(on) => setFilter({ verifiedOnly: on })}
      />
      <Toggle
        label={NEXT_FILTER_WORDS.credit}
        selected={inArr(filters.payments, 'credit')}
        onChange={(on) => setFilter({ payments: toggleArr(filters.payments, 'credit', on) })}
      />
      <Toggle
        label={MK.filter.jordan}
        selected={filters.madeInJordan}
        onChange={(on) => setFilter({ madeInJordan: on })}
      />
      <Button variant="primary" onPress={onBack}>
        {NEXT_FILTER_WORDS.show(count)}
      </Button>
    </div>
  );
}

/* ── جسم شاشات القسم/النتائج/الفلاتر — تركبها الجولة ── */
export function MarketNextSectionBody({
  view,
  onBack,
  onNavigate,
  enteredForward,
}: {
  view: Extract<MarketNextView, { name: 'section' | 'results' | 'filters' }>;
  onBack: () => void;
  onNavigate: (v: MarketNextView) => void;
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
   * و«النتائج» في M-04، و«كل الفلاتر» شاشة الفلاتر. */
  const title =
    view.name === 'section'
      ? cat
        ? (NEXT_CATEGORY_SHORT[cat.id] ?? cat.name)
        : ''
      : view.name === 'results'
        ? 'النتائج'
        : NEXT_FILTER_WORDS.filtersTitle;

  return (
    <div className="sim-screen sim-screen--sub" data-sim-screen-body={`marketNext-${view.name}`}>
      <MarketNextTopBar title={title} onBack={onBack} />
      {/* §2.4: جسم القسم يصفّر فراغاته — الخلايا فسطر العدد فالإعلانات
          متلاصقة كما في S05 (أمر المطابقة 26/12). */}
      <div className={`sim-screen__body ${view.name === 'filters' ? '' : 'sim-next-section-body'}`}>
        {view.name === 'filters' ? (
          <NextAllFilters onBack={onBack} />
        ) : (
          <>
            <NextFilterCells
              withCategory={view.name === 'results'}
              onOpenFilters={() => onNavigate({ name: 'filters', from: view.name })}
            />
            <NextResultLine
              count={count}
              onClear={() => dispatch({ type: 'market/clearFilters' })}
              onSort={() =>
                dispatch({
                  type: 'market/setSort',
                  sort:
                    (filters.sort ?? 'newest') === 'newest'
                      ? 'nearest'
                      : (filters.sort ?? 'newest') === 'nearest'
                        ? 'mostContacted'
                        : 'newest',
                })
              }
            />
            <NextListings />
          </>
        )}
      </div>
    </div>
  );
}
