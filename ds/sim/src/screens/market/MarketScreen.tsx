import { FilterChips, ListingCard, SearchField } from '@micro/ds';
import type { ChipOption } from '@micro/ds';
import { useMemo, useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { ContextBarShell, moneyText } from '../parts';
import { MARKET_SEARCH } from '../../texts';

/** The market's search + chips + grid (the shared body of every variant). */
export function MarketBody({ locked = false }: { locked?: boolean }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const [query, setQuery] = useState('');
  const [categories, setCategories] = useState<string[]>([]);

  const visible = useMemo(() => {
    const base = state.listings.filter((l) => l.status === 'approved' || l.status === 'approvedWithEdit');
    return base.filter((l) => {
      if (categories.length && !categories.includes(l.category)) return false;
      if (query.trim()) return l.title.includes(query.trim()) || l.supplier.includes(query.trim());
      return true;
    });
  }, [state.listings, categories, query]);

  const categoryOptions: readonly ChipOption[] = useMemo(() => {
    const cats = [
      ...new Set(
        state.listings
          .filter((l) => l.status === 'approved' || l.status === 'approvedWithEdit')
          .map((l) => l.category),
      ),
    ];
    return cats.map((c) => ({ value: c, label: c }));
  }, [state.listings]);

  return (
    <>
      <SearchField label={MARKET_SEARCH} placeholder={MARKET_SEARCH} value={query} onChange={setQuery} />
        {categoryOptions.length > 1 ? (
          <FilterChips leading={categoryOptions} value={categories} onChange={setCategories} label="تصنيفات السوق" />
        ) : null}
        {visible.length ? (
          <div className="sim-market-grid" role="list">
            {visible.map((l) => (
              /* ListingCard الحقيقية: السعر بشرائطه أو المفرد، والمورد،
                  والصورة (بلا صور في المحاكاة فعلامة المورد)، وقفل الزائر
                  LockedDetails sm في مكان السعر، والضغط يفتح التفاصيل. */
              <ListingCard
                key={l.id}
                label={l.title}
                value={locked || l.price === null ? undefined : l.tiers ? moneyText(l.tiers[0]?.price ?? 0) : moneyText(l.price)}
                caption={l.minOrder}
                tone={l.tiers ? 'tiers' : 'flat'}
                supplier={l.supplier}
                locked={locked}
                unavailable={!locked && l.availability === 'temporarilyUnavailable'}
                onPress={() => dispatch({ type: 'ui/openListing', id: l.id })}
              />
            ))}
          </div>
        ) : null}
    </>
  );
}

/**
 * MarketScreen — «السوق» (م1 §5.8 / 10.2 (8)): the header, the search, the
 * category chips (real, from the listings' own categories), and the two-
 * column grid of ListingCard places — the batch-2 card is still unbuilt, so
 * each visible listing's place carries the internal marker with its live
 * data (title · price · supplier). م6: التبويبات خارج الشاشات (SimTabBar
 * على مستوى الهيكل) — لا شريط داخل الشاشة أصلًا.
 */
export function MarketScreen() {
  return (
    <div className="sim-screen" data-sim-screen-body="market">
      {/* MAIN-SCREENS 1.2/2.1 (ج-محاكاة 1): شاشة تصفح — الشريط الرئيسي ثم
          البحث مباشرة، بلا HeroSurface ولا PageHeader (2.1 شاشات التصفح). */}
      <ContextBarShell variant="main" />
      <div className="sim-screen__body">
        <h1 className="sim-screen__h1">السوق</h1>
        <MarketBody />
      </div>
    </div>
  );
}
