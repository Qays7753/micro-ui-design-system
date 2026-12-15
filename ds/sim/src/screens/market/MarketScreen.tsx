import { Button, FilterChips, ListingCard, SearchField } from '@micro/ds';
import type { ChipOption } from '@micro/ds';
import { useMemo, useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { ContextBarShell, moneyText } from '../parts';
import { MARKET_SEARCH } from '../../texts';
/** The market's search + quick links + result line + grid (ب3 — the shared
 * body of every variant).
 *
 * ب3 (الملحق ب، M-01): «فلاتر M-01 السريعة روابط تلتف في صفين» — لا
 * فلاتر بحالة: كل رقاقة تنقل إلى نتائج قسمها ولا تبقى محددة في السوق
 * (المواصفة: «ليست مفاتيح هنا»)، والمسح من سطر النتيجة (P4: ما يزيد
 * يدخل سطر النتيجة). الصف يلتف (المكتبة: b3-wrap) فلا ممر أفقي على أي
 * مقاس (الفحص 44). */
export function MarketBody({ locked = false }: { locked?: boolean }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  // S3 (L8 والقراران 27 و40): SearchField يبقى للزائر وحده تحت GuestShell
  // (القرار 40) — للمالك البحث في مربع الشريط (ui.search)، وللمورد لا
  // بحث في السوق أصلاً (عمود المورد في 21.1: «إعلاناتي» وحدها).
  const isGuest = state.role === 'guest';
  const [guestQuery, setGuestQuery] = useState('');
  const query = isGuest ? guestQuery : state.ui.search;
  // ب3: الرابط يعمل فورًا (فلتر القسم المعروض) والحالة في سطر النتيجة
  // لا في الرقاقة — مصفوفة قيم الرقاقات تبقى فارغة دائمًا.
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const visible = useMemo(() => {
    const base = state.listings.filter((l) => l.status === 'approved' || l.status === 'approvedWithEdit');
    return base.filter((l) => {
      if (activeCategory !== null && l.category !== activeCategory) return false;
      if (query.trim()) return l.title.includes(query.trim()) || l.supplier.includes(query.trim());
      return true;
    });
  }, [state.listings, activeCategory, query]);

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

  const countWord =
    visible.length === 0
      ? 'لا إعلانات'
      : visible.length === 1
        ? 'إعلان واحد'
        : visible.length === 2
          ? 'إعلانان'
          : `${visible.length} إعلانات`;

  return (
    <>
      {/* S3 (L8 والقرار 40): بحث المحتوى للزائر وحده — صاحب المشروع
          يبحث من مربع الشريط، والمورد بلا بحث في السوق (21.1). */}
      {isGuest ? (
        <SearchField label={MARKET_SEARCH} placeholder={MARKET_SEARCH} value={query} onChange={setGuestQuery} />
      ) : null}
        {categoryOptions.length > 1 ? (
          <FilterChips
            leading={categoryOptions}
            value={[]}
            onChange={(next) => setActiveCategory(next.length ? next[next.length - 1]! : null)}
            label="فلاتر سريعة"
          />
        ) : null}
        {/* ب3/M-03: سطر النتيجة — العدد والمسح (المسح يظهر مع فلتر مفرد
            أيضًا لأن الرقاقة نفسها لا تحمل حالة). */}
        <div className="sim-result-line" role="status" aria-live="polite">
          <p className="sim-result-line__count">
            {activeCategory ? `${countWord} في ${activeCategory}` : countWord}
          </p>
          {activeCategory ? (
            <Button variant="text" size="sm" onPress={() => setActiveCategory(null)}>
              امسح الفلتر
            </Button>
          ) : null}
        </div>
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
        <MarketBody />
      </div>
    </div>
  );
}
