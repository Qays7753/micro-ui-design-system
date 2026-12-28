/**
 * M-01 — الرئيسية (مواصفة السوق §6/M-01): تبويب السوق لكل الأدوار.
 * الشريط الرئيسي ومربع «السوق» يبحث في السوق كله (القرار 1/16 — والزائر
 * SearchField تحت GuestShell بالقرار 40)، ثم الأفعال شبكة من ثلاث
 * («أضف إعلاناً» المميزة أولاً — القرار 4)، ثم الفلاتر السريعة روابط
 * تلتف في صفين تنقل إلى M-04 ولا تبقى محددة (ب3)، ثم الأقسام بلاطات
 * 96 بصفين وسبعة أقسام بالاسم المختصر و«كل الأقسام» (القراران 17 و55)،
 * ثم «شاهدتها مؤخراً» بطاقات مصغرة، ثم «أحدث الإعلانات» شبكة عمودين.
 * المورد بلا بحث (21.1)؛ المالك بحثه من مربع الشريط (ui.search — البند 111).
 */
import { Button, EmptyState, FilterChips, ListingCard, QuickActions, SearchField, Section } from '@micro/ds';
import type { ChipOption } from '@micro/ds';
import { useMemo, useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { ContextBarShell } from '../parts';
import { MARKET_NEXT_READY } from '../../state/featureFlags';
import { MarketNextFlow } from './MarketNextFlow';
import { MARKET_SEARCH } from '../../texts';
import { AddIcon, SaveIcon, ListingsIcon, ViewListIcon } from '@micro/ds';
import { HOME_CATEGORY_ORDER, marketCategoryById } from '../../data/marketCategories';
import { MK, categoryIcon, marketCardProps, marketListingSearchText, normalizeMarketText, countedListings } from './marketParts';
import type { MarketListing } from '../../data/marketTypes';

/** جسم M-01 المشترك (المالك والمورد) — الزائر يبنيه في GuestMarket. */
export function MarketHomeBody({ locked = false }: { locked?: boolean }) {
  void locked;
  const state = useSim();
  const dispatch = useSimDispatch();
  const isGuest = state.role === 'guest';
  // الزائر: بحث المحتوى تحته (القرار 40) — يفلتر الشبكة حياً.
  const [guestQuery, setGuestQuery] = useState('');
  const query = isGuest ? guestQuery : state.ui.search;

  const listings = state.market.listings;
  const published = useMemo(() => listings.filter((l) => l.status === 'published'), [listings]);
  const visible = useMemo(() => {
    const q = normalizeMarketText(query.trim());
    if (!q) return published;
    return published.filter((l) => marketListingSearchText(l).includes(q));
  }, [published, query]);

  const seen = state.market.seenIds
    .map((id) => listings.find((l) => l.id === id))
    .filter((l): l is MarketListing => l != null && l.status === 'published')
    .slice(0, 10);

  // ب3: الفلاتر السريعة روابط تنقل إلى M-04 ولا تبقى محددة هنا
  // (كلماتها من الكتالوج 0.4.7 — الموصوفة في §6/M-01 البند 4).
  const quickFilters: readonly ChipOption[] = [
    { value: 'city', label: MK.quickLinks.city },
    { value: 'delivers', label: MK.quickLinks.deliversMyArea },
    { value: 'verified', label: MK.filter.verified },
    { value: 'credit', label: MK.quickLinks.credit },
    { value: 'jordan', label: MK.filter.jordan },
  ];

  const tiles = HOME_CATEGORY_ORDER.map((id) => marketCategoryById(id)).filter((c): c is NonNullable<typeof c> => c != null);
  const categoryTiles = [
    ...tiles.map((c) => ({
      value: `cat:${c.id}`,
      label: c.short,
      icon: categoryIcon(c.id, 24),
    })),
    { value: 'all', label: MK.allCategories, icon: <ViewListIcon size={24} />, onPress: () => dispatch({ type: 'ui/navigate', screen: 'marketAllCats', kind: 'forward' }) },
  ];

  const openListing = (id: string) => dispatch({ type: 'market/openListing', id });
  const saveOrLogin = (id: string) => {
    if (isGuest && !state.buyer) {
      dispatch({ type: 'ui/openSheet', id: 'market-login:save' });
      return;
    }
    dispatch({ type: 'market/toggleSave', id });
  };

  const emptyMarket = published.length === 0;

  // القرار 73ب (R2-D13): الزائر يرى التصفح أولاً (البحث والأقسام
  // والإعلانات) وأفعال البائع بعدها — فشبكة الأفعال الثلاثة تنزل تحت
  // «أحدث الإعلانات» لمن بلا حساب، وتبقى أول الجسم لمن يسوق فعلاً
  // (المالك والمورد والمشتري المسجل — القرار 4 كما هو).
  const sellerActions = (
    <QuickActions
      layout="grid"
      label={MK.actionsLabel}
      items={[
        { value: 'add', label: MK.actions.add, icon: <AddIcon size={24} weight="fill" />, featured: true },
        { value: 'mine', label: MK.actions.mine, icon: <ListingsIcon size={24} /> },
        { value: 'saved', label: MK.actions.saved, icon: <SaveIcon size={24} weight="fill" /> },
      ]}
      onPress={(v) => {
        if (v === 'add') {
          if (isGuest && !state.buyer) dispatch({ type: 'ui/openSheet', id: 'market-login:add' });
          else if (state.market.vendor.verification === 'verified' || state.market.vendor.termsAccepted) dispatch({ type: 'market/editorStart', mode: 'new' });
          else dispatch({ type: 'ui/openSheet', id: 'market-vendor' });
        } else if (v === 'mine') {
          if (isGuest && !state.buyer) dispatch({ type: 'ui/openSheet', id: 'market-login:mine' });
          // قرار 21 (سوق v1 — الجزء 5): S-01 شاشة فرعية برأسها بلا شريط
          // تبويبات — دخولها forward بسهم رجوع حيّ مهما كان طريق الوصول
          // والدور (البلاطة والتبويب كلاهما)؛ والمحفوظة (M-11) شاشة تصفح
          // يبقى فيها الشريط.
          else dispatch({ type: 'ui/navigate', screen: 'myListings', kind: 'forward' });
        } else if (v === 'saved') {
          if (isGuest && !state.buyer) dispatch({ type: 'ui/openSheet', id: 'market-login:saved' });
          else dispatch({ type: 'ui/navigate', screen: 'savedListings', kind: state.role === 'supplier' ? 'tab' : 'forward' });
        }
      }}
    />
  );
  const sellerActionsLast = isGuest && !state.buyer;

  return (
    <>
      {/* القرار 40: SearchField للزائر وحده تحت الهيكل (بلا بحث المورد 21.1). */}
      {isGuest ? (
        <div className="sim-market-guest-search">
          <SearchField label={MARKET_SEARCH} placeholder={MK.searchInMarket} value={query} onChange={setGuestQuery} />
        </div>
      ) : null}

      {/* القرار 4: شبكة من ثلاث — المميزة «أضف إعلاناً» أولاً (والزائر
          يراها بعد التصفح — القرار 73ب). */}
      {sellerActionsLast ? null : sellerActions}

      {/* ب3 ثم 75و: الفلاتر السريعة — روابط اختصار بلا حالة إلى M-04 (أو
          M-08 للموقع أولاً)، شريط واحد يتمرر بطرف ظاهر لطرف الرقاقة
          التالية (استثناء 75و من التفاف 65 لصف الاختصارات وحده). */}
      <div className="sim-market-quick" data-market-quick="">
        <FilterChips
          layout="links"
          leading={quickFilters}
          value={[]}
          onChange={(next) => {
            const v = next[next.length - 1] ?? '';
            if (v === 'city') dispatch({ type: 'ui/openSheet', id: 'market-location:filter' });
            else if (v === 'delivers') dispatch({ type: 'market/openResults', scope: 'all', seed: { delivers: ['myArea'] } });
            else if (v === 'verified') dispatch({ type: 'market/openResults', scope: 'all', seed: { verifiedOnly: true } });
            else if (v === 'credit') dispatch({ type: 'market/openResults', scope: 'all', seed: { payments: ['credit'] } });
            else if (v === 'jordan') dispatch({ type: 'market/openResults', scope: 'all', seed: { madeInJordan: true } });
          }}
          label={MK.quickFiltersLabel}
        />
      </div>

      {/* القراران 17 و55: بلاطات 96 بالاسم المختصر وصفّان وثمانية عناصر —
          وR2-A9: رأس «الأقسام» الظاهر فوقها كرؤوس بقية الأقسام، فلا تنزل
          البلاطات رأساً بلا تمهيد. */}
      <Section label={MK.categoriesLabel}>
        <QuickActions
          layout="grid"
          rows={2}
          label={MK.categoriesLabel}
          items={categoryTiles}
          onPress={(v) => {
            if (v === 'all') dispatch({ type: 'ui/navigate', screen: 'marketAllCats', kind: 'forward' });
            else if (v.startsWith('cat:')) dispatch({ type: 'market/openCategory', categoryId: v.slice(4) });
          }}
        />
      </Section>

      {emptyMarket ? (
        <div className="sim-market-empty">
          <EmptyState label={`${MK.results.marketEmpty} ${MK.results.addFirst}`} />
          {/* R4-46: الحالة الفارغة نفسها مسوّرة — زائر بلا حساب يرى بوابة
              الدخول (M-12) لا محرر النشر، كبقية أفعال الإضافة. */}
          <Button
            variant="secondary"
            onPress={() => {
              if (isGuest && !state.buyer) dispatch({ type: 'ui/openSheet', id: 'market-login:add' });
              else dispatch({ type: 'market/editorStart', mode: 'new' });
            }}
          >
            {MK.actions.add}
          </Button>
        </div>
      ) : (
        <>
          {/* 13.2: شاهدتها مؤخراً — بطاقات مصغرة بلا غير المتاح. */}
          {seen.length > 0 ? (
            <Section label={MK.recentSection}>
              {/* MICRO-R7 (3/11 §3): صف المكوّن mds-card-strip — المصغرة
                  بسعرها ووحدتها وزر حفظها كما الرئيسية القادمة. */}
              <div className="mds-card-strip" role="list">
                {seen.map((l) => (
                  <ListingCard
                    key={l.id}
                    {...marketCardProps(l, { saved: state.market.savedIds.includes(l.id), onSave: () => saveOrLogin(l.id), onOpen: () => openListing(l.id), mini: true })}
                  />
                ))}
              </div>
            </Section>
          ) : null}

          {/* أحدث الإعلانات — الشبكة و«الكل» (رابط القسم الثابت في
              المكتبة). R2-D15: العدد مرة واحدة — بصيغته الملفوظة في سطر
              النتائج تحت الرأس (كما M-04)، لا رقماً عارياً في الرأس
              فوقه سطر العدد نفسه. */}
          <Section
            label={MK.latestSection}
            onPress={() => dispatch({ type: 'market/openResults', scope: 'latest', title: MK.latestSection })}
          >
            <div className="sim-result-line" role="status" aria-live="polite">
              <p className="sim-result-line__count">{countedListings(visible.length)}</p>
              {query.trim() ? (
                <Button variant="text" size="sm" onPress={() => (isGuest ? setGuestQuery('') : dispatch({ type: 'ui/searchClear' }))}>
                  {MK.results.clearFilter}
                </Button>
              ) : null}
            </div>
            <div className="sim-market-grid2" role="list">
              {visible.map((l) => (
                <ListingCard
                  key={l.id}
                  {...marketCardProps(l, {
                    saved: state.market.savedIds.includes(l.id),
                    onSave: () => saveOrLogin(l.id),
                    onOpen: () => openListing(l.id),
                    mine: l.supplierId === 'aseel' && !isGuest,
                  })}
                />
              ))}
            </div>
          </Section>
        </>
      )}

      {/* القرار 73ب: أفعال البائع آخر جسم الزائر — بعد التصفح كله. */}
      {sellerActionsLast ? sellerActions : null}
    </>
  );
}

/** M-01 — شاشة تبويب السوق: الشريط الرئيسي ثم الجسم. */
export function MarketScreen() {
  /* السوق 2.0 (MICRO-MARKET-2.0، أمر المنسق 26/12/2026): الجولة
   * القادمة كلها خلف MARKET_NEXT_READY — سطر الربط وحده هنا؛ الشاشات
   * في ملفاتها الجديدة (MarketNext*.tsx) والمفتاح مطفأ على main فلا
   * مدخل يصل إليها ولا يتغير شيء يراه المستخدم (يفتحه المنسق وحده
   * بعد فحص الصور). */
  /* عيب المالك في SIM-PENDING («داخل القسم، ضغط تبويب «السوق» لا يعيد
   * إلى رئيسية السوق الجديدة»): سلسلة الجولة محلية فالتبويب خارجها —
   * فالعدّاد (يذيده المخفّض عند ضغط التبويب والشاشة 'market' نفسها)
   * صار مفتاح تركيب الجولة: كل ضغطة تركبها من جديد فتبدأ رئيسيتها،
   * والفلاتر صفّرها المخفّض قبل الوصول (قرار 21)، والتمرير من الأعلى
   * (ر-17 كما التبويب النشط — تركيب جديد يبدأ forward). بلا العدّاد
   * يبقى السلوك القائم: تركيب واحد لكل إقامة في الشاشة. */
  const nextHomePress = useSim().market.nextHomePress;
  if (MARKET_NEXT_READY) {
    return <MarketNextFlow key={nextHomePress} />;
  }
  return (
    <div className="sim-screen" data-sim-screen-body="market">
      <ContextBarShell variant="main" />
      <div className="sim-screen__body">
        <MarketHomeBody />
      </div>
    </div>
  );
}
