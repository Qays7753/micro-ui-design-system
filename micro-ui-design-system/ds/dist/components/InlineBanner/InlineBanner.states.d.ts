/**
 * InlineBanner.states.ts — the three brief-named semantics (23.23) +
 * the manage tone keys and placements (MANAGE §3.6).
 */
export declare const InlineBannerStates: readonly ["offline", "locked", "info", "withAction", "waiting", "problem", "neutral", "inline", "withActions"];
export type InlineBannerStateId = (typeof InlineBannerStates)[number];
