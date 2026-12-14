/**
 * ListingCard.states.ts — the component's axis (BATCH2-SPECS §5.1 +
 * MARKET 2.1.1): photo, small photo, no photo, tiers, unavailable,
 * locked, loading — and the market rows: the square market card, its
 * unavailable saved listing, the preview, and the mini card.
 */
export const ListingCardStates = [
  'photo',
  'smallPhoto',
  'noPhoto',
  'tiers',
  'unavailable',
  'locked',
  'loading',
  'market',
  'marketUnsaved',
  'marketSaved',
  'marketUnavailable',
  'marketPreview',
  'marketLoading',
  'marketStale',
  'marketByRequest',
  'mini',
] as const;

export type ListingCardStateId = (typeof ListingCardStates)[number];
