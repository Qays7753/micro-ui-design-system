/**
 * ContextBar.states.ts — applicable states from BRIEF 9.0 + 23.16 +
 * MAIN-SCREENS-1.1 §1.2 (unit ج4).
 *
 * The bar with the switcher (main screens), with a back button (sub
 * screens), the scrolled hairline on/off, the bell+Ask pair, and the
 * main variant's own axes: the grown start slot (the account box fills
 * the remaining width), the flush touch boxes, and the tablet margin.
 */
export const ContextBarStates = [
  'default',
  'mainScreenSwitcher',
  'subScreenBack',
  'scrolledHairline',
  'notScrolled',
  'mainVariant',
  'mainTabletMargin',
  'mainFlushPair',
] as const;

export type ContextBarStateId = (typeof ContextBarStates)[number];
