/**
 * MarketNextAllSections.tsx — M-02 القادمة (MICRO-MARKET-2.0 §1.4
 * وS15): «كل الأقسام» يحل محل القائمة — «مواد ومعدات» 15 قسماً ثم
 * «خدمات وغيرها» 5، ثلاثة في الصف، والرسمة نفسها للقسم في المكانين،
 * والاسم المختصر واحد (1-words). خلف MARKET_NEXT_READY.
 */
import { CATEGORY_ART, QuickActions } from '@micro/ds';
import { MARKET_CATEGORIES } from '../../data/marketCategories';
import { NEXT_WORDS, NEXT_CATEGORY_ART_KEY, NEXT_CATEGORY_SHORT } from './MarketNextHome';
import type { NextCategoryId } from './MarketNextFlow';

/** بطاقات مجموعة واحدة: الرسمة كما نُقلت (القرار 91) والاسم المختصر. */
function groupItems(ids: readonly string[]) {
  return ids.flatMap((id) => {
    const artKey = NEXT_CATEGORY_ART_KEY[id];
    return artKey ? [{ value: id, label: NEXT_CATEGORY_SHORT[id], art: CATEGORY_ART[artKey] }] : [];
  });
}

/* §1.4: «مواد ومعدات» 15 قسماً (المنتجات) ثم «خدمات وغيرها» 5
 * (الخدمات الأربع + «أخرى» — kind both). */
const MATERIALS = MARKET_CATEGORIES.filter((c) => c.kind === 'product').map((c) => c.id);
const SERVICES = MARKET_CATEGORIES.filter((c) => c.kind !== 'product').map((c) => c.id);

/** جسم «كل الأقسام» — الثلاثة في الصف دائماً (§1.4: «3 في الصف»). */
export function MarketNextAllSections({ onOpenSection }: { onOpenSection: (id: NextCategoryId) => void }) {
  return (
    <div className="sim-next-catalog" data-market-next="allSections">
      <h2 className="sim-next-catalog__group">{NEXT_WORDS.groups.materials}</h2>
      <QuickActions
        layout="grid"
        art="catalog"
        label={NEXT_WORDS.groups.materials}
        items={groupItems(MATERIALS)}
        onPress={(v) => onOpenSection(v)}
      />
      <h2 className="sim-next-catalog__group">{NEXT_WORDS.groups.services}</h2>
      <QuickActions
        layout="grid"
        art="catalog"
        label={NEXT_WORDS.groups.services}
        items={groupItems(SERVICES)}
        onPress={(v) => onOpenSection(v)}
      />
    </div>
  );
}
