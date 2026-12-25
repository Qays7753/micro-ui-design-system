/**
 * InlineBanner.states.ts — the three brief-named semantics (23.23) +
 * the manage tone keys and placements (MANAGE §3.6).
 */
export const InlineBannerStates = [
  'offline',
  'locked',
  'info',
  'withAction',
  'waiting',
  'problem',
  'neutral',
  'inline',
  'withActions',
] as const;
export type InlineBannerStateId = (typeof InlineBannerStates)[number];
